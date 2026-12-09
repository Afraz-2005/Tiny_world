import * as THREE from 'three';
import { softDotTexture } from '../utils/textures.js';
import { clamp, easeOutCubic, mulberry32 } from '../utils/math.js';

const PARTICLE_VERT = /* glsl */ `
  attribute float aSize;
  attribute float aAlpha;
  attribute vec3 aColor;
  uniform float uPixelRatio;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = aColor;
    vAlpha = aAlpha;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * uPixelRatio * (300.0 / max(1.0, -mv.z));
    gl_Position = projectionMatrix * mv;
  }
`;

const PARTICLE_FRAG = /* glsl */ `
  uniform sampler2D uMap;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec4 tex = texture2D(uMap, gl_PointCoord);
    float alpha = tex.a * vAlpha;
    if (alpha < 0.004) discard;
    gl_FragColor = vec4(vColor * tex.rgb, alpha);
  }
`;

class ParticlePool {
  constructor({ scene, capacity, blending, pixelRatio, sizeScale = 1 }) {
    this.capacity = capacity;
    this.cursor = 0;
    this.sizeScale = sizeScale;
    this.positions = new Float32Array(capacity * 3);
    this.colors = new Float32Array(capacity * 3);
    this.sizes = new Float32Array(capacity);
    this.alphas = new Float32Array(capacity);
    this.velocities = new Float32Array(capacity * 3);
    this.life = new Float32Array(capacity);
    this.maxLife = new Float32Array(capacity);
    this.baseSize = new Float32Array(capacity);
    this.gravity = new Float32Array(capacity);
    this.drag = new Float32Array(capacity);
    this.phase = new Float32Array(capacity);
    this.active = new Uint8Array(capacity);

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));
    geo.setAttribute('aColor', new THREE.BufferAttribute(this.colors, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(this.sizes, 1));
    geo.setAttribute('aAlpha', new THREE.BufferAttribute(this.alphas, 1));
    geo.setDrawRange(0, capacity);
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 4, 0), 40);

    this.material = new THREE.ShaderMaterial({
      uniforms: {
        uMap: { value: softDotTexture() },
        uPixelRatio: { value: pixelRatio },
      },
      vertexShader: PARTICLE_VERT,
      fragmentShader: PARTICLE_FRAG,
      transparent: true,
      depthWrite: false,
      blending,
      toneMapped: false,
    });

    this.geometry = geo;
    this.points = new THREE.Points(geo, this.material);
    this.points.frustumCulled = false;
    this.points.renderOrder = 6;
    scene.add(this.points);
  }

  setPixelRatio(ratio) {
    this.material.uniforms.uPixelRatio.value = ratio;
  }

  spawn({ x, y, z, vx = 0, vy = 0, vz = 0, color, size = 0.16, life = 0.9, gravity = -1.6, drag = 1.6, alpha = 1 }) {
    let index = -1;
    for (let i = 0; i < this.capacity; i++) {
      const probe = (this.cursor + i) % this.capacity;
      if (!this.active[probe]) {
        index = probe;
        break;
      }
    }
    if (index < 0) {
      index = this.cursor;
    }
    this.cursor = (index + 1) % this.capacity;

    this.active[index] = 1;
    this.positions[index * 3] = x;
    this.positions[index * 3 + 1] = y;
    this.positions[index * 3 + 2] = z;
    this.velocities[index * 3] = vx;
    this.velocities[index * 3 + 1] = vy;
    this.velocities[index * 3 + 2] = vz;
    this.colors[index * 3] = color.r;
    this.colors[index * 3 + 1] = color.g;
    this.colors[index * 3 + 2] = color.b;
    this.baseSize[index] = size * this.sizeScale;
    this.sizes[index] = this.baseSize[index];
    this.alphas[index] = alpha;
    this.life[index] = 0;
    this.maxLife[index] = life;
    this.gravity[index] = gravity;
    this.drag[index] = drag;
    this.phase[index] = Math.random() * Math.PI * 2;
  }

  update(dt) {
    let dirty = false;
    for (let i = 0; i < this.capacity; i++) {
      if (!this.active[i]) continue;
      dirty = true;
      this.life[i] += dt;
      const t = this.life[i] / this.maxLife[i];
      if (t >= 1) {
        this.active[i] = 0;
        this.alphas[i] = 0;
        this.sizes[i] = 0;
        continue;
      }
      const damp = Math.exp(-this.drag[i] * dt);
      this.velocities[i * 3] *= damp;
      this.velocities[i * 3 + 1] = this.velocities[i * 3 + 1] * damp + this.gravity[i] * dt;
      this.velocities[i * 3 + 2] *= damp;
      this.positions[i * 3] += this.velocities[i * 3] * dt;
      this.positions[i * 3 + 1] += this.velocities[i * 3 + 1] * dt;
      this.positions[i * 3 + 2] += this.velocities[i * 3 + 2] * dt;

      const fade = 1 - easeOutCubic(clamp(t, 0, 1));
      this.alphas[i] = fade;
      const pop = Math.sin(Math.min(1, t * 2.4) * Math.PI * 0.5);
      this.sizes[i] = this.baseSize[i] * (0.55 + pop * 0.75);
    }
    if (dirty) {
      this.geometry.attributes.position.needsUpdate = true;
      this.geometry.attributes.aColor.needsUpdate = true;
      this.geometry.attributes.aSize.needsUpdate = true;
      this.geometry.attributes.aAlpha.needsUpdate = true;
    }
  }
}

export class Effects {
  constructor({ scene, lowPower = false } = {}) {
    this.scene = scene;
    this.lowPower = lowPower;
    this.random = mulberry32(91833);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.magic = new ParticlePool({
      scene,
      capacity: lowPower ? 180 : 360,
      blending: THREE.AdditiveBlending,
      pixelRatio: dpr,
      sizeScale: 1,
    });
    this.soft = new ParticlePool({
      scene,
      capacity: lowPower ? 120 : 220,
      blending: THREE.NormalBlending,
      pixelRatio: dpr,
      sizeScale: 1,
    });
    this.collectBursts = [];
  }

  setPixelRatio(ratio) {
    this.magic.setPixelRatio(ratio);
    this.soft.setPixelRatio(ratio);
  }

  burst(position, color = '#ffd98f', count = 26, speed = 2.2) {
    const base = new THREE.Color(color);
    const tmp = new THREE.Color();
    for (let i = 0; i < count; i++) {
      const angle = this.random() * Math.PI * 2;
      const elevation = this.random() * Math.PI * 0.62;
      const v = speed * (0.35 + this.random() * 0.95);
      tmp.copy(base).offsetHSL((this.random() - 0.5) * 0.07, 0, (this.random() - 0.5) * 0.12);
      this.magic.spawn({
        x: position.x + (this.random() - 0.5) * 0.12,
        y: position.y + (this.random() - 0.5) * 0.12,
        z: position.z + (this.random() - 0.5) * 0.12,
        vx: Math.cos(angle) * Math.cos(elevation) * v,
        vy: Math.sin(elevation) * v + 0.7,
        vz: Math.sin(angle) * Math.cos(elevation) * v,
        color: tmp,
        size: 0.15 + this.random() * 0.2,
        life: 0.75 + this.random() * 0.9,
        gravity: -2.1,
        drag: 2.4,
      });
    }
  }

  sparkle(position, color = '#eaf6ff', count = 8) {
    const base = new THREE.Color(color);
    for (let i = 0; i < count; i++) {
      this.magic.spawn({
        x: position.x + (this.random() - 0.5) * 0.4,
        y: position.y + (this.random() - 0.5) * 0.4,
        z: position.z + (this.random() - 0.5) * 0.4,
        vx: (this.random() - 0.5) * 0.3,
        vy: 0.3 + this.random() * 0.5,
        vz: (this.random() - 0.5) * 0.3,
        color: base,
        size: 0.05 + this.random() * 0.07,
        life: 0.6 + this.random() * 0.7,
        gravity: 0.2,
        drag: 0.6,
      });
    }
  }

  plantPuff(position, color = '#b99f78', count = 14) {
    const base = new THREE.Color(color);
    const tmp = new THREE.Color();
    for (let i = 0; i < count; i++) {
      const angle = this.random() * Math.PI * 2;
      tmp.copy(base).offsetHSL(0, 0, (this.random() - 0.5) * 0.1);
      this.soft.spawn({
        x: position.x + (this.random() - 0.5) * 0.18,
        y: position.y + 0.04,
        z: position.z + (this.random() - 0.5) * 0.18,
        vx: Math.cos(angle) * (0.25 + this.random() * 0.5),
        vy: 0.3 + this.random() * 0.55,
        vz: Math.sin(angle) * (0.25 + this.random() * 0.5),
        color: tmp,
        size: 0.1 + this.random() * 0.14,
        life: 0.55 + this.random() * 0.5,
        gravity: -0.6,
        drag: 2.6,
        alpha: 0.6,
      });
    }
  }

  smokeWisp(position, color = '#d8d4ca', count = 4) {
    const base = new THREE.Color(color);
    for (let i = 0; i < count; i++) {
      this.soft.spawn({
        x: position.x + (this.random() - 0.5) * 0.1,
        y: position.y,
        z: position.z + (this.random() - 0.5) * 0.1,
        vx: (this.random() - 0.5) * 0.08,
        vy: 0.24 + this.random() * 0.2,
        vz: (this.random() - 0.5) * 0.08,
        color: base,
        size: 0.18 + this.random() * 0.18,
        life: 1.2 + this.random() * 0.8,
        gravity: 0.04,
        drag: 0.5,
        alpha: 0.22,
      });
    }
  }

  fireflyFlourish(position) {
    const colors = ['#ffd76e', '#fff3b8', '#ffe6a1'];
    for (let i = 0; i < 34; i++) {
      const angle = this.random() * Math.PI * 2;
      const r = this.random() * 3.2;
      this.magic.spawn({
        x: position.x + Math.cos(angle) * r,
        y: position.y + 0.5 + this.random() * 2.2,
        z: position.z + Math.sin(angle) * r,
        vx: Math.cos(angle) * 0.2,
        vy: 0.35 + this.random() * 0.4,
        vz: Math.sin(angle) * 0.2,
        color: new THREE.Color(colors[i % colors.length]),
        size: 0.07 + this.random() * 0.08,
        life: 2.2 + this.random() * 1.6,
        gravity: 0.02,
        drag: 0.25,
      });
    }
  }

  update(dt) {
    this.magic.update(dt);
    this.soft.update(dt);
  }
}
