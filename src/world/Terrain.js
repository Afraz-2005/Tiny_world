import * as THREE from 'three';
import {
  ISLAND,
  POND,
  STREAM,
  HOUSES,
  WELL,
  WINDMILL,
  PATHS,
  OLD_OAK,
  closestStreamPoint,
  pondDistance,
  streamWidth,
} from './Layout.js';
import { terrainHeight, terrainNormal, shorelineFactor } from './heightfield.js';
import { createNoise2D, fbm, clamp, smoothstep, lerp } from '../utils/math.js';
import { addSnowShader } from '../utils/shaders.js';
import { paintedGroundTexture } from '../utils/brushTextures.js';

const colorNoise = createNoise2D(ISLAND.seed + 771);
const colorNoise2 = createNoise2D(ISLAND.seed + 4077);

function distanceToPolyline(x, z, points) {
  let best = Infinity;
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i];
    const b = points[i + 1];
    const vx = b.x - a.x;
    const vz = b.z - a.z;
    const len2 = vx * vx + vz * vz || 1;
    const t = clamp(((x - a.x) * vx + (z - a.z) * vz) / len2, 0, 1);
    const cx = a.x + vx * t;
    const cz = a.z + vz * t;
    best = Math.min(best, Math.hypot(x - cx, z - cz));
  }
  return best;
}

export class Terrain {
  constructor({ lowPower = false } = {}) {
    this.segments = lowPower ? 150 : 200;
    this.rings = lowPower ? 78 : 104;
    this.group = new THREE.Group();
    this.group.name = 'terrain';
    this.build();
  }

  build() {
    const segs = this.segments;
    const rings = this.rings;
    const radius = ISLAND.radius;
    const positions = [];
    const colors = [];
    const uvs = [];

    // Center vertex.
    positions.push(0, terrainHeight(0, 0), 0);
    uvs.push(0.5, 0.5);

    for (let ring = 1; ring <= rings; ring++) {
      const r = (ring / rings) * radius;
      for (let s = 0; s < segs; s++) {
        const a = (s / segs) * Math.PI * 2;
        // A tiny angular wobble keeps the shoreline from looking machine-cut.
        const wobble = 1 + 0.0045 * Math.sin(a * 7 + 1.7) + 0.003 * Math.sin(a * 13 - 0.8);
        const rr = r * wobble;
        const x = Math.cos(a) * rr;
        const z = Math.sin(a) * rr;
        positions.push(x, terrainHeight(x, z), z);
        uvs.push(x / (radius * 2) + 0.5, z / (radius * 2) + 0.5);
      }
    }

    const indices = [];
    const ringStart = (ring) => 1 + (ring - 1) * segs;

    for (let s = 0; s < segs; s++) {
      const j = s;
      const n = (s + 1) % segs;
      indices.push(0, ringStart(1) + n, ringStart(1) + j);
    }
    for (let ring = 1; ring < rings; ring++) {
      const inner = ringStart(ring);
      const outer = ringStart(ring + 1);
      for (let s = 0; s < segs; s++) {
        const n = (s + 1) % segs;
        const a = inner + s;
        const b = inner + n;
        const c = outer + s;
        const d = outer + n;
        indices.push(a, b, c);
        indices.push(b, d, c);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();

    this.colorize(geo, colors);
    geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geo.computeBoundingSphere();

    const detail = paintedGroundTexture();
    const material = new THREE.MeshStandardMaterial({
      vertexColors: true,
      map: detail,
      roughness: 0.96,
      metalness: 0,
      dithering: true,
    });
    this.snowUniform = addSnowShader(material);
    this.material = material;
    this.geometry = geo;

    const mesh = new THREE.Mesh(geo, material);
    mesh.name = 'island-ground';
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    this.mesh = mesh;
    this.group.add(mesh);
  }

  colorize(geo, colors) {
    const pos = geo.attributes.position;
    const normal = geo.attributes.normal;

    const grassLow = new THREE.Color('#6e9a4f');
    const grassHigh = new THREE.Color('#8ab764');
    const grassDeep = new THREE.Color('#537b3d');
    const dryGrass = new THREE.Color('#a3a45f');
    const rockLight = new THREE.Color('#948b78');
    const rockDark = new THREE.Color('#6d6758');
    const sand = new THREE.Color('#b3a273');
    const mud = new THREE.Color('#655743');
    const soil = new THREE.Color('#6e563d');

    const tmp = new THREE.Color();
    const tmp2 = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const slopeY = normal.getY(i);
      const n = fbm(colorNoise, x * 0.55, z * 0.55, 3) * 0.5 + 0.5;
      const n2 = colorNoise2(x * 2.35, z * 2.35) * 0.5 + 0.5;
      const patch = fbm(colorNoise2, x * 0.19 + 8, z * 0.19 - 4, 2) * 0.5 + 0.5;

      tmp.copy(grassLow).lerp(grassHigh, clamp(n * 0.9 + n2 * 0.15, 0, 1));
      tmp.lerp(grassDeep, clamp((patch - 0.54) * 1.8, 0, 1) * 0.55);

      // High meadows are sunnier.
      tmp.lerp(grassHigh, smoothstep(1.5, 2.6, y) * 0.32);
      // A warm, trodden lawn around the village.
      const villageWarmth = 1 - smoothstep(2.2, 4.3, Math.hypot(x - -2.35, z - 1.7));
      tmp.lerp(dryGrass, villageWarmth * 0.28);

      // Steep faces turn to stone.
      const rockMix = (1 - smoothstep(0.6, 0.82, slopeY)) * (0.45 + n2 * 0.25);
      tmp2.copy(rockDark).lerp(rockLight, n2);
      tmp.lerp(tmp2, rockMix);

      // Wet sand and mud at the water's edge.
      const shore = shorelineFactor(x, z);
      tmp.lerp(sand, shore * 0.38);
      const pd = pondDistance(x, z);
      const stream = closestStreamPoint(x, z);
      const depth = Math.max(POND.waterY - y, 0) * (pd < POND.radius + 0.4 ? 1 : 0.35);
      if (depth > 0.01) {
        tmp.lerp(mud, clamp(depth * 2.4, 0, 0.75));
      }
      // A dark, wet ribbon of earth follows the river: soaked at the waterline,
      // drying to a pebbly bank before the grass takes over again.
      const half = streamWidth(stream.t) * 0.5;
      if (stream.dist < half + 0.52) {
        const wet = 1 - smoothstep(half - 0.05, half + 0.4, stream.dist);
        const dryness = smoothstep(half, half + 0.32, stream.dist);
        tmp2.copy(mud).lerp(sand, dryness * 0.22);
        tmp2.lerp(rockDark, smoothstep(0.58, 0.86, n2) * 0.14);
        tmp.lerp(tmp2, wet * 0.92);
      }

      // A darker earth lip at the rim.
      const r = Math.hypot(x, z) / ISLAND.radius;
      tmp.lerp(soil, smoothstep(0.9, 0.995, r) * 0.55);

      // Fine grain.
      const speckle = (n2 - 0.5) * 0.06;
      tmp.r = clamp(tmp.r + speckle, 0, 1);
      tmp.g = clamp(tmp.g + speckle * 0.8, 0, 1);
      tmp.b = clamp(tmp.b + speckle * 0.5, 0, 1);

      colors.push(tmp.r, tmp.g, tmp.b);
    }
  }

  getHeightAt(x, z) {
    return terrainHeight(x, z);
  }

  getNormalAt(x, z) {
    return terrainNormal(x, z);
  }

  isInside(x, z, margin = 0.45) {
    return Math.hypot(x, z) <= ISLAND.radius - margin;
  }

  isPlantable(x, z, kind = 'tree') {
    if (!this.isInside(x, z, kind === 'tree' ? 0.5 : 0.38)) return false;
    const normal = terrainNormal(x, z);
    if (normal.y < (kind === 'tree' ? 0.76 : 0.68)) return false;

    const pondMargin = kind === 'tree' ? 0.32 : 0.14;
    if (pondDistance(x, z) < POND.radius + pondMargin) return false;
    const s = closestStreamPoint(x, z);
    if (s.dist < STREAM.width + (kind === 'tree' ? 0.42 : 0.2)) return false;

    for (const house of HOUSES) {
      const footprint = kind === 'tree' ? 1.5 : 1.15;
      if (Math.hypot(x - house.x, z - house.z) < footprint) return false;
    }
    if (Math.hypot(x - WELL.x, z - WELL.z) < 0.95) return false;
    if (Math.hypot(x - WINDMILL.x, z - WINDMILL.z) < 1.5) return false;
    if (Math.hypot(x - OLD_OAK.x, z - OLD_OAK.z) < 0.75) return false;

    const pathDist = Math.min(
      distanceToPolyline(x, z, PATHS.main),
      distanceToPolyline(x, z, PATHS.tower)
    );
    if (pathDist < (kind === 'tree' ? 0.75 : 0.35)) return false;

    return true;
  }

  update(dt, time) {
    // Reserved for future terrain animation (grass shader driven elsewhere).
  }

  dispose() {
    this.geometry.dispose();
    this.material.dispose();
  }
}
