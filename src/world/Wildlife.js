import * as THREE from 'three';
import { terrainHeight } from './heightfield.js';
import { GROVE, POND, VILLAGE, OLD_OAK } from './Layout.js';
import { mulberry32, clamp, smoothstep, TAU } from '../utils/math.js';
import { batchStaticGroup } from '../utils/batchStatic.js';

const BIRD_BODY_MAT = new THREE.MeshStandardMaterial({
  color: '#565248',
  roughness: 0.86,
  metalness: 0.04,
});
const BIRD_BELLY_MAT = new THREE.MeshStandardMaterial({
  color: '#b7a98d',
  roughness: 0.9,
  metalness: 0,
});
const BIRD_WING_MAT = new THREE.MeshStandardMaterial({
  color: '#47453f',
  roughness: 0.92,
  metalness: 0.03,
  side: THREE.DoubleSide,
});
const BIRD_WING_UNDER_MAT = new THREE.MeshStandardMaterial({
  color: '#8d836f',
  roughness: 0.94,
  metalness: 0,
  side: THREE.DoubleSide,
});
const BIRD_BEAK_MAT = new THREE.MeshStandardMaterial({
  color: '#c2a566',
  roughness: 0.55,
  metalness: 0.05,
});
const BIRD_EYE_MAT = new THREE.MeshStandardMaterial({
  color: '#14110e',
  roughness: 0.3,
  metalness: 0.1,
});

// A tapered feather blade lying flat in XZ, with a soft painted camber.
function featherGeometry(length, width) {
  const segments = 4;
  const positions = [];
  const indices = [];
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const w = width * Math.sin(Math.PI * (0.12 + t * 0.88)) * (1 - t * 0.35);
    const x = t * length;
    const camber = Math.sin(t * Math.PI) * width * 0.22;
    positions.push(x, camber, w, x, camber, -w);
    if (i < segments) {
      const a = i * 2;
      indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

// The inner wing is a broad, curved paddle; the outer wing narrows and sweeps
// back so the silhouette from below reads as a bird rather than a dart.
function innerWingGeometry(side) {
  const s = side;
  const positions = [];
  const indices = [];
  const rows = 5;
  for (let i = 0; i <= rows; i++) {
    const t = i / rows;
    const x = t * 0.19;
    const lead = 0.055 - t * 0.035;
    const trail = -0.07 + t * 0.02;
    const camber = Math.sin(t * Math.PI) * 0.012;
    positions.push(s * x, camber, lead, s * x, camber, trail);
    if (i < rows) {
      const a = i * 2;
      indices.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function outerWingGeometry(side) {
  const s = side;
  const positions = new Float32Array([
    0, 0, 0.025,
    s * 0.2, 0.008, -0.005,
    s * 0.3, 0.014, -0.06,
    0, 0, -0.045,
  ]);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setIndex([0, 1, 3, 1, 2, 3]);
  geo.computeVertexNormals();
  return geo;
}

function tailGeometry() {
  // A shallow fork: two blades with a notch between them.
  const positions = [];
  const indices = [];
  const blades = [
    [-0.055, -0.01],
    [0.0, -0.002],
    [0.055, -0.01],
  ];
  for (const [x, notch] of blades) {
    const base = positions.length / 3;
    positions.push(-x * 0.25, 0.006, -0.12, x * 0.4, 0.004, -0.305, notch * 2.5, 0.002, -0.2);
    indices.push(base, base + 1, base + 2);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

class Bird {
  constructor(seed, { radius, height, speed, centerX = 0, centerZ = 0, direction = 1, scale = 1 }) {
    const random = mulberry32(seed);
    this.group = new THREE.Group();
    this.radius = radius + (random() - 0.5) * 2.4;
    this.height = height + (random() - 0.5) * 1.3;
    this.speed = speed;
    this.centerX = centerX;
    this.centerZ = centerZ;
    this.direction = direction;
    this.phase = random() * TAU;
    this.bobPhase = random() * TAU;
    this.flapPhase = random() * TAU;
    this.glideBias = 0.45 + random() * 0.4;
    this.scale = scale * (0.9 + random() * 0.35);
    this.group.scale.setScalar(this.scale);

    const body = new THREE.Mesh(new THREE.SphereGeometry(1, 9, 7), BIRD_BODY_MAT);
    body.scale.set(0.052, 0.054, 0.19);
    body.position.z = 0.005;
    body.userData.dynamic = true;
    this.group.add(body);
    this.body = body;

    // A pale throat and belly, so the bird is not a flat silhouette from below.
    const belly = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), BIRD_BELLY_MAT);
    belly.scale.set(0.04, 0.034, 0.142);
    belly.position.set(0, -0.028, 0.012);
    this.group.add(belly);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.038, 8, 6), BIRD_BODY_MAT);
    head.scale.set(1, 0.94, 1.15);
    head.position.set(0, 0.016, 0.155);
    this.group.add(head);
    const throat = new THREE.Mesh(new THREE.SphereGeometry(0.023, 7, 5), BIRD_BELLY_MAT);
    throat.scale.set(1, 0.7, 1.1);
    throat.position.set(0, -0.008, 0.168);
    this.group.add(throat);

    const beak = new THREE.Mesh(new THREE.ConeGeometry(0.011, 0.045, 5), BIRD_BEAK_MAT);
    beak.rotation.x = Math.PI / 2;
    beak.position.set(0, 0.012, 0.198);
    this.group.add(beak);
    for (const side of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.0065, 5, 4), BIRD_EYE_MAT);
      eye.position.set(side * 0.024, 0.026, 0.172);
      this.group.add(eye);
    }

    const tail = new THREE.Mesh(tailGeometry(), BIRD_WING_MAT);
    tail.position.z = 0.01;
    tail.userData.dynamic = true;
    this.group.add(tail);
    this.tail = tail;

    this.wings = [];
    for (const side of [-1, 1]) {
      const shoulder = new THREE.Group();
      shoulder.userData.dynamic = true;
      shoulder.position.set(side * 0.03, 0.026, 0.025);
      const inner = new THREE.Mesh(innerWingGeometry(side), BIRD_WING_MAT);
      shoulder.add(inner);
      // A darker covert layer gives the wing a little thickness.
      const covert = new THREE.Mesh(innerWingGeometry(side), BIRD_WING_MAT);
      covert.scale.set(0.55, 1, 0.5);
      covert.position.set(side * 0.003, -0.003, 0.002);
      shoulder.add(covert);

      const wrist = new THREE.Group();
      wrist.userData.dynamic = true;
      wrist.position.set(side * 0.19, 0, 0.0);
      const outer = new THREE.Mesh(outerWingGeometry(side), BIRD_WING_MAT);
      wrist.add(outer);
      const outerUnder = new THREE.Mesh(outerWingGeometry(side), BIRD_WING_UNDER_MAT);
      outerUnder.scale.set(0.98, -0.45, 0.55);
      wrist.add(outerUnder);
      // Five splayed primaries catch the light and break up the outline.
      for (let i = 0; i < 5; i++) {
        const f = new THREE.Mesh(featherGeometry(0.075 + i * 0.019, 0.0125 - i * 0.001), BIRD_WING_MAT);
        f.position.set(side * (0.035 + i * 0.008), 0.001 + i * 0.001, -0.01 - i * 0.008);
        f.rotation.y = side * (-0.26 - i * 0.09);
        f.rotation.z = side * (0.05 - i * 0.015);
        wrist.add(f);
      }
      const underFeather = new THREE.Mesh(featherGeometry(0.1, 0.02), BIRD_WING_UNDER_MAT);
      underFeather.position.set(side * 0.03, -0.006, -0.01);
      underFeather.rotation.y = side * -0.5;
      wrist.add(underFeather);
      shoulder.add(wrist);
      this.group.add(shoulder);
      this.wings.push({ shoulder, wrist, side });
    }
    this.group.traverse((o) => {
      if (o.isMesh) o.frustumCulled = false;
    });
  }

  update(time) {
    const t = time * this.speed * this.direction + this.phase;
    const x = this.centerX + Math.cos(t) * this.radius;
    const z = this.centerZ + Math.sin(t) * this.radius;
    const y = this.height + Math.sin(t * 2.1 + this.bobPhase) * 0.7;
    this.group.position.set(x, y, z);
    this.group.rotation.y = -t * this.direction + (this.direction > 0 ? 0 : Math.PI);
    const bank = Math.sin(t + 0.8) * 0.1;
    this.group.rotation.z = this.direction * 0.2 + bank;
    this.group.rotation.x = Math.cos(t * 2.1 + this.bobPhase) * 0.045;

    // Long glides interrupted by bursts of flapping, as swifts and swallows do.
    const flapWave = Math.sin(time * 0.55 + this.flapPhase);
    const glide = smoothstep(this.glideBias, this.glideBias + 0.35, flapWave);
    const flap = Math.sin(time * 8.2 + this.flapPhase * 3) * 0.62;
    const lift = (1 - glide) * flap - 0.1 - glide * 0.16;
    for (const { shoulder, wrist, side } of this.wings) {
      shoulder.rotation.z = side > 0 ? lift : -lift;
      shoulder.rotation.x = side * Math.sin(time * 8.2 + this.flapPhase * 3 + 0.5) * 0.1 * (1 - glide);
      wrist.rotation.z = side * (lift * 0.45 - 0.08);
      wrist.rotation.y = side * (0.1 + Math.sin(time * 2.4 + this.flapPhase) * 0.06);
    }
    if (this.tail) {
      this.tail.rotation.x = Math.sin(t * 2.7) * 0.08;
      this.tail.rotation.y = Math.sin(t * 1.8 + 0.6) * 0.1;
    }
    this.body.rotation.z = -this.group.rotation.z * 0.22;
  }
}

export class Wildlife {
  constructor({ lowPower = false } = {}) {
    this.lowPower = lowPower;
    this.group = new THREE.Group();
    this.group.name = 'wildlife';
    this.random = mulberry32(33221);
    this.birds = [];
    this.butterflies = [];
    this.time = 0;
    this.buildBirds();
    this.buildButterflies();
    this.buildFireflies();
    this.buildPollen();
  }

  buildBirds() {
    this.birdGroup = new THREE.Group();
    this.group.add(this.birdGroup);
    const flocks = this.lowPower
      ? [{ count: 4, radius: 14, height: 8.5, speed: 0.1, direction: 1 }]
      : [
          { count: 5, radius: 14.5, height: 8.2, speed: 0.11, direction: 1 },
          { count: 4, radius: 20.5, height: 12.0, speed: 0.075, direction: -1 },
        ];
    let seed = 441;
    for (const flock of flocks) {
      for (let i = 0; i < flock.count; i++) {
        const bird = new Bird(seed++, {
          ...flock,
          scale: i === 0 ? 1.15 : 0.9 + this.random() * 0.25,
        });
        batchStaticGroup(bird.group);
        this.birdGroup.add(bird.group);
        this.birds.push({ bird, lane: i });
      }
    }
  }

  makeButterfly(color, seed) {
    const random = mulberry32(seed);
    const group = new THREE.Group();
    const wingMat = new THREE.MeshStandardMaterial({
      color,
      roughness: 0.7,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.92,
      emissive: new THREE.Color(color),
      emissiveIntensity: 0.08,
    });
    const spotMat = new THREE.MeshBasicMaterial({
      color: '#fff7e4',
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.8,
    });
    const wings = [];
    for (const side of [-1, 1]) {
      const pivot = new THREE.Group();
      const shape = new THREE.Shape();
      shape.moveTo(0, 0);
      shape.bezierCurveTo(0.1, 0.12, 0.19, 0.1, 0.17, -0.04);
      shape.bezierCurveTo(0.14, -0.15, 0.05, -0.15, 0, -0.07);
      shape.lineTo(0, 0);
      const geo = new THREE.ShapeGeometry(shape, 6);
      geo.rotateX(-Math.PI / 2);
      geo.scale(side, 1, 1);
      const wing = new THREE.Mesh(geo, wingMat);
      pivot.add(wing);
      const spot = new THREE.Mesh(new THREE.CircleGeometry(0.018, 6), spotMat);
      spot.rotation.x = -Math.PI / 2;
      spot.position.set(side * 0.1, 0.002, -0.015);
      pivot.add(spot);
      group.add(pivot);
      wings.push({ pivot, side });
    }
    const body = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.012, 0.09, 3, 5),
      new THREE.MeshStandardMaterial({ color: '#3a302c', roughness: 0.9 })
    );
    body.rotation.x = Math.PI / 2;
    group.add(body);
    group.scale.setScalar(0.8 + random() * 0.4);
    return { group, wings, random };
  }

  buildButterflies() {
    this.butterflyGroup = new THREE.Group();
    this.group.add(this.butterflyGroup);
    const colors = ['#f0a24a', '#f4d06b', '#e88fa8', '#9bc3ec', '#f3e8c8', '#b898e6', '#f2b36e'];
    const zones = [
      { x: -2.0, z: 4.6, r: 1.5, base: 0.5 },
      { x: 0.6, z: 4.9, r: 1.1, base: 0.5 },
      { x: 4.9, z: 4.9, r: 1.4, base: 1.2 },
      { x: -4.6, z: 0.8, r: 1.5, base: 1.4 },
      { x: -6.1, z: 0.3, r: 1.3, base: 1.1 },
      { x: 1.2, z: -1.0, r: 1.6, base: 1.5 },
      { x: -0.4, z: 2.9, r: 1.2, base: 0.4 },
    ];
    const count = this.lowPower ? 4 : zones.length;
    for (let i = 0; i < count; i++) {
      const b = this.makeButterfly(colors[i % colors.length], 800 + i * 47);
      const zone = zones[i % zones.length];
      const angle = b.random() * TAU;
      b.group.position.set(
        zone.x + Math.cos(angle) * zone.r * b.random(),
        terrainHeight(zone.x, zone.z) + zone.base,
        zone.z + Math.sin(angle) * zone.r * b.random()
      );
      this.butterflyGroup.add(b.group);
      this.butterflies.push({
        ...b,
        zone,
        angle,
        speed: 0.55 + b.random() * 0.5,
        radius: zone.r * (0.4 + b.random() * 0.7),
        height: zone.base + b.random() * 1.1,
        phase: b.random() * TAU,
        flap: 12 + b.random() * 6,
      });
    }
  }

  buildFireflies() {
    this.fireflies = [];
    const count = this.lowPower ? 70 : 130;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const phases = new Float32Array(count);
    const palette = ['#ffe38a', '#ffd06e', '#fff2b8', '#cdf2b0'];
    const tmp = new THREE.Color();
    for (let i = 0; i < count; i++) {
      let zone;
      const pick = this.random();
      if (pick < 0.34) zone = { x: GROVE.x + (this.random() - 0.5) * 3.4, z: GROVE.z + (this.random() - 0.5) * 3.4 };
      else if (pick < 0.62) zone = { x: POND.x - 0.4 + (this.random() - 0.5) * 3.2, z: POND.z + (this.random() - 0.5) * 2.8 };
      else if (pick < 0.82) zone = { x: OLD_OAK.x + (this.random() - 0.5) * 2.8, z: OLD_OAK.z + (this.random() - 0.5) * 2.8 };
      else zone = { x: VILLAGE.x + (this.random() - 0.5) * 4.2, z: VILLAGE.z + (this.random() - 0.5) * 3.4 };
      const y = terrainHeight(zone.x, zone.z) + 0.35 + this.random() * 1.9;
      positions[i * 3] = zone.x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = zone.z;
      tmp.set(palette[Math.floor(this.random() * palette.length)]);
      colors[i * 3] = tmp.r;
      colors[i * 3 + 1] = tmp.g;
      colors[i * 3 + 2] = tmp.b;
      sizes[i] = 0.045 + this.random() * 0.055;
      phases[i] = this.random() * TAU;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 2, 0), 14);

    this.fireflyMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      },
      vertexShader: /* glsl */ `
        attribute vec3 aColor;
        attribute float aSize;
        attribute float aPhase;
        uniform float uTime;
        uniform float uPixelRatio;
        varying vec3 vColor;
        varying float vGlow;
        void main() {
          vColor = aColor;
          float blink = pow(0.5 + 0.5 * sin(uTime * 1.45 + aPhase * 5.3), 4.0);
          vGlow = 0.25 + blink * 0.9;
          vec3 pos = position;
          pos.x += sin(uTime * 0.34 + aPhase * 4.0) * 0.7;
          pos.z += cos(uTime * 0.27 + aPhase * 3.1) * 0.6;
          pos.y += sin(uTime * 0.5 + aPhase * 5.0) * 0.26;
          vec4 mv = modelViewMatrix * vec4(pos, 1.0);
          gl_PointSize = aSize * uPixelRatio * (340.0 / max(1.0, -mv.z)) * (0.65 + blink * 0.6);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uOpacity;
        varying vec3 vColor;
        varying float vGlow;
        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          float core = smoothstep(0.5, 0.02, d);
          float halo = smoothstep(0.5, 0.2, d) * 0.3;
          float a = (core + halo) * vGlow * uOpacity;
          if (a < 0.004) discard;
          gl_FragColor = vec4(vColor * (1.0 + core * 0.6), a);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
    });
    const points = new THREE.Points(geo, this.fireflyMaterial);
    points.frustumCulled = false;
    points.renderOrder = 4;
    this.fireflyPoints = points;
    this.group.add(points);
  }

  buildPollen() {
    const count = this.lowPower ? 60 : 110;
    const positions = new Float32Array(count * 3);
    const phases = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const angle = this.random() * TAU;
      const r = Math.sqrt(this.random()) * 9.2;
      positions[i * 3] = Math.cos(angle) * r;
      positions[i * 3 + 2] = Math.sin(angle) * r;
      positions[i * 3 + 1] = terrainHeight(positions[i * 3], positions[i * 3 + 2]) + 0.3 + this.random() * 3.4;
      phases[i] = this.random() * TAU;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 2, 0), 14);
    this.pollenMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      },
      vertexShader: /* glsl */ `
        attribute float aPhase;
        uniform float uTime;
        uniform float uPixelRatio;
        varying float vFade;
        void main() {
          vec3 pos = position;
          pos.x += sin(uTime * 0.18 + aPhase * 3.4) * 1.1 + uTime * 0.04;
          pos.z += cos(uTime * 0.15 + aPhase * 2.9) * 0.9;
          pos.y += sin(uTime * 0.22 + aPhase * 4.1) * 0.4;
          vFade = 0.5 + 0.5 * sin(uTime * 0.7 + aPhase * 6.0);
          vec4 mv = modelViewMatrix * vec4(pos, 1.0);
          gl_PointSize = (0.028 + vFade * 0.03) * uPixelRatio * (320.0 / max(1.0, -mv.z));
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uOpacity;
        varying float vFade;
        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          float a = smoothstep(0.5, 0.0, d) * vFade * uOpacity;
          if (a < 0.004) discard;
          gl_FragColor = vec4(1.0, 0.96, 0.82, a);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
    });
    const points = new THREE.Points(geo, this.pollenMaterial);
    points.frustumCulled = false;
    this.pollen = points;
    this.group.add(points);
  }

  setPixelRatio(ratio) {
    this.fireflyMaterial.uniforms.uPixelRatio.value = ratio;
    this.pollenMaterial.uniforms.uPixelRatio.value = ratio;
  }

  update(dt, time, state = {}) {
    const {
      night = 0,
      daylight = 1,
      rain = 0,
      snow = 0,
      wind = 0.4,
    } = state;
    this.time = time;
    const visibleSky = clamp(1 - rain * 0.75 - snow * 0.5, 0, 1);
    // Swifts shelter the moment the weather turns. Gating on both rain and
    // snow keeps them out of every wet or white sky, not just the dark ones.
    const drySky = rain < 0.05 && snow < 0.05;
    this.birdGroup.visible = daylight > 0.18 && drySky;
    for (const entry of this.birds) {
      entry.bird.update(time + entry.lane * 0.12);
    }

    const butterflyVisible = daylight > 0.3 && rain < 0.35 && snow < 0.3;
    this.butterflyGroup.visible = butterflyVisible;
    if (butterflyVisible) {
      for (const b of this.butterflies) {
        b.angle += dt * b.speed * (0.7 + wind * 0.4);
        const x = b.zone.x + Math.cos(b.angle) * b.radius;
        const z = b.zone.z + Math.sin(b.angle * 1.13 + 0.6) * b.radius * 0.8;
        const y = terrainHeight(x, z) + b.height + Math.sin(time * 1.7 + b.phase) * 0.24;
        const dx = -Math.sin(b.angle) * b.radius;
        const dz = Math.cos(b.angle * 1.13 + 0.6) * b.radius * 0.8 * 1.13;
        b.group.position.set(x, y, z);
        b.group.rotation.y = Math.atan2(dx, dz);
        const flap = Math.sin(time * b.flap + b.phase) * 0.95;
        b.wings[0].pivot.rotation.z = flap;
        b.wings[1].pivot.rotation.z = -flap;
        b.group.rotation.z = Math.sin(time * 2.1 + b.phase) * 0.12;
      }
    }

    this.fireflyMaterial.uniforms.uTime.value = time;
    this.fireflyMaterial.uniforms.uOpacity.value = night * visibleSky;
    this.fireflyPoints.visible = night > 0.03;

    this.pollenMaterial.uniforms.uTime.value = time;
    this.pollenMaterial.uniforms.uOpacity.value = clamp(daylight - rain * 0.6 - snow * 0.7, 0, 1) * 0.55;
    this.pollen.visible = daylight > 0.2 && rain < 0.5 && snow < 0.4;
  }
}
