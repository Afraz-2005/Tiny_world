import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import {
  ISLAND,
  OLD_OAK,
  PATHS,
  POND,
  GROVE,
  STREAM,
  STREAM_POINTS,
  WATERFALL_TOP,
  TAU_CONST,
  closestStreamPoint,
  pondDistance,
  streamWidth,
} from './Layout.js';
import { terrainHeight } from './heightfield.js';
import { mulberry32, clamp, smoothstep, easeOutElastic, easeOutCubic, lerp, TAU } from '../utils/math.js';
import { addSnowShader } from '../utils/shaders.js';
import {
  leafBrushTexture,
  needleBrushTexture,
  grassBrushTexture,
  barkTexture,
  clothTexture,
} from '../utils/brushTextures.js';

const FLOWER_PALETTES = [
  ['#f9f1dc', '#f5d28a', '#f7b5c8'],
  ['#f3a6bc', '#f7dbe2', '#ffc9d6'],
  ['#f6d05c', '#f0b23f', '#fae39b'],
  ['#b9a5e8', '#d3c7f2', '#fff0f4'],
];

const UP = new THREE.Vector3(0, 1, 0);
const FORWARD = new THREE.Vector3(0, 0, 1);
const LEAF_PALETTE = ['#4a7834', '#58883d', '#679747', '#75a452', '#3e692c', '#7eab59'];
const PINE_PALETTE = ['#39613d', '#446e46', '#4f7c50', '#315636', '#5c8a5b'];
const BLOSSOM_PALETTE = ['#e9a6ba', '#f1bccb', '#f6d3de', '#dd93aa', '#fbe6ec'];
const BUSH_PALETTE = ['#446f33', '#517e3b', '#5f8d45', '#3d642d'];

function colorGeometry(geo, color) {
  const c = color instanceof THREE.Color ? color : new THREE.Color(color);
  const colors = new Float32Array(geo.attributes.position.count * 3);
  for (let i = 0; i < geo.attributes.position.count; i++) {
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return geo;
}

function cylinderBetween(a, b, r1, r2, segments = 5) {
  const direction = new THREE.Vector3().subVectors(b, a);
  const length = direction.length();
  const geo = new THREE.CylinderGeometry(r2, r1, length, segments, 1);
  geo.translate(0, length / 2, 0);
  const quaternion = new THREE.Quaternion().setFromUnitVectors(UP, direction.clone().normalize());
  geo.applyQuaternion(quaternion);
  geo.translate(a.x, a.y, a.z);
  return geo;
}

// A limb built from short, slightly kinked segments. The result reads as one
// continuous bent branch instead of a stack of straight cylinders.
function curvedLimb(points, radii, segments = 6) {
  const parts = [];
  for (let i = 0; i < points.length - 1; i++) {
    parts.push(cylinderBetween(points[i], points[i + 1], radii[i], radii[i + 1], segments));
  }
  return mergeGeometries(parts, false);
}

function makeGrassClumpGeometry() {
  const planes = 3;
  const cols = 2;
  const rows = 4;
  const width = 0.56;
  const height = 0.52;
  const parts = [];

  for (let p = 0; p < planes; p++) {
    const angle = (p / planes) * Math.PI;
    const positions = [];
    const uvs = [];
    const indices = [];
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    for (let row = 0; row <= rows; row++) {
      const v = row / rows;
      const bend = Math.sin(v * Math.PI * 0.9) * 0.045;
      for (let col = 0; col <= cols; col++) {
        const u = col / cols;
        const px = (u - 0.5) * width;
        const py = v * height;
        positions.push(px * cos + bend * sin, py, -px * sin + bend * cos);
        uvs.push(u, v);
      }
    }
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const a = row * (cols + 1) + col;
        const b = a + 1;
        const c = a + cols + 1;
        const d = c + 1;
        indices.push(a, c, b, b, c, d);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();

    // Grass should catch the sky, not flicker between plane normals.
    const normals = geo.attributes.normal;
    for (let i = 0; i < normals.count; i++) normals.setXYZ(i, 0, 1, 0);
    normals.needsUpdate = true;
    parts.push(geo);
  }

  const merged = mergeGeometries(parts, false);
  parts.forEach((g) => g.dispose());
  return merged;
}

export class Vegetation {
  constructor({ terrain, lowPower = false, interactions } = {}) {
    this.terrain = terrain;
    this.lowPower = lowPower;
    this.root = new THREE.Group();
    this.root.name = 'vegetation';
    this.planted = [];
    this.treeAgents = [];
    this.treeColliders = [];
    this.plantCounts = { tree: 0, flower: 0, grass: 0 };
    this.caps = { tree: lowPower ? 28 : 48, flower: lowPower ? 42 : 80, grass: lowPower ? 90 : 180 };
    this.grassClumps = [];
    this.addedGrassMesh = null;
    this.removableTrees = [];
    this.removedTrees = [];
    this.time = 0;
    this.interactions = interactions;

    this.timeUniform = { value: 0 };
    this.flowerTimeUniform = { value: 0 };
    this.random = mulberry32(ISLAND.seed + 853);

    this.buildMaterials();
    this.buildVariants();
    this.placeInitialTrees();
    this.buildOldOak();
    this.buildBushes();
    this.buildMushrooms();
    this.buildFallenLog();
    this.buildGrass();
    this.buildBankGrass();
    this.buildRimGrass();
    this.buildAddedGrass();
    this.buildWildflowers();
    this.buildGhosts();
  }

  buildMaterials() {
    this.leafTexture = leafBrushTexture();
    this.leafMaterial = new THREE.MeshStandardMaterial({
      map: this.leafTexture,
      vertexColors: true,
      alphaTest: 0.3,
      side: THREE.DoubleSide,
      roughness: 0.94,
      metalness: 0,
    });
    this.leafSnow = addSnowShader(this.leafMaterial, 0, {
      mode: 'leaf',
      deadColor: '#7b6a4e',
      greyColor: '#9b988c',
      strength: 0.8,
    });
    this.leafDepthMaterial = new THREE.MeshDepthMaterial({
      depthPacking: THREE.RGBADepthPacking,
      map: this.leafTexture,
      alphaTest: 0.3,
    });

    this.needleTexture = needleBrushTexture();
    this.needleMaterial = new THREE.MeshStandardMaterial({
      map: this.needleTexture,
      vertexColors: true,
      alphaTest: 0.3,
      side: THREE.DoubleSide,
      roughness: 0.96,
      metalness: 0,
      emissive: new THREE.Color('#1b2f1c'),
      emissiveIntensity: 0.22,
    });
    this.needleSnow = addSnowShader(this.needleMaterial, 0, {
      mode: 'pine',
      greyColor: '#7c857e',
      strength: 0.92,
    });
    this.needleDepthMaterial = new THREE.MeshDepthMaterial({
      depthPacking: THREE.RGBADepthPacking,
      map: this.needleTexture,
      alphaTest: 0.3,
    });

    this.barkMaterial = new THREE.MeshStandardMaterial({
      map: barkTexture(),
      bumpMap: barkTexture(),
      bumpScale: 0.035,
      color: '#c9b08f',
      roughness: 0.98,
      metalness: 0,
    });
    this.coreMaterial = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.98,
      metalness: 0,
      flatShading: true,
    });

    this.grassTexture = grassBrushTexture();
    this.grassMaterial = new THREE.MeshStandardMaterial({
      map: this.grassTexture,
      alphaTest: 0.32,
      side: THREE.DoubleSide,
      roughness: 1,
      metalness: 0,
      transparent: false,
    });
    this.grassSnow = addSnowShader(this.grassMaterial);
    this.grassMaterial.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = this.timeUniform;
      // addSnowShader is replaced below, so bind its uniform by hand. The
      // grass shader needs its own snow handling: grass cards stand upright,
      // so "upward face" snow would never show on them. Instead the blades
      // turn to dry straw and collect a cap of snow at the tips.
      shader.uniforms.uSnow = this.grassSnow;
      shader.vertexShader = `uniform float uTime;
        uniform float uSnow;
        varying float vGrassH;
        varying float vGrassVar;\n${shader.vertexShader}`.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        #ifdef USE_INSTANCING
          vec3 iPos = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
          float bend = max(transformed.y, 0.0);
          float swayAmount = mix(1.0, 0.22, uSnow);
          float sway = (sin(uTime * 1.45 + iPos.x * 0.85 + iPos.z * 0.7) * 0.11
                     + sin(uTime * 2.65 + iPos.z * 1.1) * 0.035) * swayAmount;
          transformed.x += sway * bend * 0.6;
          transformed.z += cos(uTime * 1.15 + iPos.x * 0.6) * 0.045 * bend * swayAmount;
          // Heavy snow weighs the tips down and out, so the clump collapses
          // into a choked tuft instead of standing up like summer grass.
          float tip = smoothstep(0.1, 0.5, transformed.y);
          transformed.y -= uSnow * tip * 0.23;
          transformed.x += uSnow * tip * 0.09 * sin(iPos.x * 3.1 + iPos.z * 1.7);
          transformed.z += uSnow * tip * 0.09 * cos(iPos.z * 2.7 + iPos.x * 1.9);
          vGrassH = clamp(transformed.y / 0.52, 0.0, 1.0);
          vGrassVar = fract(sin(dot(iPos.xz, vec2(12.9898, 78.233))) * 43758.5453);
        #else
          vGrassH = clamp(transformed.y / 0.52, 0.0, 1.0);
          vGrassVar = 0.5;
        #endif`
      );
      shader.fragmentShader = `uniform float uSnow;
        varying float vGrassH;
        varying float vGrassVar;\n${shader.fragmentShader}`.replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        {
          // Summer green bleeds into the ochre of dead winter ferns.
          vec3 deadFern = vec3(0.42, 0.35, 0.21);
          float deadMix = smoothstep(0.02, 0.62, uSnow);
          diffuseColor.rgb = mix(diffuseColor.rgb, deadFern, deadMix * 0.97);
          // Snow settles in the base of the clump and caps the tips of the
          // brushstrokes, so the meadow reads as buried rather than just dry.
          float baseSnow = (1.0 - smoothstep(0.0, 0.3, vGrassH)) * uSnow * 0.5;
          float cap = smoothstep(0.38, 0.92, vGrassH)
                    * smoothstep(0.2, 0.86, uSnow)
                    * (0.6 + 0.4 * vGrassVar);
          vec3 snowWhite = vec3(0.90, 0.93, 0.97);
          diffuseColor.rgb = mix(diffuseColor.rgb, snowWhite, baseSnow);
          diffuseColor.rgb = mix(diffuseColor.rgb, snowWhite, cap * 0.95);
        }`
      );
    };
    this.grassMaterial.customProgramCacheKey = () => 'tinygrassbrush-snow';

    this.flowerMaterial = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.9,
      metalness: 0,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 1,
    });
    this.flowerMaterial.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = this.flowerTimeUniform;
      shader.vertexShader = `uniform float uTime;\n${shader.vertexShader}`.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        float swayF = smoothstep(0.0, 0.35, transformed.y);
        transformed.x += sin(uTime * 1.9 + transformed.y * 5.0 + position.x * 10.0) * 0.02 * swayF;
        transformed.z += cos(uTime * 1.5 + position.z * 8.0) * 0.014 * swayF;`
      );
    };
    this.flowerMaterial.customProgramCacheKey = () => 'tinyflowers';
  }

  makeLeafCard(position, normal, size, aspect, color) {
    const geo = new THREE.PlaneGeometry(size * aspect, size, 1, 1);
    const quaternion = new THREE.Quaternion().setFromUnitVectors(FORWARD, normal);
    // A little randomness stops every card from facing perfectly outward.
    const twist = new THREE.Quaternion().setFromEuler(
      new THREE.Euler(Math.random() * TAU, Math.random() * TAU, Math.random() * TAU)
    );
    quaternion.slerp(twist, 0.28 + Math.random() * 0.18);
    geo.applyQuaternion(quaternion);
    geo.translate(position.x, position.y, position.z);
    return colorGeometry(geo, color);
  }

  makeCanopy({
    seed,
    center,
    radius,
    count,
    minSize,
    maxSize,
    palette,
    aspect = 1,
    shell = 0.38,
    depthTint = 0.38,
  }) {
    const random = mulberry32(seed);
    const parts = [];
    const pos = new THREE.Vector3();
    const normal = new THREE.Vector3();
    const color = new THREE.Color();

    for (let i = 0; i < count; i++) {
      const u = random() * 2 - 1;
      const a = random() * TAU_CONST;
      const s = Math.sqrt(Math.max(0, 1 - u * u));
      const r = Math.pow(random(), shell);
      pos.set(
        center.x + Math.cos(a) * s * radius.x * r,
        center.y + u * radius.y * r,
        center.z + Math.sin(a) * s * radius.z * r
      );
      normal.set(pos.x - center.x, (pos.y - center.y) * 0.8, pos.z - center.z);
      if (normal.lengthSq() < 0.0001) normal.set(0, 1, 0);
      normal.normalize();
      // Loosen the orientation so the canopy reads as a mass of leaves.
      normal.x += (random() - 0.5) * 0.8;
      normal.y += (random() - 0.5) * 0.7;
      normal.z += (random() - 0.5) * 0.8;
      normal.normalize();

      color.set(palette[Math.floor(random() * palette.length)]);
      color.offsetHSL((random() - 0.5) * 0.025, (random() - 0.5) * 0.12, (random() - 0.5) * 0.09);
      const inside = 1 - r;
      const vertical = (pos.y - center.y) / (radius.y || 1);
      const shade = 0.72 + r * depthTint + vertical * 0.06 + (random() - 0.5) * 0.12 - inside * 0.1;
      color.multiplyScalar(clamp(shade, 0.45, 1.3));

      const size = minSize + random() * (maxSize - minSize);
      parts.push(this.makeLeafCard(pos, normal, size, aspect, color));
    }
    return mergeGeometries(parts, false);
  }

  makeBroadleaf(seed) {
    const random = mulberry32(seed);
    const trunkParts = [];
    trunkParts.push(
      curvedLimb(
        [
          new THREE.Vector3(0, 0, 0),
          new THREE.Vector3(0.03, 0.5, 0.02),
          new THREE.Vector3(0.11, 1.02, 0.04),
          new THREE.Vector3(0.06, 1.45, 0.02),
          new THREE.Vector3(0.15, 1.9, 0),
        ],
        [0.17, 0.14, 0.11, 0.085, 0.055],
        6
      )
    );
    // Sweeping boughs that curve up into the canopy.
    const boughs = [
      [[0.08, 1.2, 0.02], [0.42, 1.55, 0.12], [0.7, 2.05, 0.24], [0.64, 2.42, 0.18]],
      [[0.05, 1.35, 0], [-0.38, 1.6, -0.16], [-0.62, 2.0, -0.2], [-0.5, 2.38, -0.1]],
      [[0.09, 1.6, 0.03], [0.12, 1.92, 0.26], [0.05, 2.24, 0.44], [0.12, 2.48, 0.36]],
      [[0.04, 1.05, -0.02], [-0.18, 1.32, -0.34], [-0.12, 1.72, -0.44]],
    ];
    for (const pts of boughs) {
      trunkParts.push(
        curvedLimb(
          pts.map((p) => new THREE.Vector3(p[0], p[1], p[2])),
          [0.06, 0.043, 0.028, 0.014].slice(0, pts.length),
          5
        )
      );
    }
    // Roots gripping the hill.
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * TAU_CONST + random() * 0.5;
      trunkParts.push(
        curvedLimb(
          [
            new THREE.Vector3(Math.cos(a) * 0.08, 0.22, Math.sin(a) * 0.08),
            new THREE.Vector3(Math.cos(a) * 0.34, 0.07, Math.sin(a) * 0.34),
            new THREE.Vector3(Math.cos(a) * 0.52, 0.015, Math.sin(a) * 0.52),
          ],
          [0.075, 0.045, 0.012],
          5
        )
      );
    }

    const trunk = mergeGeometries(trunkParts, false);
    const leaves = this.makeCanopy({
      seed: seed * 13 + 3,
      center: new THREE.Vector3(0, 2.18, 0),
      radius: new THREE.Vector3(0.94, 0.66, 0.94),
      count: this.lowPower ? 420 : 680,
      minSize: 0.2,
      maxSize: 0.4,
      palette: LEAF_PALETTE,
      aspect: 1.15,
      depthTint: 0.4,
    });
    return {
      trunk,
      leaves,
      leafMaterial: this.leafMaterial,
      depthMaterial: this.leafDepthMaterial,
      height: 3.05,
      radius: 0.26,
    };
  }

  makePine(seed) {
    const random = mulberry32(seed);
    const trunkParts = [];
    trunkParts.push(
      curvedLimb(
        [
          new THREE.Vector3(0, 0, 0),
          new THREE.Vector3(0.02, 0.65, 0.02),
          new THREE.Vector3(-0.02, 1.3, 0),
          new THREE.Vector3(0.04, 1.95, -0.02),
          new THREE.Vector3(0.02, 2.5, 0),
        ],
        [0.13, 0.105, 0.082, 0.055, 0.03],
        5
      )
    );
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * TAU_CONST + random();
      const y = 0.85 + i * 0.32;
      trunkParts.push(
        curvedLimb(
          [
            new THREE.Vector3(0, y, 0),
            new THREE.Vector3(Math.cos(a) * 0.2, y + 0.06, Math.sin(a) * 0.2),
            new THREE.Vector3(Math.cos(a) * 0.37, y + 0.03, Math.sin(a) * 0.37),
          ],
          [0.045, 0.028, 0.01],
          4
        )
      );
    }

    // Dark inner masses give the needle sprays something to sit against.
    const cores = [];
    const tiers = 5;
    for (let i = 0; i < tiers; i++) {
      const t = i / (tiers - 1);
      const y = 1.02 + i * 0.36;
      const radius = (0.62 - t * 0.4) * (0.92 + random() * 0.14);
      const core = new THREE.ConeGeometry(radius * 0.72, 0.5, 7, 1);
      core.translate((random() - 0.5) * 0.04, y, (random() - 0.5) * 0.04);
      const coreColor = new THREE.Color(PINE_PALETTE[3]).multiplyScalar(0.9 + t * 0.12);
      colorGeometry(core, coreColor);
      cores.push(core);
    }

    const sprays = [];
    const pos = new THREE.Vector3();
    const dir = new THREE.Vector3();
    const color = new THREE.Color();
    const cardCount = this.lowPower ? 300 : 480;
    for (let i = 0; i < cardCount; i++) {
      const tier = Math.floor(random() * tiers);
      const t = tier / (tiers - 1);
      const y = 1.02 + tier * 0.36 + (random() - 0.5) * 0.2;
      const ring = (0.2 + random() * 0.45) * (1 - t * 0.45);
      const a = random() * TAU_CONST;
      pos.set(Math.cos(a) * ring, y + (random() - 0.5) * 0.12, Math.sin(a) * ring);
      dir.set(Math.cos(a), -0.12 - random() * 0.4, Math.sin(a)).normalize();

      const size = 0.28 + random() * 0.26;
      const geo = new THREE.PlaneGeometry(size, size * (0.9 + random() * 0.3), 1, 1);
      // Needle fans are widest at the outside of the branch.
      const q = new THREE.Quaternion().setFromUnitVectors(UP, dir);
      const roll = new THREE.Quaternion().setFromAxisAngle(dir, random() * TAU_CONST);
      q.premultiply(roll);
      geo.applyQuaternion(q);
      geo.translate(
        pos.x + dir.x * size * 0.36,
        pos.y + dir.y * size * 0.36,
        pos.z + dir.z * size * 0.36
      );
      color.set(PINE_PALETTE[Math.floor(random() * PINE_PALETTE.length)]);
      color.offsetHSL(0, (random() - 0.5) * 0.08, (random() - 0.5) * 0.08);
      color.multiplyScalar(0.82 + random() * 0.38 + t * 0.14);
      sprays.push(colorGeometry(geo, color));
    }

    return {
      trunk: mergeGeometries(trunkParts, false),
      leaves: mergeGeometries(sprays, false),
      core: mergeGeometries(cores, false),
      leafMaterial: this.needleMaterial,
      depthMaterial: this.needleDepthMaterial,
      height: 3.2,
      radius: 0.23,
    };
  }

  makeBlossom(seed) {
    const random = mulberry32(seed);
    const trunkParts = [];
    trunkParts.push(
      curvedLimb(
        [
          new THREE.Vector3(0, 0, 0),
          new THREE.Vector3(-0.03, 0.45, 0.02),
          new THREE.Vector3(0.04, 0.95, 0.03),
          new THREE.Vector3(0.01, 1.4, 0),
        ],
        [0.13, 0.1, 0.075, 0.045],
        6
      )
    );
    const boughs = [
      [[0.02, 0.9, 0.02], [0.32, 1.2, 0.15], [0.52, 1.55, 0.2]],
      [[0.01, 1.0, 0], [-0.28, 1.26, -0.14], [-0.46, 1.62, -0.16]],
      [[0.03, 1.2, 0.02], [0.08, 1.5, 0.1], [0.14, 1.8, 0.06]],
    ];
    for (const pts of boughs) {
      trunkParts.push(
        curvedLimb(
          pts.map((p) => new THREE.Vector3(p[0], p[1], p[2])),
          [0.045, 0.03, 0.012],
          5
        )
      );
    }

    const leaves = this.makeCanopy({
      seed: seed * 17 + 5,
      center: new THREE.Vector3(0, 1.68, 0),
      radius: new THREE.Vector3(0.82, 0.56, 0.82),
      count: this.lowPower ? 340 : 540,
      minSize: 0.18,
      maxSize: 0.34,
      palette: BLOSSOM_PALETTE,
      aspect: 1.1,
      depthTint: 0.35,
    });

    // A dusting of pale blossom clusters over the pink canopy.
    const extras = this.makeCanopy({
      seed: seed * 31 + 7,
      center: new THREE.Vector3(0, 1.78, 0),
      radius: new THREE.Vector3(0.78, 0.5, 0.78),
      count: this.lowPower ? 60 : 110,
      minSize: 0.12,
      maxSize: 0.2,
      palette: ['#fff5f8', '#ffe6ef', '#fbd0de'],
      depthTint: 0.2,
    });
    const merged = mergeGeometries([leaves, extras], false);
    leaves.dispose();
    extras.dispose();

    return {
      trunk: mergeGeometries(trunkParts, false),
      leaves: merged,
      leafMaterial: this.leafMaterial,
      depthMaterial: this.leafDepthMaterial,
      height: 2.7,
      radius: 0.23,
    };
  }

  buildVariants() {
    this.variants = {
      broadleaf: [this.makeBroadleaf(11), this.makeBroadleaf(23), this.makeBroadleaf(37)],
      pine: [this.makePine(51), this.makePine(68)],
      blossom: [this.makeBlossom(81), this.makeBlossom(97)],
    };
  }

  createTreeDisplay({ type = 'broadleaf', scale = 1, variant = 0 } = {}) {
    const list = this.variants[type] || this.variants.broadleaf;
    const data = list[variant % list.length];
    const group = new THREE.Group();
    const trunk = new THREE.Mesh(data.trunk, this.barkMaterial);
    const leaves = new THREE.Mesh(data.leaves, data.leafMaterial);
    trunk.castShadow = true;
    trunk.receiveShadow = true;
    leaves.castShadow = true;
    leaves.receiveShadow = true;
    leaves.customDepthMaterial = data.depthMaterial;
    group.add(trunk);
    if (data.core) {
      const core = new THREE.Mesh(data.core, this.coreMaterial);
      core.castShadow = true;
      core.receiveShadow = true;
      group.add(core);
    }
    group.add(leaves);
    group.scale.setScalar(scale);
    return group;
  }

  addTree(x, z, { type = 'broadleaf', scale = 1, variant = 0, planted = false } = {}) {
    const group = this.createTreeDisplay({ type, scale, variant });
    group.position.set(x, terrainHeight(x, z) - 0.02, z);
    group.rotation.y = this.random() * TAU_CONST;
    group.userData.baseScale = scale;
    this.root.add(group);

    const agent = {
      group,
      phase: this.random() * TAU,
      strength: 0.75 + this.random() * 0.5,
      baseScale: scale,
      planted,
      x,
      z,
      type,
      variant,
    };
    group.userData.treeAgent = agent;
    this.treeAgents.push(agent);
    this.treeColliders.push({ x, z, radius: 0.34 * scale, planted, agent });
    return group;
  }

  isFarFromTrees(x, z, min = 0.75) {
    return this.treeColliders.every((t) => Math.hypot(x - t.x, z - t.z) > min + t.radius);
  }

  placeInitialTrees() {
    const clusters = [
      { x: -4.6, z: -3.6, radius: 2.2, count: 7, types: ['pine', 'pine', 'broadleaf'] },
      { x: -6.4, z: -1.2, radius: 1.8, count: 4, types: ['broadleaf', 'broadleaf', 'blossom'] },
      { x: 4.6, z: -3.7, radius: 1.8, count: 4, types: ['pine', 'broadleaf'] },
      { x: -5.6, z: 3.4, radius: 1.4, count: 3, types: ['blossom', 'broadleaf'] },
      { x: 0.5, z: -1.6, radius: 1.4, count: 2, types: ['broadleaf'] },
    ];

    for (const cluster of clusters) {
      let placed = 0;
      let attempts = 0;
      while (placed < cluster.count && attempts < 100) {
        attempts++;
        const a = this.random() * TAU_CONST;
        const r = Math.sqrt(this.random()) * cluster.radius;
        const x = cluster.x + Math.cos(a) * r;
        const z = cluster.z + Math.sin(a) * r;
        if (!this.terrain.isPlantable(x, z, 'tree')) continue;
        if (!this.isFarFromTrees(x, z, 0.7)) continue;
        if (Math.hypot(x - OLD_OAK.x, z - OLD_OAK.z) < 2.0) continue;
        const type = cluster.types[Math.floor(this.random() * cluster.types.length)];
        const scale = 0.82 + this.random() * 0.46;
        this.addTree(x, z, {
          type,
          scale,
          variant: Math.floor(this.random() * this.variants[type].length),
        });
        placed++;
      }
    }

    // A ring of wind-shaped trees near the rim.
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * TAU_CONST + this.random() * 0.3;
      const r = 7.4 + this.random() * 1.3;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      if (pondDistance(x, z) < POND.radius + 1.6) continue;
      if (closestStreamPoint(x, z).dist < 1.8) continue;
      if (!this.terrain.isPlantable(x, z, 'tree')) continue;
      if (!this.isFarFromTrees(x, z, 0.8)) continue;
      const type = this.random() > 0.45 ? 'pine' : 'broadleaf';
      this.addTree(x, z, {
        type,
        scale: 0.7 + this.random() * 0.4,
        variant: Math.floor(this.random() * this.variants[type].length),
      });
    }
  }

  buildOldOak() {
    const random = mulberry32(9182);
    const trunkParts = [];
    trunkParts.push(
      curvedLimb(
        [
          new THREE.Vector3(0, 0, 0),
          new THREE.Vector3(0.02, 0.55, 0),
          new THREE.Vector3(0.1, 1.15, 0.03),
          new THREE.Vector3(0.04, 1.7, 0),
          new THREE.Vector3(0.16, 2.2, -0.02),
        ],
        [0.42, 0.36, 0.29, 0.23, 0.15],
        7
      )
    );
    const roots = [];
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * TAU_CONST + 0.3;
      roots.push(
        curvedLimb(
          [
            new THREE.Vector3(Math.cos(a) * 0.12, 0.5, Math.sin(a) * 0.12),
            new THREE.Vector3(Math.cos(a) * 0.52, 0.12, Math.sin(a) * 0.52),
            new THREE.Vector3(Math.cos(a) * 0.86, 0.02, Math.sin(a) * 0.86),
          ],
          [0.14, 0.08, 0.02],
          5
        )
      );
    }
    trunkParts.push(...roots);

    const branchTargets = [
      [[0.14, 1.75, 0], [0.72, 2.12, 0.26], [1.24, 2.54, 0.4], [1.32, 2.82, 0.36]],
      [[0.12, 1.68, 0], [-0.62, 2.0, -0.24], [-1.08, 2.42, -0.34], [-1.18, 2.7, -0.26]],
      [[0.1, 1.95, 0], [0.3, 2.28, -0.5], [0.52, 2.62, -0.88], [0.46, 2.9, -0.92]],
      [[0.1, 1.9, 0], [-0.28, 2.28, 0.56], [-0.42, 2.6, 0.98]],
    ];
    for (const pts of branchTargets) {
      trunkParts.push(
        curvedLimb(
          pts.map((p) => new THREE.Vector3(p[0], p[1], p[2])),
          [0.14, 0.095, 0.055, 0.025].slice(0, pts.length),
          6
        )
      );
    }

    const trunkGeo = mergeGeometries(trunkParts, false);
    const leafGeo = this.makeCanopy({
      seed: 611,
      center: new THREE.Vector3(0, 3.35, 0),
      radius: new THREE.Vector3(1.65, 1.12, 1.6),
      count: this.lowPower ? 900 : 1500,
      minSize: 0.22,
      maxSize: 0.44,
      palette: [...LEAF_PALETTE, '#86b260', '#416b2e'],
      aspect: 1.2,
      shell: 0.34,
      depthTint: 0.42,
    });

    const group = new THREE.Group();
    const trunkMesh = new THREE.Mesh(trunkGeo, this.barkMaterial);
    const leafMesh = new THREE.Mesh(leafGeo, this.leafMaterial);
    trunkMesh.castShadow = true;
    trunkMesh.receiveShadow = true;
    leafMesh.castShadow = true;
    leafMesh.receiveShadow = true;
    leafMesh.customDepthMaterial = this.leafDepthMaterial;
    group.add(trunkMesh, leafMesh);

    const x = OLD_OAK.x;
    const z = OLD_OAK.z;
    const y = terrainHeight(x, z);
    group.position.set(x, y - 0.04, z);
    group.rotation.y = 0.6;
    this.root.add(group);
    this.treeColliders.push({ x, z, radius: 0.8, planted: false });

    // A rope swing hanging from the eastern branch.
    const swingPivot = new THREE.Group();
    swingPivot.position.set(1.2, 2.54, 0.38);
    group.add(swingPivot);
    const ropeMat = new THREE.MeshStandardMaterial({ color: '#b39a6a', roughness: 1 });
    const seatMat = new THREE.MeshStandardMaterial({
      map: clothTexture('#8a5c3b', '#6b442c'),
      color: '#d8c3a6',
      roughness: 0.95,
    });
    for (const side of [-0.3, 0.3]) {
      const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 1.5, 4), ropeMat);
      rope.position.set(side, -0.75, 0);
      swingPivot.add(rope);
    }
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.08, 0.25), seatMat);
    seat.position.set(0, -1.5, 0);
    seat.castShadow = true;
    swingPivot.add(seat);
    this.swing = swingPivot;

    this.treeAgents.push({ group, phase: 1.2, strength: 0.5, baseScale: 1, planted: false });
  }

  makeBush(seed, density = 1) {
    const random = mulberry32(seed);
    const parts = [];
    const count = Math.round((this.lowPower ? 70 : 115) * density);
    const color = new THREE.Color();
    const pos = new THREE.Vector3();
    const normal = new THREE.Vector3();
    for (let i = 0; i < count; i++) {
      const a = random() * TAU_CONST;
      const r = Math.pow(random(), 0.4);
      const u = random() * 2 - 1;
      const s = Math.sqrt(Math.max(0, 1 - u * u));
      const radius = 0.3 + r * 0.12;
      pos.set(Math.cos(a) * s * radius, 0.24 + u * 0.24 * r, Math.sin(a) * s * radius);
      normal.set(Math.cos(a) * s, u * 0.7 + 0.3, Math.sin(a) * s).normalize();
      color.set(BUSH_PALETTE[Math.floor(random() * BUSH_PALETTE.length)]);
      color.offsetHSL(0, (random() - 0.5) * 0.1, (random() - 0.5) * 0.1);
      color.multiplyScalar(0.7 + random() * 0.4);
      const size = 0.14 + random() * 0.14;
      const geo = new THREE.PlaneGeometry(size, size, 1, 1);
      const q = new THREE.Quaternion().setFromUnitVectors(FORWARD, normal);
      q.slerp(
        new THREE.Quaternion().setFromEuler(
          new THREE.Euler(random() * TAU, random() * TAU, random() * TAU)
        ),
        0.4
      );
      geo.applyQuaternion(q);
      geo.translate(pos.x, pos.y, pos.z);
      parts.push(colorGeometry(geo, color));
    }
    if (random() > 0.55) {
      for (let i = 0; i < 5; i++) {
        const berry = new THREE.SphereGeometry(0.032, 5, 4);
        berry.translate((random() - 0.5) * 0.5, 0.28 + random() * 0.2, (random() - 0.5) * 0.5);
        colorGeometry(berry, '#c24c46');
        parts.push(berry);
      }
    }
    return mergeGeometries(parts, false);
  }

  buildBushes() {
    const geoA = this.makeBush(442);
    const geoB = this.makeBush(119);
    const spots = [
      [-5.4, 1.1], [-5.9, 2.7], [0.2, 4.6], [-0.2, -2.2], [2.6, -1.4],
      [5.2, 0.5], [6.6, -1.7], [-6.8, -3.6], [1.6, 5.6], [-3.0, -3.0],
      [6.9, 3.0], [-7.2, 0.0],
    ];
    for (let i = 0; i < spots.length; i++) {
      const [x, z] = spots[i];
      if (!this.terrain.isPlantable(x, z, 'flower')) continue;
      const mesh = new THREE.Mesh(i % 2 ? geoA : geoB, this.leafMaterial);
      mesh.position.set(x, terrainHeight(x, z), z);
      mesh.rotation.y = this.random() * TAU;
      mesh.scale.setScalar(0.85 + this.random() * 0.5);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.customDepthMaterial = this.leafDepthMaterial;
      this.root.add(mesh);
    }

    // The boulder on the east bank has been replaced by a fuller, brush-built
    // bush. Its extra leaf cards overlap the neighbouring shrub, so the bank
    // reads as one dense thicket rather than a pair of separate bushes.
    const bankX = 6.47;
    const bankZ = 2.56;
    if (this.terrain.isPlantable(bankX, bankZ, 'flower')) {
      const bankBush = new THREE.Mesh(this.makeBush(913, 1.5), this.leafMaterial);
      bankBush.position.set(bankX, terrainHeight(bankX, bankZ), bankZ);
      bankBush.rotation.y = 2.35;
      bankBush.scale.setScalar(1.3);
      bankBush.castShadow = true;
      bankBush.receiveShadow = true;
      bankBush.customDepthMaterial = this.leafDepthMaterial;
      this.root.add(bankBush);
    }
  }

  buildMushrooms() {
    const capMat = new THREE.MeshStandardMaterial({ color: '#c75a4b', roughness: 0.85 });
    const stemMat = new THREE.MeshStandardMaterial({ color: '#e8dcc2', roughness: 0.9 });
    const dotMat = new THREE.MeshStandardMaterial({ color: '#f5e8cf', roughness: 0.9 });
    const spots = [
      [GROVE.x + 0.7, GROVE.z + 0.5], [GROVE.x + 1.1, GROVE.z + 0.1],
      [GROVE.x + 0.2, GROVE.z + 1.0], [-5.0, -2.4], [2.0, -2.2],
      [5.8, 1.0], [-6.5, -2.0],
    ];
    for (const [x, z] of spots) {
      if (!this.terrain.isPlantable(x, z, 'flower')) continue;
      const group = new THREE.Group();
      const h = 0.14 + this.random() * 0.14;
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.04, h, 6), stemMat);
      stem.position.y = h / 2;
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.1 + this.random() * 0.07, 8, 4, 0, TAU, 0, Math.PI / 2), capMat);
      cap.position.y = h;
      cap.scale.y = 0.55;
      group.add(stem, cap);
      for (let d = 0; d < 3; d++) {
        const dot = new THREE.Mesh(new THREE.SphereGeometry(0.014, 4, 3), dotMat);
        const a = this.random() * TAU;
        dot.position.set(Math.cos(a) * 0.06, h + 0.02, Math.sin(a) * 0.06);
        group.add(dot);
      }
      group.position.set(x, terrainHeight(x, z), z);
      group.rotation.y = this.random() * TAU;
      const s = 0.8 + this.random() * 0.6;
      group.scale.setScalar(s);
      this.root.add(group);
    }
  }

  buildFallenLog() {
    const bark = new THREE.MeshStandardMaterial({
      map: barkTexture(33),
      color: '#d8c4a8',
      roughness: 1,
    });
    const log = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 1.5, 7), bark);
    const x = GROVE.x + 1.9;
    const z = GROVE.z - 1.1;
    const y = terrainHeight(x, z);
    log.position.set(x, y + 0.16, z);
    log.rotation.z = Math.PI / 2;
    log.rotation.y = 0.4;
    log.castShadow = true;
    log.receiveShadow = true;
    this.root.add(log);

    // Moss painted in loose tufts along the top of the log.
    const random = mulberry32(788);
    const mossParts = [];
    const mossColor = new THREE.Color();
    for (let i = 0; i < 34; i++) {
      const t = random();
      const px = x - 0.7 + t * 1.4;
      const pz = z + (random() - 0.5) * 0.16;
      const py = y + 0.28 + random() * 0.04;
      const size = 0.08 + random() * 0.1;
      const geo = new THREE.PlaneGeometry(size, size);
      const normal = new THREE.Vector3((random() - 0.5) * 0.5, 1, (random() - 0.5) * 0.5).normalize();
      const q = new THREE.Quaternion().setFromUnitVectors(FORWARD, normal);
      q.slerp(
        new THREE.Quaternion().setFromEuler(
          new THREE.Euler(random() * TAU, random() * TAU, random() * TAU)
        ),
        0.35
      );
      geo.applyQuaternion(q);
      geo.translate(px, py, pz);
      mossColor.set(random() > 0.5 ? '#6f8f45' : '#53753a').multiplyScalar(0.8 + random() * 0.35);
      mossParts.push(colorGeometry(geo, mossColor));
    }
    const moss = new THREE.Mesh(mergeGeometries(mossParts, false), this.leafMaterial);
    moss.castShadow = true;
    moss.receiveShadow = true;
    this.root.add(moss);
  }

  buildGrass() {
    const random = mulberry32(ISLAND.seed + 3001);
    const geo = makeGrassClumpGeometry();
    const count = this.lowPower ? 2200 : 4600;
    const mesh = new THREE.InstancedMesh(geo, this.grassMaterial, count);
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    const normalVec = new THREE.Vector3();
    const normalQuat = new THREE.Quaternion();
    const yawQuat = new THREE.Quaternion();
    let planted = 0;
    let attempts = 0;
    while (planted < count && attempts < count * 7) {
      attempts++;
      const a = random() * TAU_CONST;
      const r = Math.sqrt(random()) * (ISLAND.radius - 0.2);
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      if (pondDistance(x, z) < POND.radius + 0.02) continue;
      const stream = closestStreamPoint(x, z);
      if (stream.dist < streamWidth(stream.t) * 0.5 + 0.04) continue;
      let nearPath = false;
      for (const path of [PATHS.main, PATHS.tower]) {
        for (let p = 0; p < path.length - 1 && !nearPath; p++) {
          const A = path[p];
          const B = path[p + 1];
          const vx = B.x - A.x;
          const vz = B.z - A.z;
          const len2 = vx * vx + vz * vz || 1;
          const t = clamp(((x - A.x) * vx + (z - A.z) * vz) / len2, 0, 1);
          if (Math.hypot(x - (A.x + vx * t), z - (A.z + vz * t)) < 0.3) nearPath = true;
        }
      }
      if (nearPath) continue;
      const normal = this.terrain.getNormalAt(x, z);
      if (normal.y < 0.62) continue;
      normalVec.set(normal.x, normal.y, normal.z).normalize();
      normalQuat.setFromUnitVectors(UP, normalVec);
      yawQuat.setFromAxisAngle(UP, random() * TAU_CONST);
      dummy.quaternion.copy(normalQuat).multiply(yawQuat);
      dummy.position.set(x, terrainHeight(x, z) - 0.015, z);
      const nearWater = Math.min(pondDistance(x, z) - POND.radius, closestStreamPoint(x, z).dist);
      const shoreScale = nearWater < 1.1 ? 0.62 : 1;
      const lush = (0.82 + random() * 0.55) * shoreScale;
      dummy.scale.set(lush, lush * (0.72 + random() * 0.38), lush);
      dummy.updateMatrix();
      mesh.setMatrixAt(planted, dummy.matrix);
      const dry = Math.sin(x * 0.52 + z * 0.31) * 0.5 + 0.5;
      color.setHSL(
        0.235 + random() * 0.055,
        0.38 + random() * 0.22,
        0.34 + random() * 0.17 + dry * 0.04
      );
      mesh.setColorAt(planted, color);
      planted++;
    }
    mesh.count = planted;
    mesh.receiveShadow = true;
    mesh.castShadow = false;
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.computeBoundingSphere();
    this.root.add(mesh);
    this.grassMesh = mesh;
  }

  buildBankGrass() {
    // A thick fringe of grass hugging both riverbanks. This is what makes the
    // channel feel carved into the meadow: the blades lean over the water and
    // hide the join instead of leaving a bare shelf or a row of stones.
    const random = mulberry32(ISLAND.seed + 5311);
    const geo = makeGrassClumpGeometry();
    const count = this.lowPower ? 380 : 820;
    const mesh = new THREE.InstancedMesh(geo, this.grassMaterial, count);
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    const normalVec = new THREE.Vector3();
    const normalQuat = new THREE.Quaternion();
    const yawQuat = new THREE.Quaternion();
    let planted = 0;
    let attempts = 0;
    while (planted < count && attempts < count * 8) {
      attempts++;
      const t = 0.015 + random() * 0.955;
      const raw = t * (STREAM_POINTS.length - 1);
      const i = Math.min(Math.floor(raw), STREAM_POINTS.length - 2);
      const f = raw - i;
      const a = STREAM_POINTS[i];
      const b = STREAM_POINTS[i + 1];
      const dx = b.x - a.x;
      const dz = b.z - a.z;
      const len = Math.hypot(dx, dz) || 1;
      const px = a.x + dx * f;
      const pz = a.z + dz * f;
      const side = random() < 0.5 ? -1 : 1;
      const half = streamWidth(t) * 0.5;
      const off = half + 0.02 + Math.pow(random(), 0.65) * 0.38;
      const x = px + (-dz / len) * side * off;
      const z = pz + (dx / len) * side * off;
      if (pondDistance(x, z) < POND.radius + 0.04) continue;
      if (Math.hypot(x - WATERFALL_TOP.x, z - WATERFALL_TOP.z) < 0.52) continue;
      const normal = this.terrain.getNormalAt(x, z);
      if (normal.y < 0.55) continue;
      normalVec.set(normal.x, normal.y, normal.z).normalize();
      normalQuat.setFromUnitVectors(UP, normalVec);
      yawQuat.setFromAxisAngle(UP, random() * TAU_CONST);
      dummy.quaternion.copy(normalQuat).multiply(yawQuat);
      dummy.position.set(x, terrainHeight(x, z) - 0.02, z);
      const lush = 0.82 + random() * 0.55;
      dummy.scale.set(lush, lush * (0.85 + random() * 0.45), lush);
      dummy.updateMatrix();
      mesh.setMatrixAt(planted, dummy.matrix);
      color.setHSL(0.245 + random() * 0.05, 0.42 + random() * 0.18, 0.3 + random() * 0.14);
      mesh.setColorAt(planted, color);
      planted++;
    }
    mesh.count = planted;
    mesh.receiveShadow = true;
    mesh.castShadow = false;
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.computeBoundingSphere();
    this.root.add(mesh);
    this.bankGrassMesh = mesh;
  }

  buildRimGrass() {
    // A fringe of grass along the lip of the island. Every blade is rooted in
    // the meadow inside the terrain mesh; nothing is allowed to hover out over
    // the rock face. The waterfall notch is left bare so the spillway stone and
    // water own that stretch of the rim.
    const random = mulberry32(ISLAND.seed + 4471);
    const geo = makeGrassClumpGeometry();
    const count = this.lowPower ? 120 : 230;
    const mesh = new THREE.InstancedMesh(geo, this.grassMaterial, count);
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    const normalVec = new THREE.Vector3();
    const normalQuat = new THREE.Quaternion();
    const yawQuat = new THREE.Quaternion();
    let placed = 0;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * TAU_CONST + (random() - 0.5) * 0.05;
      const r = ISLAND.radius * (0.966 + random() * 0.024);
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      if (Math.hypot(x - WATERFALL_TOP.x, z - WATERFALL_TOP.z) < 1.7) continue;
      const normal = this.terrain.getNormalAt(
        Math.cos(a) * (ISLAND.radius - 0.12),
        Math.sin(a) * (ISLAND.radius - 0.12)
      );
      normalVec.set(normal.x, Math.max(0.3, normal.y), normal.z).normalize();
      normalQuat.setFromUnitVectors(UP, normalVec);
      yawQuat.setFromAxisAngle(UP, random() * TAU_CONST);
      dummy.quaternion.copy(normalQuat).multiply(yawQuat);
      dummy.position.set(x, terrainHeight(x, z) - 0.03, z);
      const s = 0.6 + random() * 0.42;
      dummy.scale.set(s, s * (0.72 + random() * 0.4), s);
      dummy.updateMatrix();
      mesh.setMatrixAt(placed++, dummy.matrix);
      color.setHSL(
        0.235 + random() * 0.05,
        0.34 + random() * 0.2,
        0.27 + random() * 0.12
      );
      mesh.setColorAt(placed - 1, color);
    }
    mesh.count = placed;
    mesh.receiveShadow = true;
    mesh.castShadow = false;
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.computeBoundingSphere();
    this.root.add(mesh);
    this.rimGrassMesh = mesh;
  }

  plantFloatingGrass(spots = []) {
    // The little drifting rocks get the same meadow fringe as the main
    // island, sized to their moss caps. Each rock owns one instanced mesh so
    // it can bob and turn as a single object.
    const geo = makeGrassClumpGeometry();
    const random = mulberry32(ISLAND.seed + 5521);
    for (const spot of spots) {
      const count = this.lowPower ? 9 : 16;
      const mesh = new THREE.InstancedMesh(geo, this.grassMaterial, count);
      const dummy = new THREE.Object3D();
      const color = new THREE.Color();
      for (let i = 0; i < count; i++) {
        const a = random() * TAU_CONST;
        const r = Math.sqrt(random()) * spot.radius * 0.9;
        const dome = Math.sqrt(Math.max(0, 1 - (r / spot.radius) ** 2));
        const s = spot.size * (0.23 + random() * 0.16);
        // Drop each blade slightly below the moss dome so its root is buried,
        // never floating above the cap.
        dummy.position.set(
          Math.cos(a) * r,
          spot.baseY + spot.domeHeight * dome - Math.max(0.012, s * 0.12),
          Math.sin(a) * r
        );
        dummy.rotation.set(0, random() * TAU_CONST, 0);
        dummy.scale.set(s, s * (0.8 + random() * 0.35), s);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
        color.setHSL(
          0.235 + random() * 0.055,
          0.36 + random() * 0.2,
          0.28 + random() * 0.12
        );
        mesh.setColorAt(i, color);
      }
      mesh.receiveShadow = true;
      mesh.castShadow = false;
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      mesh.computeBoundingSphere();
      spot.parent.add(mesh);
    }
  }

  buildAddedGrass() {
    const geo = makeGrassClumpGeometry();
    const capacity = this.caps.grass;
    const mesh = new THREE.InstancedMesh(geo, this.grassMaterial, capacity);
    mesh.count = 0;
    mesh.receiveShadow = true;
    mesh.castShadow = false;
    mesh.frustumCulled = false;
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.root.add(mesh);
    this.addedGrassMesh = mesh;
  }

  addGrassAt(x, z) {
    const mesh = this.addedGrassMesh;
    if (!mesh) return false;
    const n = this.grassClumps.length;
    if (n >= this.caps.grass) return false;

    const normal = this.terrain.getNormalAt(x, z);
    const normalVec = new THREE.Vector3(normal.x, normal.y, normal.z).normalize();
    const normalQuat = new THREE.Quaternion().setFromUnitVectors(UP, normalVec);
    const yawQuat = new THREE.Quaternion().setFromAxisAngle(UP, this.random() * TAU_CONST);
    const dummy = new THREE.Object3D();
    dummy.quaternion.copy(normalQuat).multiply(yawQuat);
    dummy.position.set(x, terrainHeight(x, z) - 0.015, z);
    const lush = 1.05 + this.random() * 0.75;
    dummy.scale.set(lush, lush * (0.8 + this.random() * 0.5), lush);
    dummy.updateMatrix();

    mesh.setMatrixAt(n, dummy.matrix);
    const color = new THREE.Color();
    const dry = Math.sin(x * 0.52 + z * 0.31) * 0.5 + 0.5;
    color.setHSL(0.235 + this.random() * 0.055, 0.4 + this.random() * 0.2, 0.35 + this.random() * 0.16 + dry * 0.04);
    mesh.setColorAt(n, color);
    mesh.count = n + 1;
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.computeBoundingSphere();

    this.grassClumps.push({ x, z });
    this.plantCounts.grass = this.grassClumps.length;
    return true;
  }

  removeGrassIndex(index) {
    const mesh = this.addedGrassMesh;
    if (!mesh || index < 0 || index >= this.grassClumps.length) return false;
    const last = this.grassClumps.length - 1;
    const matrix = new THREE.Matrix4();
    const color = new THREE.Color();
    if (index !== last) {
      mesh.getMatrixAt(last, matrix);
      mesh.setMatrixAt(index, matrix);
      if (mesh.instanceColor) {
        mesh.getColorAt(last, color);
        mesh.setColorAt(index, color);
      }
      this.grassClumps[index] = this.grassClumps[last];
    }
    this.grassClumps.pop();
    mesh.count = this.grassClumps.length;
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.computeBoundingSphere();
    this.plantCounts.grass = this.grassClumps.length;
    return true;
  }

  clearAddedGrass() {
    if (this.addedGrassMesh) {
      this.addedGrassMesh.count = 0;
      this.addedGrassMesh.computeBoundingSphere();
    }
    this.grassClumps.length = 0;
    this.plantCounts.grass = 0;
  }

  isClearForHouse(x, z) {
    for (const t of this.treeColliders) {
      if (Math.hypot(x - t.x, z - t.z) < t.radius + 0.95) return false;
    }
    return true;
  }

  findRemovable(x, z, radius = 0.55) {
    let best = null;
    let bestDist = Infinity;

    for (const agent of this.treeAgents) {
      const reach = radius + (agent.baseScale || 1) * 0.16;
      const d = Math.hypot(x - agent.x, z - agent.z);
      if (d < reach && d < bestDist) {
        bestDist = d;
        best = { kind: 'tree', agent, x: agent.x, z: agent.z };
      }
    }

    for (let i = 0; i < this.grassClumps.length; i++) {
      const c = this.grassClumps[i];
      const d = Math.hypot(x - c.x, z - c.z);
      if (d < radius * 0.8 && d < bestDist) {
        bestDist = d;
        best = { kind: 'grass', index: i, clump: c, x: c.x, z: c.z };
      }
    }

    for (const item of this.planted) {
      if (item.kind !== 'flower') continue;
      const d = Math.hypot(x - item.x, z - item.z);
      if (d < radius * 0.8 && d < bestDist) {
        bestDist = d;
        best = { kind: 'flower', item, x: item.x, z: item.z };
      }
    }
    return best;
  }

  removeTarget(target) {
    if (!target) return null;
    if (target.kind === 'tree') {
      const agent = target.agent;
      const ai = this.treeAgents.indexOf(agent);
      if (ai < 0) return null;
      this.treeAgents.splice(ai, 1);
      this.root.remove(agent.group);
      if (!agent.planted) this.removedTrees.push(agent);
      const ci = this.treeColliders.findIndex((c) => c.agent === agent);
      if (ci >= 0) this.treeColliders.splice(ci, 1);
      const pi = this.planted.findIndex((p) => p.kind === 'tree' && p.group === agent.group);
      if (pi >= 0) this.planted.splice(pi, 1);
      if (agent.planted) this.plantCounts.tree = Math.max(0, this.plantCounts.tree - 1);
      return { kind: 'tree', x: target.x, z: target.z };
    }
    if (target.kind === 'grass') {
      const removed = this.removeGrassIndex(target.index);
      return removed ? { kind: 'grass', x: target.x, z: target.z } : null;
    }
    if (target.kind === 'flower') {
      const ai = this.planted.indexOf(target.item);
      if (ai < 0) return null;
      this.planted.splice(ai, 1);
      this.root.remove(target.item.group);
      target.item.group.traverse((obj) => {
        if (obj.isMesh && obj.geometry) obj.geometry.dispose();
      });
      this.plantCounts.flower = Math.max(0, this.plantCounts.flower - 1);
      return { kind: 'flower', x: target.x, z: target.z };
    }
    return null;
  }

  makeFlowerClump(seed) {
    const random = mulberry32(seed);
    const parts = [];
    for (let f = 0; f < 3; f++) {
      const a = random() * TAU;
      const r = 0.05 + random() * 0.1;
      const baseX = Math.cos(a) * r;
      const baseZ = Math.sin(a) * r;
      const h = 0.16 + random() * 0.18;
      const stem = new THREE.CylinderGeometry(0.006, 0.011, h, 4);
      stem.translate(baseX, h / 2, baseZ);
      colorGeometry(stem, '#6c9148');
      parts.push(stem);
      const palette = FLOWER_PALETTES[Math.floor(random() * FLOWER_PALETTES.length)];
      const petalColor = new THREE.Color(palette[Math.floor(random() * palette.length)]);
      const petals = 5;
      for (let p = 0; p < petals; p++) {
        const pa = (p / petals) * TAU;
        const petal = new THREE.SphereGeometry(0.028 + random() * 0.012, 5, 4);
        petal.scale(1, 0.35, 0.65);
        petal.rotateY(pa);
        petal.translate(baseX + Math.cos(pa) * 0.04, h + 0.01, baseZ + Math.sin(pa) * 0.04);
        colorGeometry(petal, petalColor);
        parts.push(petal);
      }
      const center = new THREE.SphereGeometry(0.018, 5, 4);
      center.translate(baseX, h + 0.012, baseZ);
      colorGeometry(center, '#efc74e');
      parts.push(center);
    }
    return mergeGeometries(parts, false);
  }

  buildWildflowers() {
    const random = mulberry32(ISLAND.seed + 611);
    const variants = [
      this.makeFlowerClump(101),
      this.makeFlowerClump(211),
      this.makeFlowerClump(307),
      this.makeFlowerClump(419),
    ];
    const perVariant = Math.floor((this.lowPower ? 150 : 280) / variants.length);
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    this.flowerMeshes = [];
    for (let vi = 0; vi < variants.length; vi++) {
      const mesh = new THREE.InstancedMesh(variants[vi], this.flowerMaterial, perVariant);
      let placed = 0;
      let attempts = 0;
      while (placed < perVariant && attempts < perVariant * 8) {
        attempts++;
        const a = random() * TAU_CONST;
        const r = Math.sqrt(random()) * (ISLAND.radius - 0.5);
        const x = Math.cos(a) * r;
        const z = Math.sin(a) * r;
        if (pondDistance(x, z) < POND.radius + 0.15) continue;
        if (closestStreamPoint(x, z).dist < STREAM.shore + 0.32) continue;
        // Keep the brink clear: no tall stems leaning over the spillway.
        if (Math.hypot(x - WATERFALL_TOP.x, z - WATERFALL_TOP.z) < 1.8) continue;
        const slope = this.terrain.getNormalAt(x, z).y;
        if (slope < 0.7) continue;
        if (random() > 0.55 && Math.hypot(x - -2.3, z - 1.7) > 4.2 && Math.hypot(x - -4.2, z - 3.6) > 3.2) continue;
        dummy.position.set(x, terrainHeight(x, z) - 0.01, z);
        dummy.rotation.y = random() * TAU;
        dummy.scale.setScalar(0.8 + random() * 0.8);
        dummy.updateMatrix();
        mesh.setMatrixAt(placed, dummy.matrix);
        color.setHSL(0.16 + random() * 0.1, 0.2 + random() * 0.2, 0.85 + random() * 0.1);
        mesh.setColorAt(placed, color);
        placed++;
      }
      mesh.count = placed;
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      mesh.receiveShadow = true;
      mesh.castShadow = false;
      mesh.computeBoundingSphere();
      this.root.add(mesh);
      this.flowerMeshes.push(mesh);
    }
  }

  buildGhosts() {
    this.ghosts = {};
    // Tree ghost uses a clean silhouette of the first broadleaf.
    const treeData = this.variants.broadleaf[0];
    const ghostLeafMat = new THREE.MeshBasicMaterial({
      map: this.leafTexture,
      color: '#9ce59a',
      transparent: true,
      opacity: 0.38,
      alphaTest: 0.22,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const ghostBarkMat = new THREE.MeshBasicMaterial({
      color: '#eef5c8',
      transparent: true,
      opacity: 0.26,
      depthWrite: false,
    });
    const treeGroup = new THREE.Group();
    treeGroup.add(new THREE.Mesh(treeData.leaves, ghostLeafMat));
    treeGroup.add(new THREE.Mesh(treeData.trunk, ghostBarkMat));
    const treeRing = this.makeGhostRing();
    treeGroup.add(treeRing);
    treeGroup.visible = false;
    this.root.add(treeGroup);
    this.ghosts.tree = { group: treeGroup, ring: treeRing, leafMat: ghostLeafMat, barkMat: ghostBarkMat };

    const flowerGeo = this.makeFlowerClump(777);
    const flowerGroup = new THREE.Group();
    const flowerMat = new THREE.MeshBasicMaterial({
      color: '#ffe9a5',
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    flowerGroup.add(new THREE.Mesh(flowerGeo, flowerMat));
    const flowerRing = this.makeGhostRing(0.22, 0.28);
    flowerGroup.add(flowerRing);
    flowerGroup.scale.setScalar(2.1);
    flowerGroup.visible = false;
    this.root.add(flowerGroup);
    this.ghosts.flower = { group: flowerGroup, ring: flowerRing, leafMat: flowerMat, barkMat: flowerMat };

    const grassGeo = makeGrassClumpGeometry();
    const grassGhostMat = new THREE.MeshBasicMaterial({
      map: this.grassTexture,
      color: '#a9e69a',
      transparent: true,
      opacity: 0.5,
      alphaTest: 0.2,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const grassGroup = new THREE.Group();
    grassGroup.add(new THREE.Mesh(grassGeo, grassGhostMat));
    const grassRing = this.makeGhostRing(0.24, 0.33);
    grassGroup.add(grassRing);
    grassGroup.scale.setScalar(1.7);
    grassGroup.visible = false;
    this.root.add(grassGroup);
    this.ghosts.grass = { group: grassGroup, ring: grassRing, leafMat: grassGhostMat, barkMat: grassGhostMat };
  }

  makeGhostRing(inner = 0.38, outer = 0.48) {
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(inner, outer, 40),
      new THREE.MeshBasicMaterial({
        color: '#a8e6a0',
        transparent: true,
        opacity: 0.85,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.03;
    return ring;
  }

  showGhost(kind, x, z, valid) {
    const ghost = this.ghosts[kind];
    if (!ghost) return;
    this.hideGhosts();
    ghost.group.visible = true;
    ghost.group.position.set(x, terrainHeight(x, z) + 0.01, z);
    ghost.group.rotation.y = this.time * 0.5;
    const color = valid ? '#9ce59a' : '#e79a8a';
    ghost.ring.material.color.set(color);
    ghost.leafMat.color.set(color);
    ghost.leafMat.opacity = valid ? 0.38 : 0.24;
    this.ghostValid = valid;
  }

  hideGhosts() {
    Object.values(this.ghosts).forEach((g) => {
      g.group.visible = false;
    });
  }

  canPlant(kind, x, z) {
    if (!this.terrain.isPlantable(x, z, kind)) return false;
    if (kind === 'tree') {
      if (!this.isFarFromTrees(x, z, 0.8)) return false;
    } else if (kind === 'grass') {
      for (const c of this.grassClumps) {
        if (Math.hypot(x - c.x, z - c.z) < 0.2) return false;
      }
      for (const p of this.planted) {
        if (Math.hypot(x - p.x, z - p.z) < 0.2) return false;
      }
      for (const t of this.treeColliders) {
        if (Math.hypot(x - t.x, z - t.z) < t.radius + 0.08) return false;
      }
    } else {
      for (const t of this.treeColliders) {
        if (Math.hypot(x - t.x, z - t.z) < t.radius + 0.28) return false;
      }
      for (const p of this.planted) {
        if (Math.hypot(x - p.x, z - p.z) < 0.3) return false;
      }
    }
    return true;
  }

  plant(kind, x, z) {
    if (kind === 'grass') {
      if (this.plantCounts.grass >= this.caps.grass) {
        return { ok: false, reason: 'cap' };
      }
      if (!this.canPlant('grass', x, z)) {
        return { ok: false, reason: 'invalid' };
      }
      if (!this.addGrassAt(x, z)) {
        return { ok: false, reason: 'cap' };
      }
      return { ok: true, grass: true, item: { kind: 'grass', x, z } };
    }
    if (this.plantCounts[kind] >= this.caps[kind]) {
      return { ok: false, reason: 'cap' };
    }
    if (!this.canPlant(kind, x, z)) {
      return { ok: false, reason: 'invalid' };
    }
    const group = new THREE.Group();
    const y = terrainHeight(x, z) - 0.02;
    group.position.set(x, y, z);
    group.rotation.y = this.random() * TAU;
    let targetScale;

    if (kind === 'tree') {
      const types = ['broadleaf', 'broadleaf', 'pine', 'blossom'];
      const type = types[Math.floor(this.random() * types.length)];
      const data = this.variants[type][Math.floor(this.random() * this.variants[type].length)];
      const trunk = new THREE.Mesh(data.trunk, this.barkMaterial);
      const leaves = new THREE.Mesh(data.leaves, data.leafMaterial);
      trunk.castShadow = true;
      leaves.castShadow = true;
      leaves.receiveShadow = true;
      leaves.customDepthMaterial = data.depthMaterial;
      group.add(trunk);
      if (data.core) {
        const core = new THREE.Mesh(data.core, this.coreMaterial);
        core.castShadow = true;
        group.add(core);
      }
      group.add(leaves);
      targetScale = 0.85 + this.random() * 0.4;
      this.treeColliders.push({ x, z, radius: 0.3, planted: true });
      this.treeAgents.push({
        group,
        phase: this.random() * TAU,
        strength: 0.8,
        baseScale: targetScale,
        planted: true,
        x,
        z,
        type,
        variant: 0,
      });
      this.plantCounts.tree++;
    } else {
      const variants = [101, 211, 307, 419];
      const geo = this.makeFlowerClump(variants[Math.floor(this.random() * variants.length)]);
      const mesh = new THREE.Mesh(geo, this.flowerMaterial);
      mesh.castShadow = true;
      group.add(mesh);
      targetScale = 1.25 + this.random() * 0.9;
      this.plantCounts.flower++;
      this.flowerGeoDisposables = this.flowerGeoDisposables || [];
      this.flowerGeoDisposables.push(geo);
    }
    group.scale.setScalar(0.01);
    this.root.add(group);
    const item = {
      kind,
      group,
      x,
      z,
      targetScale,
      t: 0,
      duration: kind === 'tree' ? 1.35 : 0.9,
      delay: 0,
    };
    this.planted.push(item);
    return { ok: true, item };
  }

  clearPlanted() {
    for (const item of this.planted) {
      this.root.remove(item.group);
      if (item.kind === 'flower') {
        item.group.traverse((obj) => {
          if (obj.isMesh && obj.geometry) obj.geometry.dispose();
        });
      }
    }
    this.planted.length = 0;
    this.plantCounts.tree = 0;
    this.plantCounts.flower = 0;
    this.treeAgents = this.treeAgents.filter((agent) => !agent.planted);
    this.treeColliders = this.treeColliders.filter((collider) => !collider.planted);
    this.restoreRemovedTrees();
    this.clearAddedGrass();
    this.hideGhosts();
  }

  restoreRemovedTrees() {
    if (!this.removedTrees.length) return;
    for (const agent of this.removedTrees) {
      if (agent.group.parent !== this.root) this.root.add(agent.group);
      if (!this.treeAgents.includes(agent)) this.treeAgents.push(agent);
      if (!this.treeColliders.some((c) => c.agent === agent)) {
        this.treeColliders.push({
          x: agent.x,
          z: agent.z,
          radius: 0.34 * (agent.baseScale || 1),
          planted: false,
          agent,
        });
      }
    }
    this.removedTrees.length = 0;
  }

  update(dt, time, { wind = 1, snow = 0 } = {}) {
    this.time = time;
    this.timeUniform.value = time;
    this.flowerTimeUniform.value = time;
    this.leafSnow.value = snow;
    this.needleSnow.value = snow;
    this.grassSnow.value = snow;

    // Wildflowers are buried once the meadow is properly white.
    const flowerBurial = Math.min(1, Math.max(0, (snow - 0.28) / 0.34));
    this.flowerMaterial.opacity = 1 - flowerBurial;
    this.flowerMaterial.depthWrite = flowerBurial < 0.55;

    const swayAmount = 0.008 + wind * 0.008;
    for (const agent of this.treeAgents) {
      const wobble = Math.sin(time * 0.9 + agent.phase) * swayAmount * agent.strength;
      agent.group.rotation.z = wobble;
      agent.group.rotation.x = Math.cos(time * 0.7 + agent.phase) * wobble * 0.55;
    }
    if (this.swing) {
      this.swing.rotation.x = Math.sin(time * 1.35) * 0.055 * (0.35 + wind * 0.4);
      this.swing.rotation.z = Math.cos(time * 0.9) * 0.025;
    }
    if (this.ghostValid !== undefined) {
      for (const ghost of Object.values(this.ghosts)) {
        if (ghost.group.visible) {
          const pulse = 1 + Math.sin(time * 3.2) * 0.06;
          ghost.ring.scale.setScalar(pulse);
          ghost.ring.rotation.z = time * 0.6;
        }
      }
    }

    for (const item of this.planted) {
      if (item.t >= 1) continue;
      item.t = Math.min(1, item.t + dt / item.duration);
      const eased = easeOutElastic(item.t);
      const s = Math.max(0.01, item.targetScale * eased);
      item.group.scale.setScalar(s);
      item.group.position.y = terrainHeight(item.x, item.z) - 0.02 + (1 - easeOutCubic(Math.min(1, item.t * 2))) * 0.08;
      if (item.t >= 1) {
        item.group.scale.setScalar(item.targetScale);
      }
    }
  }

  removePlantedAt(kind, x, z) {
    // Used by reset flows if needed in the future.
    const item = this.planted.find((p) => p.kind === kind && Math.abs(p.x - x) < 0.01);
    if (!item) return false;
    this.root.remove(item.group);
    this.planted.splice(this.planted.indexOf(item), 1);
    this.plantCounts[kind]--;
    return true;
  }

  dispose() {
    this.root.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) {
        if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
        else obj.material.dispose();
      }
    });
  }
}
