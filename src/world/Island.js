import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { ISLAND, FLOATING_ROCK_RELIC, TAU_CONST } from './Layout.js';
import { terrainHeight } from './heightfield.js';
import { mulberry32, clamp, smoothstep, lerp, gaussian } from '../utils/math.js';
import { glowTexture } from '../utils/textures.js';
import { addSnowShader } from '../utils/shaders.js';
import { stoneTexture, paintedGroundTexture } from '../utils/brushTextures.js';

const ROCK_RINGS = [
  // radius factor, depth below rim, colour family
  { r: 1.0, d: 0.0, kind: 'grass' },
  { r: 1.025, d: 0.22, kind: 'grass' },
  { r: 0.985, d: 0.72, kind: 'soil' },
  { r: 0.945, d: 1.35, kind: 'rock' },
  { r: 0.89, d: 2.15, kind: 'rock' },
  { r: 0.81, d: 3.05, kind: 'rock' },
  { r: 0.7, d: 3.95, kind: 'rock' },
  { r: 0.56, d: 4.85, kind: 'rock' },
  { r: 0.41, d: 5.7, kind: 'rock' },
  { r: 0.27, d: 6.45, kind: 'rock' },
  { r: 0.14, d: 7.1, kind: 'rock' },
  { r: 0.045, d: 7.65, kind: 'rock' },
];

function colorForKind(kind, random, depth) {
  if (kind === 'grass') {
    return new THREE.Color('#6e9350').lerp(new THREE.Color('#7d9856'), random());
  }
  if (kind === 'soil') {
    return new THREE.Color('#7d6446').lerp(new THREE.Color('#5f4a34'), random());
  }
  const base = new THREE.Color('#9b8b74')
    .lerp(new THREE.Color('#786a59'), random())
    .lerp(new THREE.Color('#544a41'), smoothstep(1, 6, depth) * 0.3);
  if (random() > 0.82) base.lerp(new THREE.Color('#63764c'), 0.35);
  return base;
}

export class Island {
  constructor({ terrain, lowPower = false } = {}) {
    this.group = new THREE.Group();
    this.group.name = 'island';
    this.terrain = terrain;
    this.lowPower = lowPower;
    this.floatingRocks = [];
    this.floatingTreeSpots = [];
    this.floatingGrassSpots = [];
    this.random = mulberry32(ISLAND.seed + 55);
    this.buildMaterials();
    this.buildUnderside();
    this.buildRimSkirt();
    this.buildRimDrapes();
    this.buildRoots();
    this.buildCrystals();
    this.buildFloatingRocks();
    this.buildDistantIslands();
  }

  buildMaterials() {
    const rockTex = stoneTexture('#7d7464');
    this.rockTexture = rockTex;
    this.underMaterial = new THREE.MeshStandardMaterial({
      vertexColors: true,
      map: rockTex,
      bumpMap: rockTex,
      bumpScale: 0.04,
      roughness: 1,
      metalness: 0,
      flatShading: true,
      // A whisper of cold sky bounce keeps the underside from crushing to
      // pure black when the sun is on the far side of the island.
      emissive: new THREE.Color('#2d3b44'),
      emissiveIntensity: 0.4,
    });
    this.rockMaterial = new THREE.MeshStandardMaterial({
      map: rockTex,
      bumpMap: rockTex,
      bumpScale: 0.035,
      color: '#b9ad99',
      roughness: 1,
      metalness: 0,
      flatShading: true,
    });
    this.snowUniform = addSnowShader(this.underMaterial);
    this.rockDropMaterial = new THREE.MeshStandardMaterial({
      vertexColors: true,
      map: rockTex,
      bumpMap: rockTex,
      bumpScale: 0.04,
      roughness: 1,
      metalness: 0,
      flatShading: true,
    });
    const mossTex = paintedGroundTexture();
    this.mossMaterial = new THREE.MeshStandardMaterial({
      map: mossTex,
      bumpMap: mossTex,
      bumpScale: 0.018,
      color: '#d7e3bd',
      roughness: 1,
      metalness: 0,
    });
    // Snow also settles on the drifting rocks: their mossy caps and exposed
    // stone go pale while the dry underside stays dark.
    this.rockSnow = addSnowShader(this.rockMaterial);
    this.rockDropSnow = addSnowShader(this.rockDropMaterial);
    this.mossSnow = addSnowShader(this.mossMaterial, 0, {
      mode: 'dust',
      snowColor: '#e4edf4',
      strength: 0.92,
    });
  }

  buildUnderside() {
    const segments = this.lowPower ? 80 : 120;
    const positions = [];
    const colors = [];
    const uvs = [];
    const indices = [];
    const random = this.random;
    const ringArrays = [];

    for (let ri = 0; ri < ROCK_RINGS.length; ri++) {
      const ring = ROCK_RINGS[ri];
      const start = positions.length / 3;
      ringArrays.push(start);
      for (let s = 0; s < segments; s++) {
        const a = (s / segments) * TAU_CONST;
        const jag = 1 + (random() - 0.5) * (ri > 2 ? 0.16 : 0.055);
        const rr = ISLAND.radius * ring.r * jag;
        const wobbleDepth = ring.d - (random() - 0.5) * (ri > 1 ? 0.4 : 0.08);
        let y;
        if (ri === 0) {
          y = terrainHeight(Math.cos(a) * (ISLAND.radius - 0.1), Math.sin(a) * (ISLAND.radius - 0.1)) - 0.035;
        } else if (ri === 1) {
          y = terrainHeight(Math.cos(a) * (ISLAND.radius - 0.1), Math.sin(a) * (ISLAND.radius - 0.1)) - ring.d;
        } else {
          y = ISLAND.topY - wobbleDepth;
        }
        positions.push(Math.cos(a) * rr, y, Math.sin(a) * rr);
        uvs.push((s / segments) * 4, 1 - Math.min(ring.d / 8.2, 1) * 2.6);
        const color = colorForKind(ring.kind, random, ring.d);
        colors.push(color.r, color.g, color.b);
      }
    }

    const lastRingStart = positions.length / 3;
    positions.push(0, ISLAND.topY - 8.1, 0);
    uvs.push(0.5, 0);
    const tipColor = new THREE.Color('#4a4038');
    colors.push(tipColor.r, tipColor.g, tipColor.b);

    for (let ri = 0; ri < ROCK_RINGS.length - 1; ri++) {
      const top = ringArrays[ri];
      const bottom = ringArrays[ri + 1];
      for (let s = 0; s < segments; s++) {
        const n = (s + 1) % segments;
        const a = top + s;
        const b = top + n;
        const c = bottom + s;
        const d = bottom + n;
        // Wind the shell outward: the outside of the island must face the
        // camera when the island is seen from below.
        indices.push(a, b, c);
        indices.push(b, d, c);
      }
    }
    const last = ringArrays[ringArrays.length - 1];
    for (let s = 0; s < segments; s++) {
      const n = (s + 1) % segments;
      indices.push(last + s, last + n, lastRingStart);
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();

    const mesh = new THREE.Mesh(geo, this.underMaterial);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.name = 'island-underside';
    this.underMesh = mesh;
    this.group.add(mesh);
  }

  buildRimSkirt() {
    // The terrain ends in a single open edge. Without a skirt the camera can
    // see straight between the meadow and the rock below it, leaving a pale
    // halo of sky around the island. This band tucks under the grass and
    // overlaps the underside, so the rim reads as one solid piece of earth.
    const segments = this.lowPower ? 96 : 144;
    const random = mulberry32(ISLAND.seed + 211);
    // The first row is buried well inside the meadow and the second sits just
    // above the terrain's cut edge at the same radius. That guarantees the
    // skirt crosses the ground *inside* the rim, so the open edge of the terrain
    // is always covered and no sky can flash between grass and rock.
    const rows = [
      { r: 0.968, d: -0.12, kind: 'soil', under: true },
      { r: 1.0, d: 0.03, kind: 'grass' },
      { r: 1.016, d: -0.05, kind: 'grass' },
      { r: 1.006, d: -0.26, kind: 'soil', grassy: 0.3 },
      { r: 0.998, d: -0.52, kind: 'soil', grassy: 0.14 },
      { r: 0.992, d: -0.86, kind: 'soil' },
      { r: 0.986, d: -1.2, kind: 'soil' },
      { r: 0.979, d: -1.58, kind: 'rock' },
      { r: 0.972, d: -2.0, kind: 'rock' },
      { r: 0.964, d: -2.48, kind: 'rock' },
    ];
    const positions = [];
    const colors = [];
    const uvs = [];
    const indices = [];
    const starts = [];

    for (let ri = 0; ri < rows.length; ri++) {
      const row = rows[ri];
      starts.push(positions.length / 3);
      for (let s = 0; s < segments; s++) {
        const a = (s / segments) * TAU_CONST;
        // Match the terrain's own edge wobble so the skirt hugs it exactly.
        const wobble = 1 + 0.0045 * Math.sin(a * 7 + 1.7) + 0.003 * Math.sin(a * 13 - 0.8);
        const rr = ISLAND.radius * row.r * wobble;
        const x = Math.cos(a) * rr;
        const z = Math.sin(a) * rr;
        const base = terrainHeight(
          Math.cos(a) * (ISLAND.radius - 0.02),
          Math.sin(a) * (ISLAND.radius - 0.02)
        );
        // Buried rows follow the actual ground under the meadow, so they can
        // never rise above it; outer rows hang from the edge height.
        const y = row.under ? terrainHeight(x, z) + row.d : base + row.d;
        const jag = ri < 2 ? 0 : (random() - 0.5) * (ri > 3 ? 0.16 : 0.05);
        positions.push(x, y + jag, z);
        uvs.push((s / segments) * 5, 1 - Math.min(ri / 3, 1));
        const grassA = new THREE.Color('#89a860');
        const grassB = new THREE.Color('#6b8849');
        const soilA = new THREE.Color('#6a553b');
        const soilB = new THREE.Color('#4c3f2f');
        let color;
        if (row.kind === 'grass') {
          color = grassA.clone().lerp(grassB, random() * 0.6);
          // Turf darkens and picks up earth as it curls under.
          const roll = clamp((-row.d) / 0.3, 0, 1);
          color.lerp(soilA, roll * 0.16 + random() * 0.05);
        } else if (row.kind === 'soil') {
          color = soilA.clone().lerp(soilB, random() * 0.55);
          if (row.grassy) color.lerp(grassB, row.grassy * (0.6 + random() * 0.4));
          // Lichen and moss cling to the upper soil band.
          if (random() > 0.72) color.lerp(new THREE.Color('#63764c'), 0.18 + random() * 0.2);
        } else {
          color = colorForKind('rock', random, row.d < -2.1 ? 2.8 : 1.6);
          if (random() > 0.86) color.lerp(new THREE.Color('#5f7249'), 0.22);
        }
        colors.push(color.r, color.g, color.b);
      }
    }

    for (let ri = 0; ri < rows.length - 1; ri++) {
      const top = starts[ri];
      const bottom = starts[ri + 1];
      for (let s = 0; s < segments; s++) {
        const n = (s + 1) % segments;
        const a = top + s;
        const b = top + n;
        const c = bottom + s;
        const d = bottom + n;
        indices.push(a, b, c);
        indices.push(b, d, c);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, this.underMaterial);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.name = 'island-rim-skirt';
    this.rimSkirt = mesh;
    this.group.add(mesh);
  }

  buildRimDrapes() {
    // Irregular pads of turf and moss spilling over the rock face. They
    // overlap the otherwise clean boundary between the meadow and the
    // underside, so the eye reads one eroding piece of earth.
    const random = mulberry32(ISLAND.seed + 733);
    const parts = [];
    const count = this.lowPower ? 28 : 48;
    const palette = ['#597741', '#68884b', '#4c6a37', '#748f52'];
    const up = new THREE.Vector3(0, 1, 0);
    for (let i = 0; i < count; i++) {
      const a = random() * TAU_CONST;
      const rr = ISLAND.radius * (1.002 + random() * 0.012);
      const x = Math.cos(a) * rr;
      const z = Math.sin(a) * rr;
      const baseY = terrainHeight(
        Math.cos(a) * (ISLAND.radius - 0.02),
        Math.sin(a) * (ISLAND.radius - 0.02)
      );
      const geo = new THREE.SphereGeometry(
        1,
        this.lowPower ? 6 : 8,
        4,
        0,
        TAU_CONST,
        0,
        Math.PI * 0.54
      );
      geo.scale(0.17 + random() * 0.24, 0.06 + random() * 0.08, 0.15 + random() * 0.2);
      const outward = new THREE.Vector3(Math.cos(a), -0.3 - random() * 0.35, Math.sin(a)).normalize();
      geo.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(up, outward));
      geo.translate(x, baseY - 0.12 - random() * 0.42, z);
      const color = new THREE.Color(palette[Math.floor(random() * palette.length)]);
      color.offsetHSL(0, 0, (random() - 0.5) * 0.06);
      const colors = [];
      for (let v = 0; v < geo.attributes.position.count; v++) {
        colors.push(color.r, color.g, color.b);
      }
      geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
      parts.push(geo);
    }
    const merged = mergeGeometries(parts, false);
    parts.forEach((g) => g.dispose());
    const tex = paintedGroundTexture();
    const material = new THREE.MeshStandardMaterial({
      vertexColors: true,
      map: tex,
      bumpMap: tex,
      bumpScale: 0.02,
      roughness: 1,
      metalness: 0,
    });
    this.drapeSnow = addSnowShader(material, 0, {
      mode: 'dust',
      snowColor: '#e2ecf3',
      strength: 0.7,
    });
    const mesh = new THREE.Mesh(merged, material);
    mesh.name = 'island-rim-drapes';
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    this.group.add(mesh);
    this.rimDrapes = mesh;
  }

  buildRoots() {    const roots = [];
    const random = mulberry32(ISLAND.seed + 9);
    const material = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.95,
      metalness: 0,
    });

    for (let i = 0; i < 18; i++) {
      const a = random() * TAU_CONST;
      const rr = ISLAND.radius * (0.55 + random() * 0.35);
      const x = Math.cos(a) * rr;
      const z = Math.sin(a) * rr;
      const topY = terrainHeight(x, z) - 0.15;
      const length = 1.2 + random() * 2.8;
      const sway = (random() - 0.5) * 1.2;
      const points = [];
      const segs = 4;
      for (let p = 0; p <= segs; p++) {
        const t = p / segs;
        points.push(
          new THREE.Vector3(
            x + Math.sin(a) * 0.2 * t + sway * t * t,
            topY - length * t - 0.3 * Math.sin(t * Math.PI),
            z + Math.cos(a) * 0.2 * t + sway * 0.4 * t * t
          )
        );
      }
      const curve = new THREE.CatmullRomCurve3(points);
      const tube = new THREE.TubeGeometry(curve, 8, 0.035 + random() * 0.05, 4, false);
      const color = new THREE.Color('#4d3726').lerp(new THREE.Color('#6b5239'), random());
      const colors = [];
      for (let v = 0; v < tube.attributes.position.count; v++) {
        colors.push(color.r, color.g, color.b);
      }
      tube.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
      roots.push(tube);
    }

    if (roots.length) {
      const merged = mergeGeometries(roots, false);
      roots.forEach((g) => g.dispose());
      const mesh = new THREE.Mesh(merged, material);
      mesh.castShadow = true;
      mesh.name = 'hanging-roots';
      this.group.add(mesh);
    }
  }

  buildCrystals() {
    const random = mulberry32(ISLAND.seed + 133);
    const geos = [];
    const glowMat = new THREE.SpriteMaterial({
      map: glowTexture(),
      color: '#7ee8d7',
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      opacity: 0.75,
    });

    // Height of the rocky cone at a given radius, using the same ring table as
    // the underside. Crystals are then anchored to that surface: their body
    // stays in the wall and only the tip glows past it. Previously they were
    // dropped at arbitrary depths and could hang in open air under the island.
    const surfaceY = (radius) => {
      const t = clamp(radius / ISLAND.radius, 0, 1);
      for (let ri = 2; ri < ROCK_RINGS.length - 1; ri++) {
        const a = ROCK_RINGS[ri];
        const b = ROCK_RINGS[ri + 1];
        if (t <= a.r && t >= b.r) {
          const k = (a.r - t) / (a.r - b.r);
          return ISLAND.topY - lerp(a.d, b.d, k);
        }
      }
      return ISLAND.topY - ROCK_RINGS[ROCK_RINGS.length - 1].d;
    };

    for (let i = 0; i < 7; i++) {
      const a = random() * TAU_CONST;
      const rr = ISLAND.radius * (0.45 + random() * 0.35);
      const x = Math.cos(a) * rr;
      const z = Math.sin(a) * rr;
      const base = 0.12 + random() * 0.2;
      const stretch = 2.4 + random() * 1.6;
      const half = base * stretch;
      const wall = surfaceY(rr);
      const y = wall + half * 0.45;
      const geo = new THREE.OctahedronGeometry(base, 0);
      geo.scale(0.7, stretch, 0.7);
      geo.rotateZ((random() - 0.5) * 0.5);
      geo.translate(x, y, z);
      geos.push(geo);

      const sprite = new THREE.Sprite(glowMat.clone());
      sprite.position.set(x, wall - 0.04, z);
      sprite.scale.setScalar(0.34 + random() * 0.26);
      sprite.material.opacity = 0.36 + random() * 0.22;
      this.group.add(sprite);
    }
    const merged = mergeGeometries(geos, false);
    geos.forEach((g) => g.dispose());
    const material = new THREE.MeshStandardMaterial({
      color: '#8af0dd',
      emissive: '#2fb8ab',
      emissiveIntensity: 1.4,
      roughness: 0.2,
      metalness: 0.1,
      transparent: true,
      opacity: 0.9,
    });
    const mesh = new THREE.Mesh(merged, material);
    this.group.add(mesh);
  }

  makeRockGeometry(seed, scale) {
    const geo = new THREE.DodecahedronGeometry(scale, 1);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      // Sample by position so duplicated vertices stay welded and the rock
      // keeps its facets instead of cracking into loose shards.
      const n =
        1 +
        Math.sin((x / scale) * 3.4 + seed) *
          Math.cos((y / scale) * 2.9 + seed * 1.7) *
          Math.sin((z / scale) * 3.1 + seed * 0.6) *
          0.17;
      pos.setXYZ(i, x * n, y * n * 0.8, z * n);
    }
    geo.computeVertexNormals();
    return geo;
  }

  makeRockDropGeometry(radius, height, seed, segments = 16) {
    const random = mulberry32(seed);
    const ringDefs = [
      { r: 1.0, d: 0.0, kind: 'rock' },
      { r: 0.97, d: 0.07, kind: 'rock' },
      { r: 0.88, d: 0.22, kind: 'rock' },
      { r: 0.72, d: 0.43, kind: 'rock' },
      { r: 0.51, d: 0.64, kind: 'rock' },
      { r: 0.28, d: 0.82, kind: 'rock' },
      { r: 0.08, d: 0.95, kind: 'rock' },
    ];
    const positions = [];
    const colors = [];
    const uvs = [];
    const indices = [];
    const starts = [];
    for (let ri = 0; ri < ringDefs.length; ri++) {
      const ring = ringDefs[ri];
      starts.push(positions.length / 3);
      for (let s = 0; s < segments; s++) {
        const a = (s / segments) * TAU_CONST;
        const jag = ri === 0 ? 1 : 1 + (random() - 0.5) * 0.2;
        const rr = radius * ring.r * jag;
        const y = -height * ring.d + (ri > 0 ? (random() - 0.5) * height * 0.06 : 0);
        positions.push(Math.cos(a) * rr, y, Math.sin(a) * rr);
        uvs.push((s / segments) * 3.5, 1 - ring.d * 2.2);
        const color = colorForKind(ring.kind, random, ring.d * height);
        colors.push(color.r, color.g, color.b);
      }
    }
    const tip = positions.length / 3;
    positions.push(0, -height, 0);
    uvs.push(0.5, 0);
    const tipColor = new THREE.Color('#4a4038');
    colors.push(tipColor.r, tipColor.g, tipColor.b);

    for (let ri = 0; ri < ringDefs.length - 1; ri++) {
      const top = starts[ri];
      const bottom = starts[ri + 1];
      for (let s = 0; s < segments; s++) {
        const n = (s + 1) % segments;
        const a = top + s;
        const b = top + n;
        const c = bottom + s;
        const d = bottom + n;
        indices.push(a, b, c);
        indices.push(b, d, c);
      }
    }
    const last = starts[starts.length - 1];
    for (let s = 0; s < segments; s++) {
      const n = (s + 1) % segments;
      indices.push(last + s, last + n, tip);
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }

  makeFloatingRock({ x, y, z, scale = 1, seed = 1, tree = false, crystal = false, relic = false }) {
    const group = new THREE.Group();
    group.position.set(x, y, z);
    const random = mulberry32(seed);

    const rock = new THREE.Mesh(this.makeRockGeometry(seed, scale), this.rockMaterial);
    rock.castShadow = true;
    rock.receiveShadow = true;
    group.add(rock);

    const under = new THREE.Mesh(this.makeRockDropGeometry(scale * 0.78, scale * 1.34, seed + 17), this.rockDropMaterial);
    under.position.y = -scale * 0.16;
    under.castShadow = true;
    under.receiveShadow = true;
    group.add(under);

    const mossGeo = new THREE.SphereGeometry(scale * 0.86, 9, 5, 0, TAU_CONST, 0, Math.PI * 0.45);
    mossGeo.scale(1.08, 0.44, 1.08);
    const moss = new THREE.Mesh(mossGeo, this.mossMaterial);
    moss.position.y = scale * 0.44;
    moss.castShadow = true;
    moss.receiveShadow = true;
    group.add(moss);
    // Match the moss cap's ellipsoid exactly: the cap is a half-sphere of
    // radius 0.86 * scale squashed to 0.44, sitting at y = 0.44 * scale.
    // Grass is then seated a touch below that surface so every blade springs
    // out of the moss instead of hovering over it.
    this.floatingGrassSpots.push({
      parent: group,
      radius: scale * 0.89,
      baseY: scale * 0.44,
      domeHeight: scale * 0.3784,
      size: scale * 1.7,
    });

    if (tree) {
      this.floatingTreeSpots.push({
        parent: group,
        x: (random() - 0.5) * scale * 0.16,
        y: scale * 0.67,
        z: (random() - 0.5) * scale * 0.16,
        size: scale * 0.52,
        type: random() > 0.45 ? 'broadleaf' : 'blossom',
        variant: Math.floor(random() * 3),
        rotation: random() * TAU_CONST,
      });
    }

    if (crystal) {
      const crystalMat = new THREE.MeshStandardMaterial({
        color: '#9ae9ff',
        emissive: '#348ca3',
        emissiveIntensity: 1.4,
        roughness: 0.15,
      });
      for (let i = 0; i < 3; i++) {
        const c = new THREE.Mesh(new THREE.OctahedronGeometry(scale * 0.12, 0), crystalMat);
        c.scale.set(0.6, 2.1, 0.6);
        c.position.set((random() - 0.5) * scale * 0.45, scale * (0.5 + random() * 0.2), (random() - 0.5) * scale * 0.45);
        c.rotation.z = (random() - 0.5) * 0.5;
        group.add(c);
      }
    }

    // A generous invisible target makes the small rock easy to click-drag.
    const hit = new THREE.Mesh(
      new THREE.SphereGeometry(scale * 1.45, 8, 6),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
    );
    hit.userData.floatingRock = group;
    group.add(hit);

    group.userData = {
      baseY: y,
      phase: random() * TAU_CONST,
      bobSpeed: 0.35 + random() * 0.3,
      bobAmount: 0.12 + random() * 0.18,
      spin: (random() - 0.5) * 0.08,
      relic,
    };
    group.traverse((o) => {
      if (o.isMesh) {
        o.castShadow = true;
        o.receiveShadow = true;
      }
    });
    this.group.add(group);
    this.floatingRocks.push(group);
    if (relic) {
      this.majorRock = group;
      group.userData.basePosition = new THREE.Vector3(x, y, z);
    }
    return group;
  }

  buildFloatingRocks() {
    this.makeFloatingRock({
      x: FLOATING_ROCK_RELIC.x,
      y: FLOATING_ROCK_RELIC.y,
      z: FLOATING_ROCK_RELIC.z,
      scale: 1.25,
      seed: 22,
      tree: true,
      relic: true,
    });
    this.makeFloatingRock({ x: -12.3, y: 3.4, z: 4.6, scale: 0.7, seed: 33, crystal: true });
    this.makeFloatingRock({ x: 10.7, y: -2.2, z: -7.5, scale: 0.9, seed: 44, tree: false });
    this.makeFloatingRock({ x: -10.6, y: -3.8, z: -5.9, scale: 0.55, seed: 55 });
    this.makeFloatingRock({ x: 13.4, y: 0.6, z: -3.1, scale: 0.45, seed: 66, crystal: true });
    this.makeFloatingRock({ x: -8.3, y: 6.2, z: 8.2, scale: 0.5, seed: 77, tree: true });
  }

  makeMossyDistantIsland(scale, seed) {
    const group = new THREE.Group();
    const random = mulberry32(seed);

    const body = new THREE.Mesh(this.makeRockGeometry(seed, scale * 0.68), this.rockMaterial);
    body.scale.y = 0.66;
    body.position.y = -scale * 0.04;
    body.castShadow = true;
    body.receiveShadow = true;
    group.add(body);

    const under = new THREE.Mesh(this.makeRockDropGeometry(scale * 0.53, scale * 0.95, seed + 31, 14), this.rockDropMaterial);
    under.position.y = -scale * 0.26;
    under.castShadow = true;
    under.receiveShadow = true;
    group.add(under);

    const mossGeo = new THREE.SphereGeometry(scale * 0.62, 10, 5, 0, TAU_CONST, 0, Math.PI * 0.44);
    mossGeo.scale(1.1, 0.4, 1.1);
    const moss = new THREE.Mesh(mossGeo, this.mossMaterial);
    moss.position.y = scale * 0.1;
    moss.castShadow = true;
    moss.receiveShadow = true;
    group.add(moss);
    this.floatingGrassSpots.push({
      parent: group,
      radius: scale * 0.65,
      baseY: scale * 0.1,
      domeHeight: scale * 0.248,
      size: scale * 1.2,
    });

    // Record brush-tree spots; the vegetation system fills them in after boot.
    const count = 3 + Math.floor(random() * 2);
    for (let i = 0; i < count; i++) {
      const a = random() * TAU_CONST;
      const rad = random() * scale * 0.42;
      this.floatingTreeSpots.push({
        parent: group,
        x: Math.cos(a) * rad,
        y: scale * 0.16,
        z: Math.sin(a) * rad,
        size: scale * (0.2 + random() * 0.08),
        type: random() > 0.55 ? 'pine' : 'broadleaf',
        variant: Math.floor(random() * 3),
        rotation: random() * TAU_CONST,
      });
    }
    group.userData.phase = random() * TAU_CONST;
    group.userData.baseY = 0;
    return group;
  }

  buildDistantIslands() {
    this.distant = [];
    const specs = [
      { x: -42, y: 3.2, z: -36, s: 3.4 },
      { x: 46, y: -2, z: -22, s: 2.3 },
      { x: 38, y: 13, z: 48, s: 1.5 },
    ];
    specs.forEach((spec, i) => {
      const isle = this.makeMossyDistantIsland(spec.s, 500 + i);
      isle.position.set(spec.x, spec.y, spec.z);
      isle.userData.baseY = spec.y;
      this.distant.push(isle);
      this.group.add(isle);
    });
  }

  attachTreeSource(vegetation) {
    this.treeSource = vegetation;
    for (const spot of this.floatingTreeSpots) {
      if (spot.added) continue;
      const tree = vegetation.createTreeDisplay({
        type: spot.type,
        scale: spot.size,
        variant: spot.variant,
      });
      tree.position.set(spot.x, spot.y, spot.z);
      tree.rotation.y = spot.rotation;
      spot.parent.add(tree);
      spot.added = tree;
    }
  }

  getRelicParent() {
    return this.majorRock;
  }

  update(dt, time, { wind = 0, snow = 0 } = {}) {
    if (this.snowUniform) this.snowUniform.value = snow;
    if (this.rockSnow) this.rockSnow.value = snow;
    if (this.rockDropSnow) this.rockDropSnow.value = snow;
    if (this.mossSnow) this.mossSnow.value = snow;
    if (this.drapeSnow) this.drapeSnow.value = snow;
    for (const rock of this.floatingRocks) {
      const { baseY, phase, bobSpeed, bobAmount, spin } = rock.userData;
      rock.position.y = baseY + Math.sin(time * bobSpeed + phase) * bobAmount;
      rock.rotation.y += spin * dt;
      rock.rotation.z = Math.sin(time * 0.3 + phase) * 0.015;
    }
    for (const isle of this.distant || []) {
      isle.position.y = isle.userData.baseY + Math.sin(time * 0.15 + isle.userData.phase) * 0.5;
      isle.rotation.y += dt * 0.008;
    }
  }
}
