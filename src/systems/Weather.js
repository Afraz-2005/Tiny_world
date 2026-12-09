import * as THREE from 'three';
import { terrainHeight } from '../world/heightfield.js';
import { softDotTexture } from '../utils/textures.js';
import { clamp, mulberry32, TAU } from '../utils/math.js';

export class Weather {
  constructor({ scene, lowPower = false, onFlash } = {}) {
    this.scene = scene;
    this.lowPower = lowPower;
    this.onFlash = onFlash;
    this.random = mulberry32(55021);
    this.rainGroup = new THREE.Group();
    this.snowGroup = new THREE.Group();
    this.scene.add(this.rainGroup, this.snowGroup);
    this.rainAmount = 0;
    this.snowAmount = 0;
    this.stormAmount = 0;
    this.lightningTimer = 4;
    this.flashProgress = -1;
    this.rainDrops = [];
    this.snowFlakes = [];
    this.buildRain();
    this.buildSnow();
    this.buildLightning();
  }

  buildRain() {
    const count = this.lowPower ? 700 : 1500;
    const positions = new Float32Array(count * 6);
    const colors = new Float32Array(count * 6);
    const material = new THREE.LineBasicMaterial({
      color: '#cfe4f0',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const lines = new THREE.LineSegments(geo, material);
    lines.frustumCulled = false;
    this.rainGroup.add(lines);
    this.rainLines = lines;
    this.rainMaterial = material;
    this.rainPositions = positions;

    for (let i = 0; i < count; i++) {
      const drop = this.makeDrop();
      drop.ground = this.groundAt(drop.x, drop.z);
      this.positionDrop(drop, 0);
      this.rainDrops.push(drop);
      const c = 0.7 + this.random() * 0.3;
      colors[i * 6] = c * 0.8;
      colors[i * 6 + 1] = c * 0.9;
      colors[i * 6 + 2] = c;
      colors[i * 6 + 3] = c * 0.8;
      colors[i * 6 + 4] = c * 0.9;
      colors[i * 6 + 5] = c;
    }
    geo.attributes.color.needsUpdate = true;
  }

  makeDrop() {
    const angle = this.random() * TAU;
    const radius = Math.sqrt(this.random()) * 14;
    return {
      x: Math.cos(angle) * radius,
      y: 4 + this.random() * 18,
      z: Math.sin(angle) * radius,
      speed: 14 + this.random() * 9,
      length: 0.28 + this.random() * 0.42,
      ground: -2,
      drift: (this.random() - 0.5) * 0.8,
    };
  }

  groundAt(x, z) {
    if (Math.hypot(x, z) < 9.4) return terrainHeight(x, z);
    return -2.5;
  }

  resetDrop(drop) {
    const angle = this.random() * TAU;
    const radius = Math.sqrt(this.random()) * 14;
    drop.x = Math.cos(angle) * radius;
    drop.z = Math.sin(angle) * radius;
    drop.y = 9 + this.random() * 14;
    drop.ground = this.groundAt(drop.x, drop.z);
  }

  positionDrop(drop, index, wind = 0.4) {
    const i = index * 6;
    const slantX = drop.drift * 0.035 + wind * 0.06;
    const slantZ = wind * 0.025;
    this.rainPositions[i] = drop.x;
    this.rainPositions[i + 1] = drop.y;
    this.rainPositions[i + 2] = drop.z;
    this.rainPositions[i + 3] = drop.x + slantX * drop.length * 4;
    this.rainPositions[i + 4] = drop.y - drop.length;
    this.rainPositions[i + 5] = drop.z + slantZ * drop.length * 4;
  }

  buildSnow() {
    const count = this.lowPower ? 600 : 1200;
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const phases = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const angle = this.random() * TAU;
      const radius = Math.sqrt(this.random()) * 13;
      const flake = {
        x: Math.cos(angle) * radius,
        y: 2 + this.random() * 16,
        z: Math.sin(angle) * radius,
        speed: 0.8 + this.random() * 1.4,
        sway: 0.2 + this.random() * 0.5,
        phase: this.random() * TAU,
      };
      this.snowFlakes.push(flake);
      positions[i * 3] = flake.x;
      positions[i * 3 + 1] = flake.y;
      positions[i * 3 + 2] = flake.z;
      sizes[i] = 0.06 + this.random() * 0.1;
      phases[i] = flake.phase;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const material = new THREE.PointsMaterial({
      map: softDotTexture(),
      color: '#f4f8ff',
      size: 0.15,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      sizeAttenuation: true,
      blending: THREE.NormalBlending,
    });
    const points = new THREE.Points(geo, material);
    points.frustumCulled = false;
    this.snowGroup.add(points);
    this.snowPoints = points;
    this.snowMaterial = material;
    this.snowPositions = positions;
  }

  buildLightning() {
    this.flashLight = new THREE.DirectionalLight('#dce9ff', 0);
    this.flashLight.position.set(-16, 26, 10);
    this.flashLight.target.position.set(0, 1, 0);
    this.scene.add(this.flashLight, this.flashLight.target);

    this.bolt = new THREE.Group();
    this.bolt.visible = false;
    this.boltLines = [];
    for (let k = 0; k < 3; k++) {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(30 * 3), 3));
      const mat = new THREE.LineBasicMaterial({
        color: '#eaf4ff',
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        fog: false,
      });
      const line = new THREE.Line(geo, mat);
      line.frustumCulled = false;
      this.boltLines.push(line);
      this.bolt.add(line);
    }
    this.scene.add(this.bolt);
  }

  makeBolt() {
    const angle = this.random() * TAU;
    const radius = 26 + this.random() * 18;
    const bx = Math.cos(angle) * radius;
    const bz = Math.sin(angle) * radius;
    for (let k = 0; k < this.boltLines.length; k++) {
      const positions = this.boltLines[k].geometry.attributes.position.array;
      const segments = 9 + k * 2;
      let x = bx;
      let z = bz;
      let y = 30 + this.random() * 8;
      for (let i = 0; i <= segments && i < 30; i++) {
        const t = i / segments;
        x += (this.random() - 0.5) * (i === 0 ? 0.2 : 3.2) + (k - 1) * 0.06;
        z += (this.random() - 0.5) * 2.4;
        y -= (18 + this.random() * 6) / segments;
        positions[i * 3] = x;
        positions[i * 3 + 1] = y;
        positions[i * 3 + 2] = z;
        if (i === segments) {
          for (let j = i + 1; j < 30; j++) {
            positions[j * 3] = x;
            positions[j * 3 + 1] = y;
            positions[j * 3 + 2] = z;
          }
        }
      }
      this.boltLines[k].geometry.attributes.position.needsUpdate = true;
      this.boltLines[k].geometry.setDrawRange(0, segments + 1);
    }
    this.flashLight.position.set(bx * 0.7, 22, bz * 0.7);
    this.flashLight.target.position.set(0, 1, 0);
    this.flashLight.target.updateMatrixWorld();
  }

  triggerLightning() {
    this.makeBolt();
    this.flashProgress = 0;
    this.bolt.visible = true;
    if (this.onFlash) this.onFlash(0.9);
  }

  update(dt, time, state) {
    this.rainAmount = state.rain;
    this.snowAmount = state.snow;
    this.stormAmount = state.storm;
    const wind = state.wind;

    const rainVisible = this.rainAmount > 0.015;
    this.rainGroup.visible = rainVisible;
    this.rainLines.material.opacity = clamp(this.rainAmount, 0, 1) * 0.48;
    if (rainVisible) {
      const activeCount = Math.floor(this.rainDrops.length * clamp(this.rainAmount, 0, 1));
      this.rainLines.geometry.setDrawRange(0, activeCount * 2);
      for (let i = 0; i < activeCount; i++) {
        const drop = this.rainDrops[i];
        drop.y -= drop.speed * dt;
        drop.x += drop.drift * dt + wind * dt * 0.8;
        drop.z += wind * dt * 0.25;
        if (drop.y < drop.ground) {
          this.resetDrop(drop);
        }
        this.positionDrop(drop, i, wind);
      }
      this.rainLines.geometry.attributes.position.needsUpdate = true;
    }

    const snowVisible = this.snowAmount > 0.015;
    this.snowGroup.visible = snowVisible;
    this.snowMaterial.opacity = clamp(this.snowAmount, 0, 1) * 0.85;
    this.snowMaterial.size = 0.13 + this.snowAmount * 0.05;
    if (snowVisible) {
      const active = Math.floor(this.snowFlakes.length * clamp(this.snowAmount, 0, 1));
      this.snowPoints.geometry.setDrawRange(0, active);
      for (let i = 0; i < active; i++) {
        const flake = this.snowFlakes[i];
        flake.y -= flake.speed * dt;
        flake.x += Math.sin(time * flake.sway + flake.phase) * dt * 0.22 + wind * dt * 0.25;
        flake.z += Math.cos(time * flake.sway * 0.8 + flake.phase) * dt * 0.15;
        const radius = Math.hypot(flake.x, flake.z);
        if (radius > 13) {
          flake.x *= 0.96;
          flake.z *= 0.96;
        }
        if (flake.y < 0.4) {
          const angle = this.random() * TAU;
          const r = Math.sqrt(this.random()) * 13;
          flake.x = Math.cos(angle) * r;
          flake.z = Math.sin(angle) * r;
          flake.y = 12 + this.random() * 8;
        }
        this.snowPositions[i * 3] = flake.x;
        this.snowPositions[i * 3 + 1] = flake.y;
        this.snowPositions[i * 3 + 2] = flake.z;
      }
      this.snowPoints.geometry.attributes.position.needsUpdate = true;
    }

    // Lightning.
    if (this.flashProgress >= 0) {
      this.flashProgress += dt / 0.7;
      const p = this.flashProgress;
      const flicker = Math.max(0, Math.sin(p * Math.PI * 4)) * Math.max(0, 1 - p);
      this.flashLight.intensity = flicker * 7.5;
      for (const line of this.boltLines) {
        line.material.opacity = Math.max(0, 1 - p) * (0.35 + flicker * 0.65);
      }
      if (p >= 1) {
        this.flashProgress = -1;
        this.bolt.visible = false;
        this.flashLight.intensity = 0;
      }
    } else if (this.stormAmount > 0.35) {
      this.lightningTimer -= dt;
      if (this.lightningTimer <= 0) {
        this.triggerLightning();
        this.lightningTimer = 4.2 + this.random() * 7;
      }
    } else {
      this.lightningTimer = 3 + this.random() * 4;
    }
  }

  reset() {
    this.flashProgress = -1;
    this.bolt.visible = false;
    this.flashLight.intensity = 0;
    this.rainAmount = 0;
    this.snowAmount = 0;
    this.lightningTimer = 5;
    this.rainGroup.visible = false;
    this.snowGroup.visible = false;
  }
}
