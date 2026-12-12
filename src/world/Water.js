import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { POND, STREAM, STREAM_POINTS, WATERFALL_TOP, WATERFALL_DIR, CREST_OUT, CREST_DROP, CREST_ANGLE, TAU_CONST, streamHeight } from './Layout.js';
import { terrainHeight } from './heightfield.js';
import { createWaterMaterial, createWaterfallMaterial, addSnowShader } from '../utils/shaders.js';
import { glowTexture, softDotTexture } from '../utils/textures.js';
import { stoneTexture, koiTexture, paintedGroundTexture } from '../utils/brushTextures.js';
import { mulberry32, damp, clamp, smoothstep, createNoise2D, fbm, TAU } from '../utils/math.js';

function createPondGeometry(radius, rings = 22, segments = 88) {
  const positions = [];
  const uvs = [];
  const indices = [];
  positions.push(0, 0, 0);
  uvs.push(0.5, 0.5);
  for (let ri = 1; ri <= rings; ri++) {
    const rr = (ri / rings) * radius;
    for (let s = 0; s < segments; s++) {
      const a = (s / segments) * TAU_CONST;
      positions.push(Math.cos(a) * rr, Math.sin(a) * rr, 0);
      uvs.push(Math.cos(a) * rr / (radius * 2) + 0.5, Math.sin(a) * rr / (radius * 2) + 0.5);
    }
  }
  const start = (ri) => 1 + (ri - 1) * segments;
  for (let s = 0; s < segments; s++) {
    const n = (s + 1) % segments;
    indices.push(0, start(1) + s, start(1) + n);
  }
  for (let ri = 1; ri < rings; ri++) {
    const inner = start(ri);
    const outer = start(ri + 1);
    for (let s = 0; s < segments; s++) {
      const n = (s + 1) % segments;
      indices.push(inner + s, outer + s, inner + n);
      indices.push(inner + n, outer + s, outer + n);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function createStreamMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uWater: { value: new THREE.Color('#5fb8b1') },
      uDeep: { value: new THREE.Color('#2b7d8b') },
      uSky: { value: new THREE.Color('#cfe3e8') },
      uSun: { value: new THREE.Color('#fff1c6') },
      uRain: { value: 0 },
      uFreeze: { value: 0 },
      uOpacity: { value: 0.9 },
      uNight: { value: 0 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vWorld;
      void main() {
        vUv = uv;
        vec4 world = modelMatrix * vec4(position, 1.0);
        vWorld = world.xyz;
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uWater;
      uniform vec3 uDeep;
      uniform vec3 uSky;
      uniform vec3 uSun;
      uniform float uRain;
      uniform float uFreeze;
      uniform float uOpacity;
      uniform float uNight;
      varying vec2 vUv;
      varying vec3 vWorld;

      float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
                   mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
      }

      void main() {
        // Long, dragged streaks of current rather than even ribs: the noise is
        // stretched along the flow so the surface reads as brushwork.
        float flow = vUv.y * 9.5 - uTime * 1.9;
        float n = noise(vec2(vUv.x * 4.5, flow));
        float n2 = noise(vec2(vUv.x * 13.0, flow * 2.1 + 3.0));
        float thread = noise(vec2(vUv.x * 26.0, vUv.y * 2.4 - uTime * 0.4));
        float stripe = smoothstep(0.58, 0.9, n * 0.72 + n2 * 0.34);
        float streak = smoothstep(0.66, 0.94, thread) * 0.2;
        float edgeFoam = smoothstep(0.2, 0.02, min(vUv.x, 1.0 - vUv.x));
        float sparkle = smoothstep(0.9, 1.0, sin(vUv.y * 36.0 - uTime * 3.2 + n * 6.28)) * 0.16;
        float lip = smoothstep(0.925, 1.0, vUv.y);
        float spill = smoothstep(0.97, 1.14, vUv.y);
        // The first third of the stream lies inside the pond. Fade it in over
        // that whole run and match the pond's colour at the mouth, so the flow
        // is fed by the lake instead of appearing as a ribbon laid on top of it.
        float mouth = smoothstep(0.0, 0.5, vUv.y);
        float centre = 1.0 - abs(vUv.x - 0.5) * 1.7;
        vec3 hi = mix(vec3(0.84, 0.97, 0.96), vec3(0.45, 0.61, 0.65), uNight);
        vec3 foamCol = mix(vec3(0.9, 0.99, 0.98), vec3(0.5, 0.66, 0.7), uNight);
        vec3 base = mix(uDeep, uWater, 0.5 + n * 0.5);
        base = mix(base, uSky, 0.16 + 0.06 * n);
        vec3 col = base * (0.9 + centre * 0.12);
        col = mix(col, hi, stripe * 0.22 + edgeFoam * 0.18 + sparkle * 0.85 + streak * 0.55);
        col = mix(col, foamCol, lip * (0.12 + stripe * 0.14) + spill * 0.28 + edgeFoam * 0.05);
        col += uSun * stripe * 0.04 * (1.0 - uNight * 0.8);

        // Ice closes the channel: the current stops, the brushwork flattens
        // into a pale lid with a few frost cracks.
        float ice = smoothstep(0.08, 0.82, uFreeze);
        float iceMottle = noise(vWorld.xz * 4.0) * 0.6 + noise(vWorld.xz * 13.0) * 0.4;
        float crack = smoothstep(0.8, 0.92, noise(vWorld.xz * 2.4 + 6.0));
        vec3 iceCol = mix(vec3(0.68, 0.79, 0.85), vec3(0.92, 0.96, 0.98), iceMottle);
        iceCol *= 1.0 - uNight * 0.42;
        col = mix(col, iceCol, ice * 0.95);
        col += vec3(0.1, 0.12, 0.13) * crack * ice;
        stripe *= 1.0 - ice;
        edgeFoam *= 1.0 - ice;
        lip *= 1.0 - ice;
        spill *= 1.0 - ice;

        float alpha = (0.8 + stripe * 0.12 + edgeFoam * 0.12 + lip * 0.18 + spill * 0.1) * uOpacity;
        alpha *= mouth;
        alpha = mix(alpha, 0.98, ice);
        // Feather the banks so the water sinks into the soil rather than
        // ending on a cut-out edge.
        float edgeSoft = smoothstep(0.0, 0.075, min(vUv.x, 1.0 - vUv.x));
        alpha *= mix(0.45, 1.0, edgeSoft);
        gl_FragColor = vec4(col, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
}

export class Water {
  constructor({ lowPower = false } = {}) {
    this.group = new THREE.Group();
    this.group.name = 'water';
    this.random = mulberry32(771);
    this.lowPower = lowPower;
    this.mats = [];
    this.foamMats = [];
    this.foamNight = new THREE.Color('#a3bec4');
    this.buildPond();
    this.buildPondBed();
    this.buildStream();
    this.buildOutlet();
    this.buildStreamStones();
    this.buildWaterfall();
    this.buildShoreDetails();
    this.buildPondBorder();
    this.buildKoi();
    this.buildMist();
  }

  buildPond() {
    const material = createWaterMaterial();
    this.pondMaterial = material;
    this.mats.push(material);
    const geo = createPondGeometry(POND.radius, this.lowPower ? 16 : 24, this.lowPower ? 64 : 88);
    const pond = new THREE.Mesh(geo, material);
    pond.rotation.x = -Math.PI / 2;
    pond.position.set(POND.x, POND.waterY, POND.z);
    pond.name = 'pond';
    pond.renderOrder = 2;
    this.group.add(pond);
    this.pond = pond;
  }

  buildStream() {
    const positions = [];
    const uvs = [];
    const indices = [];
    const across = this.lowPower ? 3 : 5;
    const lipRows = this.lowPower ? 5 : 8;
    const last = STREAM_POINTS[STREAM_POINTS.length - 1];
    const before = STREAM_POINTS[STREAM_POINTS.length - 2];
    const lastDx = last.x - before.x;
    const lastDz = last.z - before.z;
    const lastLen = Math.hypot(lastDx, lastDz) || 1;
    const dirX = lastDx / lastLen;
    const dirZ = lastDz / lastLen;
    const lipNx = -dirZ;
    const lipNz = dirX;

    const pushRow = (x, z, y, width, v) => {
      for (let a = 0; a < across; a++) {
        const offset = (a / (across - 1) - 0.5) * width;
        const arch = a === 1 || a === across - 2 ? 0.006 : 0;
        positions.push(x + lipNx * offset, y + arch, z + lipNz * offset);
        uvs.push(a / (across - 1), v);
      }
    };

    for (let i = 0; i < STREAM_POINTS.length; i++) {
      const p = STREAM_POINTS[i];
      const prev = STREAM_POINTS[Math.max(0, i - 1)];
      const next = STREAM_POINTS[Math.min(STREAM_POINTS.length - 1, i + 1)];
      const dx = next.x - prev.x;
      const dz = next.z - prev.z;
      const len = Math.hypot(dx, dz) || 1;
      const nx = -dz / len;
      const nz = dx / len;
      const mouthFlare = 0.28 * smoothstep(0.16, 0.3, p.t) * (1 - smoothstep(0.45, 0.62, p.t));
      const width = STREAM.width * (0.95 + 0.05 * Math.sin(p.t * Math.PI * 2.0) + mouthFlare + 0.035 * Math.sin(p.t * 29.0 + 1.2));
      for (let a = 0; a < across; a++) {
        const offset = (a / (across - 1) - 0.5) * width;
        const x = p.x + nx * offset;
        const z = p.z + nz * offset;
        const arch = a === 1 ? 0.012 : 0;
        positions.push(x, streamHeight(p.t) + 0.012 + arch, z);
        uvs.push(a / (across - 1), p.t);
      }
    }

    // Round the last hand-span of the stream over the sill. The surface follows
    // a circular spillway: it starts flat, tips over the lip, and leaves the
    // rock at exactly the angle the falling sheet begins with. No shelf, no
    // crease, and no widening apron.
    const endWidth = STREAM.width * (0.95 + 0.035 * Math.sin(29.0 + 1.2));
    // The lip necks in a touch as it turns over. The fall is tucked just
    // inside that width so it grows out of the crest, not from a wider shelf.
    const fallTopWidth = endWidth * 0.985;
    const spillRadius = CREST_OUT / Math.sin(CREST_ANGLE);
    for (let s = 1; s <= lipRows; s++) {
      const t = s / lipRows;
      const a = t * CREST_ANGLE;
      const drift = spillRadius * Math.sin(a);
      const drop = spillRadius * (1 - Math.cos(a));
      const width = endWidth + (fallTopWidth - endWidth) * smoothstep(0, 1, t);
      pushRow(
        last.x + dirX * drift,
        last.z + dirZ * drift,
        streamHeight(1) + 0.012 - drop,
        width,
        1 + t * 0.16
      );
    }

    const totalRows = STREAM_POINTS.length + lipRows;
    for (let i = 0; i < totalRows - 1; i++) {
      for (let a = 0; a < across - 1; a++) {
        const i0 = i * across + a;
        const i1 = i * across + a + 1;
        const i2 = (i + 1) * across + a;
        const i3 = (i + 1) * across + a + 1;
        indices.push(i0, i2, i1);
        indices.push(i1, i2, i3);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    const material = createStreamMaterial();
    this.streamMaterial = material;
    this.mats.push(material);
    const stream = new THREE.Mesh(geo, material);
    stream.renderOrder = 3;
    this.stream = stream;
    this.group.add(stream);
  }

  sampleStream(t) {
    const clamped = clamp(t, 0, 1);
    const raw = clamped * (STREAM_POINTS.length - 1);
    const i = Math.min(Math.floor(raw), STREAM_POINTS.length - 2);
    const f = raw - i;
    const a = STREAM_POINTS[i];
    const b = STREAM_POINTS[i + 1];
    const x = a.x + (b.x - a.x) * f;
    const z = a.z + (b.z - a.z) * f;
    const dx = b.x - a.x;
    const dz = b.z - a.z;
    const len = Math.hypot(dx, dz) || 1;
    return { x, z, nx: -dz / len, nz: dx / len, y: streamHeight(clamped) };
  }

  buildOutlet() {
    // The pond pours into the stream through a small, foamy notch. A crescent
    // of white water plus drifting flecks ties the two surfaces together.
    const dx = STREAM_POINTS[2].x - POND.x;
    const dz = STREAM_POINTS[2].z - POND.z;
    const angle = Math.atan2(dz, dx);
    const foamMat = new THREE.MeshBasicMaterial({
      color: '#eafaf5',
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const arc = new THREE.Mesh(
      new THREE.RingGeometry(POND.radius - 0.18, POND.radius + 0.2, 34, 1, -angle - 0.62, 1.24),
      foamMat
    );
    arc.rotation.x = -Math.PI / 2;
    arc.position.set(POND.x, POND.waterY + 0.04, POND.z);
    arc.renderOrder = 3;
    this.foamMats.push({ mat: foamMat, base: foamMat.color.clone(), baseOpacity: foamMat.opacity });
    this.group.add(arc);
    this.outletArc = arc;

    // Soft dabs of foam hugging the mouth.
    for (let i = 0; i < 7; i++) {
      const a = angle + (i / 6 - 0.5) * 0.85;
      const r = POND.radius + 0.03 + this.random() * 0.18;
      const dabMat = new THREE.MeshBasicMaterial({
        color: '#f4fffb',
        transparent: true,
        opacity: 0.28 + this.random() * 0.22,
        depthWrite: false,
      });
      const dab = new THREE.Mesh(new THREE.CircleGeometry(0.06 + this.random() * 0.08, 8), dabMat);
      this.foamMats.push({ mat: dabMat, base: dabMat.color.clone(), baseOpacity: dabMat.opacity });
      dab.rotation.x = -Math.PI / 2;
      dab.position.set(POND.x + Math.cos(a) * r, POND.waterY + 0.038, POND.z + Math.sin(a) * r);
      dab.scale.y = 0.55;
      this.group.add(dab);
    }

    // A drifting tongue of current across the lake surface. It grows wider as
    // it nears the outlet and fades on every edge, so the pond visibly feeds
    // the stream instead of stopping at a painted seam.
    const tongueRows = 16;
    const tongueCols = 4;
    const tonguePos = [];
    const tongueUv = [];
    const tongueIdx = [];
    const dirX = Math.cos(angle);
    const dirZ = Math.sin(angle);
    const perpOutX = -dirZ;
    const perpOutZ = dirX;
    for (let i = 0; i < tongueRows; i++) {
      const t = i / (tongueRows - 1);
      const r = 0.55 + t * (POND.radius + 0.12 - 0.55);
      const w = 0.34 + t * 1.05;
      for (let c = 0; c < tongueCols; c++) {
        const f = c / (tongueCols - 1);
        const off = (f - 0.5) * w;
        tonguePos.push(
          POND.x + dirX * r + perpOutX * off,
          POND.waterY + 0.018 - t * 0.018,
          POND.z + dirZ * r + perpOutZ * off
        );
        tongueUv.push(f, t);
      }
    }
    for (let i = 0; i < tongueRows - 1; i++) {
      for (let c = 0; c < tongueCols - 1; c++) {
        const i0 = i * tongueCols + c;
        const i1 = i * tongueCols + c + 1;
        const i2 = (i + 1) * tongueCols + c;
        const i3 = (i + 1) * tongueCols + c + 1;
        tongueIdx.push(i0, i2, i1, i1, i2, i3);
      }
    }
    const tongueGeo = new THREE.BufferGeometry();
    tongueGeo.setAttribute('position', new THREE.Float32BufferAttribute(tonguePos, 3));
    tongueGeo.setAttribute('uv', new THREE.Float32BufferAttribute(tongueUv, 2));
    tongueGeo.setIndex(tongueIdx);
    const tongueMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uNight: { value: 0 },
        uColor: { value: new THREE.Color('#e8fbf6') },
      },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform float uNight;
        uniform vec3 uColor;
        varying vec2 vUv;
        float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
        float noise(vec2 p) {
          vec2 i = floor(p), f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(mix(hash(i), hash(i + vec2(1,0)), f.x),
                     mix(hash(i + vec2(0,1)), hash(i + vec2(1,1)), f.x), f.y);
        }
        void main() {
          float flow = vUv.y * 5.5 - uTime * 1.05;
          float streak = noise(vec2(vUv.x * 7.0, flow));
          float fine = noise(vec2(vUv.x * 23.0, flow * 2.0 + 3.0));
          float edgeX = smoothstep(0.0, 0.24, min(vUv.x, 1.0 - vUv.x));
          float edgeY = smoothstep(0.0, 0.16, vUv.y) * smoothstep(1.0, 0.72, vUv.y);
          float a = edgeX * edgeY * (0.05 + smoothstep(0.56, 0.94, streak) * 0.26 + smoothstep(0.72, 0.98, fine) * 0.12);
          vec3 col = mix(uColor, uColor * 0.62, uNight);
          gl_FragColor = vec4(col, a);
        }
      `,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const tongue = new THREE.Mesh(tongueGeo, tongueMat);
    tongue.renderOrder = 4;
    this.outletCurrent = tongue;
    this.outletCurrentMaterial = tongueMat;
    this.group.add(tongue);

    // Two wet stones frame the outlet.
    const stoneMat = new THREE.MeshStandardMaterial({
      map: stoneTexture('#7c7466'),
      bumpMap: stoneTexture('#7c7466'),
      bumpScale: 0.03,
      color: '#cfc7b4',
      roughness: 1,
      flatShading: true,
    });
    const perpX = -Math.sin(angle);
    const perpZ = Math.cos(angle);
    for (const side of [-1, 1]) {
      const r = POND.radius + 0.22;
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.19, 0), stoneMat);
      rock.position.set(
        POND.x + Math.cos(angle) * r + perpX * side * 0.62,
        POND.waterY + 0.02,
        POND.z + Math.sin(angle) * r + perpZ * side * 0.62
      );
      rock.scale.set(1.1, 0.68, 0.95);
      rock.rotation.set(this.random(), this.random() * TAU, this.random());
      rock.castShadow = true;
      rock.receiveShadow = true;
      this.group.add(rock);
    }

    // Flecks of white water carried out of the lake.
    const count = this.lowPower ? 22 : 42;
    const positions = new Float32Array(count * 3);
    this.outletFlecks = [];
    for (let i = 0; i < count; i++) {
      this.outletFlecks.push({
        t: 0.28 + this.random() * 0.2,
        side: (this.random() - 0.5) * 0.9,
        speed: 0.02 + this.random() * 0.035,
        phase: this.random() * TAU,
      });
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      size: 0.06,
      map: softDotTexture(),
      transparent: true,
      opacity: 0.6,
      color: '#f2fffb',
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.outletFoam = new THREE.Points(geo, mat);
    this.outletFoam.renderOrder = 5;
    this.group.add(this.outletFoam);
    this.updateOutletFlecks(0, 0);
  }

  buildStreamStones() {
    const tex = stoneTexture('#837c6d');
    const material = new THREE.MeshStandardMaterial({
      map: tex,
      bumpMap: tex,
      bumpScale: 0.02,
      color: '#c9c0aa',
      roughness: 1,
      flatShading: true,
    });
    const count = this.lowPower ? 12 : 22;
    const mesh = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1, 0), material, count);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < count; i++) {
      const t = 0.34 + (i / count) * 0.6 + (this.random() - 0.5) * 0.015;
      const p = this.sampleStream(t);
      const side = i % 2 === 0 ? 1 : -1;
      const off = STREAM.width * 0.5 + 0.06 + this.random() * 0.24;
      const s = 0.05 + this.random() * 0.085;
      const x = p.x + p.nx * side * off;
      const z = p.z + p.nz * side * off;
      // Seat every stone on the bank itself, with roughly a third of it buried,
      // instead of hanging it at the water line where the carved bed is lower.
      const ground = terrainHeight(x, z);
      dummy.position.set(x, ground + s * 0.24, z);
      dummy.rotation.set(this.random() * Math.PI, this.random() * TAU, this.random() * Math.PI);
      dummy.scale.set(s * (1.1 + this.random() * 0.4), s * (0.6 + this.random() * 0.35), s * (0.9 + this.random() * 0.3));
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    this.group.add(mesh);
  }

  updateOutletFlecks(time, dt) {
    if (!this.outletFoam) return;
    const arr = this.outletFoam.geometry.attributes.position.array;
    for (let i = 0; i < this.outletFlecks.length; i++) {
      const f = this.outletFlecks[i];
      f.t += dt * f.speed;
      if (f.t > 0.48) f.t -= 0.2;
      const p = this.sampleStream(f.t);
      const wobble = Math.sin(time * 2.1 + f.phase) * 0.045;
      arr[i * 3] = p.x + p.nx * (f.side + wobble);
      arr[i * 3 + 1] = p.y + 0.035 + Math.sin(time * 3 + f.phase) * 0.006;
      arr[i * 3 + 2] = p.z + p.nz * (f.side + wobble);
    }
    this.outletFoam.geometry.attributes.position.needsUpdate = true;
  }

  buildWaterfall() {
    // Real projectile motion: the stream leaves the lip horizontally, then
    // gravity pulls it down in a parabola. Because rows are spaced by time,
    // the sheet visibly stretches and accelerates as it falls.
    const GRAVITY = 9.8;
    const FALL_TIME = 1.3;
    const FLOW_SPEED = 0.95;
    const FALL_VY = FLOW_SPEED * Math.tan(CREST_ANGLE);
    this.crestSpillY = WATERFALL_TOP.y + 0.012 - CREST_DROP;
    this.fallBottomY = this.crestSpillY - FALL_VY * FALL_TIME - 0.5 * GRAVITY * FALL_TIME * FALL_TIME;
    this.fallDrift = CREST_OUT + FLOW_SPEED * FALL_TIME;
    const rows = this.lowPower ? 26 : 46;
    const across = this.lowPower ? 3 : 7;
    const perpX = -WATERFALL_DIR.z;
    const perpZ = WATERFALL_DIR.x;

    const sampleDrop = (u, widthScale = 1, outward = 0, timeScale = 1) => {
      const t = u * FALL_TIME * timeScale;
      // Tuck the first few rows up under the crest so the sheet emerges from
      // inside the spill instead of butting against a cut edge.
      const lead = Math.max(0, 1 - u / 0.11);
      const drift = CREST_OUT + FLOW_SPEED * t + outward - lead * 0.045;
      return {
        x: WATERFALL_TOP.x + WATERFALL_DIR.x * drift,
        z: WATERFALL_TOP.z + WATERFALL_DIR.z * drift,
        y: this.crestSpillY + lead * 0.035 - FALL_VY * t - 0.5 * GRAVITY * t * t,
        // Water fans out as it picks up speed down the fall, so the curtain
        // widens toward the bottom instead of tapering into a thin ribbon.
        width: STREAM.width * widthScale * (1.03 + 0.22 * u),
      };
    };

    const makeRibbon = ({ widthScale, outward, timeScale = 1, bowScale = 1 }) => {
      const positions = [];
      const uvs = [];
      const indices = [];
      for (let i = 0; i <= rows; i++) {
        const u = i / rows;
        const p = sampleDrop(u, widthScale, outward, timeScale);
        for (let a = 0; a < across; a++) {
          const f = a / (across - 1);
          const off = (f - 0.5) * p.width;
          const bow = Math.cos((f - 0.5) * Math.PI) * 0.085 * bowScale * (1 - u * 0.32) * smoothstep(0, 0.1, u);
          const edgeDrop = Math.pow((f - 0.5) * 2, 2) * 0.012 * (1 - u * 0.6) * smoothstep(0, 0.08, u);
          positions.push(
            p.x + perpX * off + WATERFALL_DIR.x * bow,
            p.y - edgeDrop,
            p.z + perpZ * off + WATERFALL_DIR.z * bow
          );
          uvs.push(f, u);
        }
      }
      for (let i = 0; i < rows; i++) {
        for (let a = 0; a < across - 1; a++) {
          const i0 = i * across + a;
          const i1 = i * across + a + 1;
          const i2 = (i + 1) * across + a;
          const i3 = (i + 1) * across + a + 1;
          indices.push(i0, i2, i1);
          indices.push(i1, i2, i3);
        }
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      return geo;
    };

    // Three offset layers give the fall a solid, milky body. The wide dark
    // cushion sits against the rock, the bright core carries the colour, and
    // a narrow highlight sheet runs over the front.
    const matBack = createWaterfallMaterial({
      color: new THREE.Color('#93d6d8'),
      deep: new THREE.Color('#357884'),
      top: new THREE.Color('#6dbcc1'),
    });
    matBack.uniforms.uOpacity.value = 0.5;
    matBack.uniforms.uSpeed.value = 0.74;
    this.waterfallBackMaterial = matBack;
    this.mats.push(matBack);
    const back = new THREE.Mesh(
      makeRibbon({ widthScale: 1.03, outward: -0.09, timeScale: 1.045, bowScale: 0.6 }),
      matBack
    );
    back.renderOrder = 3;
    this.group.add(back);

    const matCore = createWaterfallMaterial({
      color: new THREE.Color('#d4f4f2'),
      deep: new THREE.Color('#3f96a1'),
      top: new THREE.Color('#7ccbce'),
    });
    matCore.uniforms.uOpacity.value = 0.97;
    this.waterfallMaterial = matCore;
    this.mats.push(matCore);
    const core = new THREE.Mesh(makeRibbon({ widthScale: 0.95, outward: 0 }), matCore);
    core.renderOrder = 4;
    this.group.add(core);

    const matFront = createWaterfallMaterial({
      color: new THREE.Color('#f2ffff'),
      deep: new THREE.Color('#a8dcdf'),
      top: new THREE.Color('#dffcff'),
    });
    matFront.uniforms.uOpacity.value = 0.4;
    matFront.uniforms.uSpeed.value = 1.22;
    this.waterfallFrontMaterial = matFront;
    this.mats.push(matFront);
    const front = new THREE.Mesh(
      makeRibbon({ widthScale: 0.82, outward: 0.085, timeScale: 1.02, bowScale: 1.35 }),
      matFront
    );
    front.renderOrder = 5;
    this.group.add(front);
    this.waterfallMeshes = [back, core, front];

    // Narrow side walls bridge the layers at both edges, giving the sheet a
    // visible thickness when seen from the side instead of a flat card.
    const sideMat = createWaterfallMaterial({
      color: new THREE.Color('#9edcdd'),
      deep: new THREE.Color('#3d8591'),
      top: new THREE.Color('#68b4ba'),
    });
    sideMat.uniforms.uOpacity.value = 0.8;
    sideMat.uniforms.uSpeed.value = 0.86;
    this.waterfallSideMaterial = sideMat;
    this.mats.push(sideMat);

    const makeSideWall = (side) => {
      const positions = [];
      const uvs = [];
      const indices = [];
      for (let i = 0; i <= rows; i++) {
        const u = i / rows;
        const pb = sampleDrop(u, 1.03, -0.09, 1.045);
        const pf = sampleDrop(u, 0.82, 0.085, 1.02);
        const fb = (side < 0 ? 0 : 1) - 0.5;
        const ff = (side < 0 ? 0 : 1) - 0.5;
        positions.push(
          pb.x + perpX * fb * pb.width,
          pb.y,
          pb.z + perpZ * fb * pb.width,
          pf.x + perpX * ff * pf.width,
          pf.y,
          pf.z + perpZ * ff * pf.width
        );
        uvs.push(0, u, 1, u);
      }
      for (let i = 0; i < rows; i++) {
        const a = i * 2;
        indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      return geo;
    };
    for (const side of [-1, 1]) {
      const wall = new THREE.Mesh(makeSideWall(side), sideMat);
      wall.renderOrder = 4;
      this.group.add(wall);
      this.waterfallMeshes.push(wall);
    }

    // A rounded rock sill forms the actual lip. The stream's last hand-span
    // turns over this barrel, so the falling sheet grows out of solid stone
    // instead of hanging in the air.
    const stones = [];
    const darkStone = new THREE.Color('#575347');
    const midStone = new THREE.Color('#837b68');
    const lightStone = new THREE.Color('#b7ae97');
    const wetStone = new THREE.Color('#6d6d60');
    const mossStone = new THREE.Color('#71894c');
    const tmp = new THREE.Color();
    const perpVec = new THREE.Vector3(perpX, 0, perpZ);
    const alongX = new THREE.Vector3(1, 0, 0);

    const addStone = (source, seed) => {
      // CylinderGeometry is indexed while IcosahedronGeometry is not; flatten
      // everything before merging.
      let geo = source;
      if (geo.index) {
        const flat = geo.toNonIndexed();
        geo.dispose();
        geo = flat;
      }
      const pos = geo.attributes.position;
      const normal = geo.attributes.normal;
      for (let i = 0; i < pos.count; i++) {
        const v = new THREE.Vector3().fromBufferAttribute(pos, i);
        const n = new THREE.Vector3().fromBufferAttribute(normal, i);
        const bump =
          Math.sin(v.x * 4.1 + seed * 1.3) * Math.cos(v.z * 3.7 - seed) * 0.032 +
          Math.sin((v.x + v.y + v.z) * 6.3 + seed * 2.1) * 0.014;
        v.addScaledVector(n, bump);
        pos.setXYZ(i, v.x, v.y, v.z);
      }
      geo.computeVertexNormals();
      const colors = [];
      const p = geo.attributes.position;
      const nrm = geo.attributes.normal;
      for (let i = 0; i < p.count; i++) {
        const wx = p.getX(i);
        const wy = p.getY(i);
        const wz = p.getZ(i);
        const up = nrm.getY(i);
        const grain = Math.sin(wx * 8.3 + seed) * Math.cos(wz * 7.1 - seed * 0.7) * 0.5 + 0.5;
        tmp.copy(darkStone).lerp(lightStone, 0.28 + grain * 0.58);
        tmp.lerp(midStone, 0.25);
        const mossy = smoothstep(0.26, 0.74, up) * (0.35 + grain * 0.65);
        if (mossy > 0.18) tmp.lerp(mossStone, Math.min(0.72, mossy));
        if (wy < 0.5) tmp.lerp(wetStone, 0.5 * smoothstep(0.5, 0.32, wy));
        colors.push(tmp.r, tmp.g, tmp.b);
      }
      geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
      stones.push(geo);
    };

    // The barrel is the spillway itself: a long, slightly irregular cylinder
    // laid across the channel, its crown just under the water's turning arc.
    const spillRadius = CREST_OUT / Math.sin(CREST_ANGLE);
    const barrel = new THREE.CylinderGeometry(spillRadius * 0.97, spillRadius * 1.06, 1.55, 14, 3);
    barrel.rotateZ(Math.PI / 2);
    barrel.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(alongX, perpVec));
    barrel.translate(WATERFALL_TOP.x, WATERFALL_TOP.y + 0.012 - spillRadius, WATERFALL_TOP.z);
    addStone(barrel, 2.7);

    // Rough boulders shoulder the chute on both banks and nail it into the rim.
    const flanks = [
      { side: -1, across: 0.74, along: 0.03, sx: 0.34, sy: 0.3, sz: 0.34, seed: 4.2 },
      { side: 1, across: 0.72, along: -0.02, sx: 0.36, sy: 0.28, sz: 0.38, seed: 7.6 },
      { side: -1, across: 1.02, along: -0.14, sx: 0.25, sy: 0.22, sz: 0.28, seed: 11.3 },
      { side: 1, across: 1.0, along: 0.1, sx: 0.24, sy: 0.2, sz: 0.27, seed: 15.8 },
      { side: -1, across: 0.52, along: -0.3, sx: 0.2, sy: 0.17, sz: 0.22, seed: 19.4 },
      { side: 1, across: 0.58, along: -0.26, sx: 0.18, sy: 0.16, sz: 0.2, seed: 23.1 },
    ];
    for (const f of flanks) {
      const geo = new THREE.DodecahedronGeometry(1, 0);
      geo.scale(f.sx, f.sy, f.sz);
      geo.rotateY((f.seed * 1.7) % TAU);
      const x = WATERFALL_TOP.x + perpX * f.side * f.across + WATERFALL_DIR.x * f.along;
      const z = WATERFALL_TOP.z + perpZ * f.side * f.across + WATERFALL_DIR.z * f.along;
      const ground = Math.max(terrainHeight(x, z), 0.2);
      const y = ground + f.sy * 0.48;
      geo.translate(x, y, z);
      addStone(geo, f.seed);
    }

    const merged = mergeGeometries(stones, false);
    stones.forEach((geo) => geo.dispose());
    const sillTex = stoneTexture('#7d7564');
    const sillMat = new THREE.MeshStandardMaterial({
      map: sillTex,
      bumpMap: sillTex,
      bumpScale: 0.035,
      vertexColors: true,
      roughness: 0.95,
      metalness: 0,
      flatShading: true,
    });
    this.sillSnow = addSnowShader(sillMat, 0, { strength: 0.7, mode: 'dust' });
    const sill = new THREE.Mesh(merged, sillMat);
    sill.name = 'waterfall-sill';
    sill.castShadow = true;
    sill.receiveShadow = true;
    this.group.add(sill);
    this.waterfallSill = sill;

    // A little churn where the water rolls over the stone.
    const foamPositions = [];
    for (let i = 0; i < 34; i++) {
      const a = this.random() * CREST_ANGLE;
      const drift = spillRadius * Math.sin(a);
      const drop = spillRadius * (1 - Math.cos(a));
      const lat = (this.random() - 0.5) * STREAM.width * 0.78;
      foamPositions.push(
        WATERFALL_TOP.x + WATERFALL_DIR.x * drift + perpX * lat,
        WATERFALL_TOP.y + 0.012 - drop + 0.016 + this.random() * 0.02,
        WATERFALL_TOP.z + WATERFALL_DIR.z * drift + perpZ * lat
      );
    }
    const foamGeo = new THREE.BufferGeometry();
    foamGeo.setAttribute('position', new THREE.Float32BufferAttribute(foamPositions, 3));
    const foamMat = new THREE.PointsMaterial({
      size: 0.056,
      map: softDotTexture(),
      transparent: true,
      opacity: 0.55,
      color: '#f2ffff',
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const crestFoam = new THREE.Points(foamGeo, foamMat);
    crestFoam.renderOrder = 6;
    this.group.add(crestFoam);
    this.crestFoam = crestFoam;
  }

  buildShoreDetails() {
    const lilyMat = new THREE.MeshStandardMaterial({ color: '#5e8a4e', roughness: 0.9, side: THREE.DoubleSide });
    const lotusMat = new THREE.MeshStandardMaterial({ color: '#f1c3cf', roughness: 0.8, emissive: '#4f1c2b', emissiveIntensity: 0.15 });
    this.lilyMeshes = [];
    for (let i = 0; i < 10; i++) {
      const a = this.random() * TAU;
      const r = 0.65 + this.random() * 1.15;
      const pad = new THREE.Mesh(new THREE.CircleGeometry(0.14 + this.random() * 0.14, 10, 0.4, Math.PI * 1.8), lilyMat);
      pad.rotation.x = -Math.PI / 2;
      pad.rotation.z = this.random() * TAU;
      pad.position.set(POND.x + Math.cos(a) * r, POND.waterY + 0.032, POND.z + Math.sin(a) * r);
      this.group.add(pad);
      this.lilyMeshes.push(pad);
      if (i < 4) {
        const lotus = new THREE.Group();
        for (let p = 0; p < 5; p++) {
          const petal = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.12, 4), lotusMat);
          petal.position.set(Math.cos((p / 5) * TAU) * 0.04, 0.05, Math.sin((p / 5) * TAU) * 0.04);
          petal.rotation.z = Math.cos((p / 5) * TAU) * 0.6;
          petal.rotation.x = Math.sin((p / 5) * TAU) * 0.6;
          lotus.add(petal);
        }
        lotus.position.copy(pad.position);
        this.group.add(lotus);
        this.lilyMeshes.push(lotus);
      }
    }

    // Reeds and cattails around the bank.
    const stems = [];
    const tips = [];
    const stemColor = new THREE.Color('#617a3f');
    for (let i = 0; i < 38; i++) {
      const a = this.random() * TAU;
      const r = POND.radius + 0.05 + this.random() * 0.7;
      const x = POND.x + Math.cos(a) * r;
      const z = POND.z + Math.sin(a) * r;
      const base = Math.max(terrainHeight(x, z), POND.waterY - 0.1);
      const h = 0.4 + this.random() * 0.8;
      const stem = new THREE.CylinderGeometry(0.01, 0.017, h, 4);
      stem.translate(x, base + h / 2, z);
      const colors = [];
      const c = stemColor.clone().offsetHSL(0, 0, (this.random() - 0.5) * 0.08);
      for (let v = 0; v < stem.attributes.position.count; v++) colors.push(c.r, c.g, c.b);
      stem.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
      stems.push(stem);
      if (this.random() > 0.45) {
        const tip = new THREE.CylinderGeometry(0.028, 0.032, 0.12, 5);
        tip.translate(x + (this.random() - 0.5) * 0.05, base + h + 0.04, z + (this.random() - 0.5) * 0.05);
        tips.push(tip);
      }
    }
    if (stems.length) {
      const merged = mergeGeometries(stems, false);
      stems.forEach((g) => g.dispose());
      const mesh = new THREE.Mesh(
        merged,
        new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 })
      );
      mesh.castShadow = true;
      this.group.add(mesh);
      this.reedMesh = mesh;
      this.reedBaseColors = merged.attributes.color.array.slice();
    }
    if (tips.length) {
      const tipMerged = mergeGeometries(tips, false);
      tips.forEach((g) => g.dispose());
      const tipMesh = new THREE.Mesh(
        tipMerged,
        new THREE.MeshStandardMaterial({ color: '#6c4b2f', roughness: 0.9 })
      );
      tipMesh.castShadow = true;
      this.group.add(tipMesh);
    }

    // A few mossy boulders at the waterline used to be scattered here at
    // random. They are now authored as a continuous painted border in
    // buildPondBorder(), which keeps the dock mouth and the stream outlet open.
  }

  buildPondBed() {
    const noiseA = createNoise2D(7711);
    const noiseB = createNoise2D(9931);
    const rings = this.lowPower ? 10 : 18;
    const segments = this.lowPower ? 48 : 96;
    const radius = POND.radius;
    const positions = [];
    const colors = [];
    const uvs = [];
    const mud = new THREE.Color('#5b4a34');
    const silt = new THREE.Color('#927a56');
    const moss = new THREE.Color('#78964a');
    const algae = new THREE.Color('#8d9b57');
    const peat = new THREE.Color('#3e3527');
    const tmp = new THREE.Color();

    const addVertex = (x, z) => {
      const y = terrainHeight(x, z) + 0.006;
      positions.push(x, y, z);
      const dx = x - POND.x;
      const dz = z - POND.z;
      const rr = Math.hypot(dx, dz);
      const patch = fbm(noiseA, dx * 1.5 + 1.7, dz * 1.5 - 2.2, 3) * 0.5 + 0.5;
      const fine = noiseB(dx * 6.2, dz * 6.2) * 0.5 + 0.5;
      const broad = fbm(noiseB, dx * 0.8 + 5, dz * 0.8 + 3, 2) * 0.5 + 0.5;
      tmp.copy(mud).lerp(silt, smoothstep(0.35, 0.85, fine) * 0.55);
      tmp.lerp(peat, (1 - patch) * 0.5);
      // Moss gathers on the shallow shelf and in broad sunlit cushions, while
      // the middle stays dark, wet peat.
      const mossField = fbm(noiseA, dx * 2.1 - 3, dz * 2.1 + 7, 2) * 0.5 + 0.5;
      const mossMix = smoothstep(0.46, 0.64, mossField * 0.75 + broad * 0.25)
        * (0.3 + 0.7 * smoothstep(0.9, 1.95, rr));
      tmp.lerp(moss, mossMix * 0.95);
      tmp.lerp(silt, smoothstep(1.76, 2.05, rr) * smoothstep(0.25, 0.7, fine) * 0.5);
      tmp.lerp(algae, smoothstep(1.6, 2.05, rr) * smoothstep(0.45, 0.86, fine) * 0.28);
      const depth = clamp(POND.waterY - y, 0, 0.6);
      tmp.multiplyScalar(0.9 + depth * 0.12);
      tmp.r = clamp(tmp.r + (fine - 0.5) * 0.08, 0, 1);
      tmp.g = clamp(tmp.g + (fine - 0.5) * 0.07, 0, 1);
      tmp.b = clamp(tmp.b + (fine - 0.5) * 0.04, 0, 1);
      colors.push(tmp.r, tmp.g, tmp.b);
      uvs.push(dx / (radius * 2) + 0.5, dz / (radius * 2) + 0.5);
    };

    addVertex(POND.x, POND.z);
    for (let ri = 1; ri <= rings; ri++) {
      const rr = (ri / rings) * radius;
      for (let s = 0; s < segments; s++) {
        const a = (s / segments) * TAU;
        addVertex(POND.x + Math.cos(a) * rr, POND.z + Math.sin(a) * rr);
      }
    }

    const indices = [];
    const start = (ri) => 1 + (ri - 1) * segments;
    for (let s = 0; s < segments; s++) {
      const n = (s + 1) % segments;
      indices.push(0, start(1) + s, start(1) + n);
    }
    for (let ri = 1; ri < rings; ri++) {
      const inner = start(ri);
      const outer = start(ri + 1);
      for (let s = 0; s < segments; s++) {
        const n = (s + 1) % segments;
        indices.push(inner + s, outer + s, inner + n);
        indices.push(inner + n, outer + s, outer + n);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();

    const detail = paintedGroundTexture().clone();
    detail.repeat.set(4.4, 4.4);
    detail.needsUpdate = true;
    const material = new THREE.MeshStandardMaterial({
      vertexColors: true,
      map: detail,
      bumpMap: detail,
      bumpScale: 0.03,
      roughness: 0.98,
      metalness: 0,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    const bed = new THREE.Mesh(geo, material);
    bed.name = 'pond-bed';
    bed.receiveShadow = true;
    this.group.add(bed);
    this.pondBed = bed;

    // Water-worn pebbles and low moss cushions on the shelf. Both sit just
    // under the surface, so the muddy floor reads as a living pond bottom.
    const pebbleMat = new THREE.MeshStandardMaterial({
      map: stoneTexture('#6f6858'),
      bumpMap: stoneTexture('#6f6858'),
      bumpScale: 0.02,
      color: '#9b937f',
      roughness: 1,
      flatShading: true,
    });
    const pebbleCount = this.lowPower ? 16 : 28;
    const pebbles = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1, 0), pebbleMat, pebbleCount);
    const matrix = new THREE.Matrix4();
    const quaternion = new THREE.Quaternion();
    const position = new THREE.Vector3();
    const scale = new THREE.Vector3();
    for (let i = 0; i < pebbleCount; i++) {
      const a = this.random() * TAU;
      const r = 0.35 + this.random() * 1.35;
      const size = 0.032 + this.random() * 0.045;
      const x = POND.x + Math.cos(a) * r;
      const z = POND.z + Math.sin(a) * r;
      position.set(x, terrainHeight(x, z) + size * 0.5, z);
      quaternion.setFromEuler(new THREE.Euler(this.random() * 0.5, this.random() * TAU, this.random() * 0.5));
      scale.set(size * (0.9 + this.random() * 0.4), size * 0.62, size);
      matrix.compose(position, quaternion, scale);
      pebbles.setMatrixAt(i, matrix);
    }
    pebbles.receiveShadow = true;
    this.group.add(pebbles);
    this.pondPebbles = pebbles;

    const mossPalette = ['#789a4d', '#86a45a', '#6a8b45', '#91a45e'];
    const mossMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 1, flatShading: true });
    const mossCount = this.lowPower ? 16 : 30;
    const clumps = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), mossMat, mossCount);
    const mossColor = new THREE.Color();
    for (let i = 0; i < mossCount; i++) {
      const a = this.random() * TAU;
      const r = 0.55 + this.random() * 1.35;
      const size = 0.09 + this.random() * 0.16;
      const x = POND.x + Math.cos(a) * r;
      const z = POND.z + Math.sin(a) * r;
      position.set(x, terrainHeight(x, z) + size * 0.1, z);
      quaternion.setFromEuler(new THREE.Euler(0, this.random() * TAU, 0));
      scale.set(size, size * 0.24, size * (0.7 + this.random() * 0.45));
      matrix.compose(position, quaternion, scale);
      clumps.setMatrixAt(i, matrix);
      mossColor.set(mossPalette[Math.floor(this.random() * mossPalette.length)]);
      clumps.setColorAt(i, mossColor);
    }
    clumps.receiveShadow = true;
    this.group.add(clumps);
    this.pondMoss = clumps;
  }

  buildPondBorder() {
    const random = mulberry32(6187);
    const dockAngle = Math.atan2(-0.2, -2.09);
    const outletAngle = Math.atan2(
      STREAM_POINTS[4].z - POND.z,
      STREAM_POINTS[4].x - POND.x
    );
    const bushAngle = Math.atan2(2.56 - POND.z, 6.47 - POND.x);
    const angleGap = (a, b) => {
      const d = Math.abs(a - b) % TAU;
      return Math.min(d, TAU - d);
    };

    const stones = [];
    const wetStone = new THREE.Color('#6a6557');
    const lightStone = new THREE.Color('#d9d1bd');
    const darkStone = new THREE.Color('#8f8878');
    const mossStone = new THREE.Color('#7f9465');
    const tmp = new THREE.Color();

    const addStone = (angle, radius, size, seed) => {
      const x = POND.x + Math.cos(angle) * radius;
      const z = POND.z + Math.sin(angle) * radius;
      const baseY = Math.max(terrainHeight(x, z), POND.waterY - 0.17);
      const y = baseY + size * 0.3;
      const geo = new THREE.IcosahedronGeometry(1, 1);
      const pos = geo.attributes.position;
      const v = new THREE.Vector3();
      for (let i = 0; i < pos.count; i++) {
        v.fromBufferAttribute(pos, i);
        const bump =
          Math.sin(v.x * 3.9 + seed * 1.7) * Math.cos(v.z * 3.1 - seed * 0.9) * 0.13 +
          Math.sin((v.x + v.y + v.z) * 5.3 + seed) * 0.06;
        v.multiplyScalar(1 + bump);
        pos.setXYZ(i, v.x, v.y, v.z);
      }
      geo.scale(size * (1.06 + random() * 0.28), size * (0.58 + random() * 0.2), size * (0.88 + random() * 0.28));
      geo.rotateY(random() * TAU);
      geo.rotateZ((random() - 0.5) * 0.16);
      geo.rotateX((random() - 0.5) * 0.12);
      geo.translate(x, y, z);
      geo.computeVertexNormals();

      const normal = geo.attributes.normal;
      const world = geo.attributes.position;
      const colors = [];
      for (let i = 0; i < world.count; i++) {
        const wx = world.getX(i);
        const wy = world.getY(i);
        const wz = world.getZ(i);
        const up = normal.getY(i);
        const grain = Math.sin(wx * 7.1 + seed * 2.3) * Math.cos(wz * 6.7 - seed * 1.1) * 0.5 + 0.5;
        tmp.copy(darkStone).lerp(lightStone, 0.35 + grain * 0.6);
        const mossy = smoothstep(0.24, 0.82, up) * (0.3 + grain * 0.7);
        if (mossy > 0.16) tmp.lerp(mossStone, Math.min(0.8, mossy));
        if (wy < POND.waterY + 0.035) tmp.lerp(wetStone, 0.42);
        colors.push(tmp.r, tmp.g, tmp.b);
      }
      geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
      stones.push(geo);
    };

    const borderCount = this.lowPower ? 18 : 30;
    for (let i = 0; i < borderCount; i++) {
      const angle = (i / borderCount) * TAU + (random() - 0.5) * 0.07;
      if (angleGap(angle, dockAngle) < 0.46) continue;
      if (angleGap(angle, outletAngle) < 0.4) continue;
      if (angleGap(angle, bushAngle) < 0.2) continue;
      const radius = POND.radius + 0.04 + random() * 0.36;
      const size = 0.125 + random() * 0.18 + (random() > 0.84 ? 0.09 : 0);
      addStone(angle, radius, size, random() * 40);
    }

    const boulderAngles = [0.86, 1.6, 2.38, 4.02, 5.12];
    for (const angle of boulderAngles) {
      if (angleGap(angle, dockAngle) < 0.5) continue;
      if (angleGap(angle, outletAngle) < 0.45) continue;
      addStone(angle + (random() - 0.5) * 0.12, POND.radius + 0.16 + random() * 0.24, 0.3 + random() * 0.16, random() * 40);
    }

    const merged = mergeGeometries(stones, false);
    stones.forEach((geo) => geo.dispose());
    const tex = stoneTexture('#8b8474');
    const material = new THREE.MeshStandardMaterial({
      map: tex,
      bumpMap: tex,
      bumpScale: 0.035,
      vertexColors: true,
      color: '#ffffff',
      roughness: 1,
      metalness: 0,
      flatShading: true,
    });
    // Winter lays a thin cap along the stones' upward faces.
    this.shoreSnow = addSnowShader(material, 0, { strength: 0.86 });
    const mesh = new THREE.Mesh(merged, material);
    mesh.name = 'pond-border';
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    this.group.add(mesh);
    this.pondBorder = mesh;
  }

  buildKoi() {
    this.koi = [];
    const count = this.lowPower ? 3 : 5;
    const finColors = ['#eaa272', '#de8a62', '#8b8178', '#f0bf74', '#eaa272'];
    for (let i = 0; i < count; i++) {
      const g = new THREE.Group();
      const bodyMat = new THREE.MeshStandardMaterial({
        map: koiTexture(i % 4),
        roughness: 0.34,
        metalness: 0.12,
        emissive: new THREE.Color('#3a1d10'),
        emissiveIntensity: 0.04,
      });
      const finMat = new THREE.MeshStandardMaterial({
        color: finColors[i % finColors.length],
        roughness: 0.62,
        metalness: 0.02,
        transparent: true,
        opacity: 0.92,
        side: THREE.DoubleSide,
      });
      const eyeMat = new THREE.MeshStandardMaterial({ color: '#161311', roughness: 0.35 });

      // A lathed teardrop: fat behind the gills, tapering to a slim wrist.
      const profile = [
        [0.0, 0.205],
        [0.028, 0.19],
        [0.05, 0.16],
        [0.064, 0.115],
        [0.072, 0.06],
        [0.074, 0.005],
        [0.069, -0.05],
        [0.055, -0.105],
        [0.038, -0.15],
        [0.019, -0.182],
        [0.0, -0.2],
      ];
      const bodyGeo = new THREE.LatheGeometry(
        profile.map(([r, y]) => new THREE.Vector2(r, y)),
        14,
        0,
        TAU
      );
      bodyGeo.rotateZ(-Math.PI / 2);
      bodyGeo.scale(1, 0.72, 0.9);
      const body = new THREE.Mesh(bodyGeo, bodyMat);
      body.castShadow = false;
      g.add(body);

      // Eyes, set wide on the head like a koi's, with a gold iris and a wet
      // highlight rather than two black beads.
      for (const side of [-1, 1]) {
        const iris = new THREE.Mesh(
          new THREE.SphereGeometry(0.0095, 7, 6),
          new THREE.MeshStandardMaterial({ color: '#c9a04e', roughness: 0.35, metalness: 0.25 })
        );
        iris.scale.set(0.75, 1, 0.55);
        iris.position.set(0.137, 0.019, side * 0.047);
        g.add(iris);
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.0062, 6, 5), eyeMat);
        eye.position.set(0.141, 0.019, side * 0.053);
        g.add(eye);
        const glint = new THREE.Mesh(
          new THREE.SphereGeometry(0.0018, 4, 3),
          new THREE.MeshBasicMaterial({ color: '#fff6dd', toneMapped: false })
        );
        glint.position.set(0.146, 0.023, side * 0.056);
        g.add(glint);
      }

      // A small pursed mouth, barely wider than the barbels.
      const mouth = new THREE.Mesh(new THREE.TorusGeometry(0.009, 0.0022, 4, 8, Math.PI), eyeMat);
      mouth.position.set(0.199, -0.002, 0);
      mouth.rotation.y = Math.PI / 2;
      mouth.rotation.z = -Math.PI / 2;
      g.add(mouth);

      // Dorsal fin.
      const dorsalShape = new THREE.Shape();
      dorsalShape.moveTo(0.055, 0.038);
      dorsalShape.quadraticCurveTo(0.0, 0.1, -0.075, 0.082);
      dorsalShape.quadraticCurveTo(-0.115, 0.055, -0.12, 0.03);
      dorsalShape.lineTo(-0.05, 0.025);
      dorsalShape.closePath();
      const dorsal = new THREE.Mesh(new THREE.ShapeGeometry(dorsalShape, 8), finMat);
      dorsal.position.z = 0;
      g.add(dorsal);

      // Pectoral fins, one pivot each so they can paddle.
      const pectorals = [];
      for (const side of [-1, 1]) {
        const pivot = new THREE.Group();
        pivot.position.set(0.068, -0.035, side * 0.048);
        const shape = new THREE.Shape();
        shape.moveTo(0, 0);
        shape.bezierCurveTo(0.03, 0.02, 0.072, 0.03, 0.098, 0.004);
        shape.bezierCurveTo(0.072, -0.015, 0.03, -0.02, 0, 0);
        const geo = new THREE.ShapeGeometry(shape, 7);
        geo.rotateX(-Math.PI / 2);
        const fin = new THREE.Mesh(geo, finMat);
        fin.rotation.z = side * 0.25;
        pivot.add(fin);
        pivot.rotation.z = side * -0.2;
        g.add(pivot);
        pectorals.push({ pivot, side });
      }

      // Pelvic fins.
      for (const side of [-1, 1]) {
        const shape = new THREE.Shape();
        shape.moveTo(0, 0);
        shape.quadraticCurveTo(-0.05, -0.04, -0.085, -0.015);
        shape.quadraticCurveTo(-0.05, -0.005, 0, 0);
        const geo = new THREE.ShapeGeometry(shape, 5);
        geo.rotateX(-Math.PI / 2);
        const fin = new THREE.Mesh(geo, finMat);
        fin.position.set(-0.085, -0.045, side * 0.035);
        fin.rotation.x = side * 0.55;
        g.add(fin);
      }

      // Tail: two soft lobes on a pivot, so it sweeps rather than spins.
      const tailPivot = new THREE.Group();
      tailPivot.position.x = -0.185;
      const tailShape = new THREE.Shape();
      tailShape.moveTo(0, 0);
      tailShape.bezierCurveTo(-0.04, 0.045, -0.11, 0.11, -0.2, 0.095);
      tailShape.quadraticCurveTo(-0.16, 0.02, -0.205, 0);
      tailShape.quadraticCurveTo(-0.16, -0.02, -0.2, -0.095);
      tailShape.bezierCurveTo(-0.11, -0.11, -0.04, -0.045, 0, 0);
      const tail = new THREE.Mesh(new THREE.ShapeGeometry(tailShape, 10), finMat);
      tail.scale.set(0.82, 0.88, 0.88);
      tailPivot.add(tail);
      g.add(tailPivot);

      // Hint of scales along the dorsal ridge.
      for (let s = 0; s < 5; s++) {
        const scale = new THREE.Mesh(
          new THREE.CircleGeometry(0.012, 5),
          new THREE.MeshBasicMaterial({ color: '#fff4dc', transparent: true, opacity: 0.18 })
        );
        scale.position.set(0.07 - s * 0.028, 0.043, 0);
        scale.rotation.x = -Math.PI / 2;
        g.add(scale);
      }

      const offset = this.random() * TAU;
      const radius = 0.5 + this.random() * 0.8;
      const y = POND.waterY - 0.13 - this.random() * 0.04;
      g.position.set(POND.x + Math.cos(offset) * radius, y, POND.z + Math.sin(offset) * radius);
      g.rotation.y = -offset + Math.PI / 2;
      g.userData = {
        offset,
        radius,
        speed: 0.12 + this.random() * 0.14,
        phase: this.random() * 10,
        y,
        body,
        tailPivot,
        pectorals,
        ripple: this.random(),
      };
      this.group.add(g);
      this.koi.push(g);

      // Expanding rings on the surface above each fish.
      const rippleMat = new THREE.MeshBasicMaterial({
        color: '#e7fbf4',
        transparent: true,
        opacity: 0,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
      });
      const ripple = new THREE.Mesh(new THREE.RingGeometry(0.1, 0.125, 22), rippleMat);
      ripple.rotation.x = -Math.PI / 2;
      ripple.position.set(g.position.x, POND.waterY + 0.012, g.position.z);
      ripple.renderOrder = 4;
      ripple.userData = { fish: g, mat: rippleMat };
      this.group.add(ripple);
      g.userData.rippleMesh = ripple;
    }
  }

  buildMist() {
    this.mist = [];
    const tex = glowTexture();
    const bottom = this.fallBottomY ?? -7.8;
    const baseX = WATERFALL_TOP.x + WATERFALL_DIR.x * ((this.fallDrift ?? 1.2) - 0.08);
    const baseZ = WATERFALL_TOP.z + WATERFALL_DIR.z * ((this.fallDrift ?? 1.2) - 0.08);
    for (let i = 0; i < 7; i++) {
      const mat = new THREE.SpriteMaterial({
        map: tex,
        color: '#dff8f5',
        transparent: true,
        opacity: 0.12 + this.random() * 0.12,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const sprite = new THREE.Sprite(mat);
      sprite.position.set(
        baseX + (this.random() - 0.5) * 1.6,
        bottom + 0.2 + this.random() * 2.7,
        baseZ + (this.random() - 0.5) * 1.6
      );
      const s = 1.4 + this.random() * 2.4;
      sprite.scale.set(s, s, 1);
      sprite.userData = {
        baseOpacity: mat.opacity,
        phase: this.random() * TAU,
        speed: 0.2 + this.random() * 0.3,
        bottom,
      };
      this.group.add(sprite);
      this.mist.push(sprite);
    }

    // A few floaty sparkles where the water leaves the world.
    const positions = [];
    for (let i = 0; i < 60; i++) {
      positions.push(
        baseX + (this.random() - 0.5) * 2.6,
        bottom + 0.2 + this.random() * 4.2,
        baseZ + (this.random() - 0.5) * 2.4
      );
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      size: 0.09,
      map: softDotTexture(),
      transparent: true,
      opacity: 0.45,
      color: '#dff8f5',
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.spray = new THREE.Points(geo, mat);
    this.spray.userData = { basePositions: positions.slice(), baseX, baseZ, bottom };
    this.group.add(this.spray);
  }

  sync({ skyColor, sunColor, sunDir, rain = 0, night = 0, time = 0, freeze = 0, snow = 0 }) {
    this.nightLevel = night;
    // Ice builds once the snow has settled; the koi and the falling water
    // withdraw well before the lid is fully closed so there is no sudden pop.
    const ice = clamp((freeze - 0.12) / 0.6, 0, 1);
    const openWater = 1 - smoothstep(0.18, 0.62, freeze);
    this.freezeLevel = ice;
    if (this.pondMaterial) {
      const u = this.pondMaterial.uniforms;
      u.uTime.value = time;
      u.uSky.value.copy(skyColor);
      u.uSunColor.value.copy(sunColor);
      u.uSunDir.value.copy(sunDir).normalize();
      u.uRain.value = rain * openWater;
      u.uFreeze.value = ice;
      u.uWater.value.setHSL(0.49, 0.4 - night * 0.12 - ice * 0.2, 0.48 - night * 0.18 + ice * 0.14);
      u.uDeep.value.setHSL(0.54, 0.5 - night * 0.18 - ice * 0.22, 0.26 - night * 0.1 + ice * 0.2);
      u.uOpacity.value = 0.52 + ice * 0.46;
    }
    if (this.streamMaterial) {
      const u = this.streamMaterial.uniforms;
      // Snow fills the channel and the outflow stops. Fading it out before
      // hiding the mesh avoids an icy ribbon lingering across the white banks.
      const streamFade = 1 - smoothstep(0.26, 0.46, freeze);
      u.uTime.value = time;
      u.uRain.value = rain * openWater;
      u.uFreeze.value = ice;
      u.uOpacity.value = (0.95 + ice * 0.04) * streamFade;
      if (this.stream) this.stream.visible = streamFade > 0.02;
      u.uSky.value.copy(skyColor);
      u.uWater.value.setHSL(0.49, 0.4 - night * 0.12 - ice * 0.2, 0.48 - night * 0.18 + ice * 0.14);
      u.uDeep.value.setHSL(0.54, 0.5 - night * 0.18 - ice * 0.22, 0.26 - night * 0.1 + ice * 0.2);
      u.uSun.value.copy(sunColor);
      u.uNight.value = night;
    }
    if (this.outletCurrentMaterial) {
      this.outletCurrentMaterial.uniforms.uTime.value = time;
      this.outletCurrentMaterial.uniforms.uNight.value = night;
      this.outletCurrent.visible = openWater > 0.02;
    }
    if (this.waterfallMeshes) {
      const flowing = freeze < 0.42;
      for (const mesh of this.waterfallMeshes) mesh.visible = flowing;
      if (this.crestFoam) this.crestFoam.visible = flowing;
    }
    if (this.mist) for (const sprite of this.mist) sprite.visible = openWater > 0.02;
    if (this.spray) this.spray.visible = openWater > 0.02;
    if (this.outletArc) this.outletArc.visible = openWater > 0.02;
    if (this.outletFoam) this.outletFoam.visible = openWater > 0.02;

    // Lily pads and lotus flowers sink beneath the ice; reeds stay standing
    // but bleach from green to dry straw.
    const winter = smoothstep(0.12, 0.78, freeze);
    if (this.shoreSnow) this.shoreSnow.value = clamp(snow, 0, 1);
    if (this.lilyMeshes) {
      for (const lily of this.lilyMeshes) lily.visible = openWater > 0.3;
    }
    // The bed's moss cushions and pebbles sit close to the surface, so hide
    // them once the ice takes over instead of letting them poke through it.
    if (this.pondMoss) this.pondMoss.visible = openWater > 0.28;
    if (this.pondPebbles) this.pondPebbles.visible = openWater > 0.18;
    if (this.reedMesh && this.reedBaseColors) {
      const attr = this.reedMesh.geometry.attributes.color;
      const arr = attr.array;
      for (let i = 0; i < arr.length; i += 3) {
        arr[i] = this.reedBaseColors[i] + (0.56 - this.reedBaseColors[i]) * winter;
        arr[i + 1] = this.reedBaseColors[i + 1] + (0.47 - this.reedBaseColors[i + 1]) * winter;
        arr[i + 2] = this.reedBaseColors[i + 2] + (0.29 - this.reedBaseColors[i + 2]) * winter;
      }
      attr.needsUpdate = true;
    }
    if (this.waterfallMaterial) {
      this.waterfallMaterial.uniforms.uTime.value = time;
      this.waterfallMaterial.uniforms.uNight.value = night;
    }
    if (this.waterfallBackMaterial) {
      this.waterfallBackMaterial.uniforms.uNight.value = night;
    }
    if (this.waterfallFrontMaterial) {
      this.waterfallFrontMaterial.uniforms.uNight.value = night;
    }
    if (this.waterfallSideMaterial) {
      this.waterfallSideMaterial.uniforms.uNight.value = night;
    }
    if (this.sillSnow) this.sillSnow.value = clamp(snow, 0, 1);
    for (const foam of this.foamMats) {
      foam.mat.color.copy(foam.base).lerp(this.foamNight, night * 0.85);
      foam.mat.opacity = (foam.baseOpacity ?? 0.4) * openWater;
    }
    this.mist.forEach((sprite) => {
      const d = sprite.userData;
      sprite.material.opacity =
        d.baseOpacity * (0.75 + Math.sin(time * d.speed + d.phase) * 0.25) * (1 - night * 0.32);
    });
  }

  update(dt, time) {
    if (this.pondMaterial) this.pondMaterial.uniforms.uTime.value = time;
    if (this.streamMaterial) this.streamMaterial.uniforms.uTime.value = time;
    if (this.waterfallMaterial) this.waterfallMaterial.uniforms.uTime.value = time;
    if (this.waterfallBackMaterial) this.waterfallBackMaterial.uniforms.uTime.value = time;
    if (this.waterfallFrontMaterial) this.waterfallFrontMaterial.uniforms.uTime.value = time;
    if (this.waterfallSideMaterial) this.waterfallSideMaterial.uniforms.uTime.value = time;
    this.updateOutletFlecks(time, dt);
    if (this.outletArc) {
      this.outletArc.material.opacity = 0.4 + Math.sin(time * 1.8) * 0.08;
      this.outletArc.scale.setScalar(1 + Math.sin(time * 1.3) * 0.012);
    }

    const koiHidden = (this.freezeLevel || 0) > 0.4;
    for (const koi of this.koi) {
      const d = koi.userData;
      koi.visible = !koiHidden;
      if (d.rippleMesh) d.rippleMesh.visible = !koiHidden;
      if (koiHidden) continue;
      const a = d.offset + time * d.speed;
      koi.position.x = POND.x + Math.cos(a) * d.radius;
      koi.position.z = POND.z + Math.sin(a) * d.radius;
      koi.position.y = POND.waterY - 0.17 + Math.sin(time * 1.7 + d.phase) * 0.025;
      koi.rotation.y = -a - Math.PI / 2 + Math.sin(time * 2 + d.phase) * 0.15;
      // The tail drives a slow S-curve through the body; the whole fish leans
      // into it a fraction late, the way a real koi carries its weight.
      const beat = time * (2.1 + d.speed * 6) + d.phase;
      if (d.tailPivot) {
        d.tailPivot.rotation.y = Math.sin(beat) * 0.42 + Math.sin(beat * 2.1) * 0.06;
        d.tailPivot.rotation.z = Math.sin(beat + 0.7) * 0.1;
      }
      if (d.body) {
        d.body.rotation.y = Math.sin(beat - 0.5) * 0.055;
        d.body.rotation.z = Math.sin(time * 0.9 + d.phase) * 0.035;
      }
      if (d.pectorals) {
        for (const p of d.pectorals) {
          p.pivot.rotation.x = Math.sin(beat * 0.9 + p.side * 1.6) * 0.22;
          p.pivot.rotation.z = p.side * -0.2 + Math.sin(beat * 0.7) * 0.07;
        }
      }
      if (d.rippleMesh) {
        const ring = d.rippleMesh;
        const cycle = (time * 0.55 + d.ripple) % 1;
        ring.position.x = koi.position.x;
        ring.position.z = koi.position.z;
        ring.position.y = POND.waterY + 0.012;
        ring.scale.setScalar(0.55 + cycle * 1.35);
        ring.material.opacity = (1 - cycle) * 0.34 * (1 - (this.nightLevel || 0) * 0.5);
      }
    }
    if (this.mist) {
      const bottom = this.fallBottomY ?? -7.8;
      for (const sprite of this.mist) {
        const d = sprite.userData;
        sprite.position.x += Math.sin(time * 0.3 + d.phase) * dt * 0.04;
        sprite.position.y += dt * 0.05;
        if (sprite.position.y > bottom + 3.1) sprite.position.y = bottom - 0.1;
      }
    }
    if (this.spray) {
      const arr = this.spray.geometry.attributes.position.array;
      const base = this.spray.userData.basePositions;
      const bottom = this.spray.userData.bottom ?? -7.8;
      for (let i = 0; i < arr.length; i += 3) {
        arr[i + 1] += dt * (0.12 + (i % 7) * 0.018);
        if (arr[i + 1] > bottom + 3.8) arr[i + 1] = bottom + 0.2;
        arr[i] = base[i] + Math.sin(time * 0.5 + i) * 0.08;
      }
      this.spray.geometry.attributes.position.needsUpdate = true;
    }
  }

  dispose() {
    this.group.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) {
        if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
        else obj.material.dispose();
      }
    });
  }
}
