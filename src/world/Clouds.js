import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { mulberry32, clamp, smoothstep, TAU } from '../utils/math.js';

function colorGeometry(geo, color) {
  const colors = new Float32Array(geo.attributes.position.count * 3);
  for (let i = 0; i < geo.attributes.position.count; i++) {
    colors[i * 3] = color.r;
    colors[i * 3 + 1] = color.g;
    colors[i * 3 + 2] = color.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return geo;
}

export class Clouds {
  constructor({ lowPower = false } = {}) {
    this.group = new THREE.Group();
    this.group.name = 'clouds';
    this.lowPower = lowPower;
    this.clouds = [];
    this.raycastMeshes = [];
    this.random = mulberry32(8771);
    this.material = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.96,
      metalness: 0,
      flatShading: false,
      emissive: new THREE.Color('#e7eef1'),
      emissiveIntensity: 0.38,
    });
    this.buildClouds();
  }

  makeCloudGeometry(scale, seed) {
    const random = mulberry32(seed);
    const blobs = [];
    const count = this.lowPower ? 5 : 7 + Math.floor(random() * 3);
    const top = new THREE.Color('#ffffff');
    const bottom = new THREE.Color('#e2e9ed');
    for (let i = 0; i < count; i++) {
      const a = random() * TAU;
      const distance = i === 0 ? 0 : Math.sqrt(random()) * 1.65;
      const radius = (0.75 + random() * 0.7) * (i === 0 ? 1.2 : 1);
      const px = Math.cos(a) * distance;
      const pz = Math.sin(a) * distance * 0.65;
      const py = (i === 0 ? 0.15 : random() * 0.55) + 0.2;
      const geo = new THREE.IcosahedronGeometry(radius, 1);
      geo.scale(1.15, 0.74, 0.95);
      geo.translate(px, py, pz);
      const heightFactor = clamp((py + radius * 0.5) / 1.4, 0, 1);
      const color = bottom.clone().lerp(top, smoothstep(0.0, 0.95, heightFactor));
      color.offsetHSL(0, 0, (random() - 0.5) * 0.02);
      colorGeometry(geo, color);
      blobs.push(geo);
    }
    // A pair of smaller puffs riding on top.
    for (let i = 0; i < (this.lowPower ? 1 : 2); i++) {
      const radius = 0.5 + random() * 0.35;
      const geo = new THREE.IcosahedronGeometry(radius, 1);
      geo.scale(1.1, 0.7, 0.9);
      geo.translate((random() - 0.5) * 2.1, 0.75 + random() * 0.25, (random() - 0.5) * 0.8);
      colorGeometry(geo, new THREE.Color('#fbfdff'));
      blobs.push(geo);
    }
    const merged = mergeGeometries(blobs, false);
    blobs.forEach((g) => g.dispose());
    merged.scale(scale, scale, scale);
    return merged;
  }

  createCloud(x, y, z, scale, seed, driftX, driftZ) {
    const group = new THREE.Group();
    const geo = this.makeCloudGeometry(scale, seed);
    const mesh = new THREE.Mesh(geo, this.material);
    mesh.castShadow = true;
    mesh.receiveShadow = false;
    group.add(mesh);
    group.position.set(x, y, z);
    group.userData = {
      baseY: y,
      initialX: x,
      initialZ: z,
      phase: this.random() * TAU,
      driftX,
      driftZ,
      dragging: false,
      seed,
      nudge: 0,
    };
    mesh.userData.cloud = group;
    this.raycastMeshes.push(mesh);
    this.group.add(group);
    this.clouds.push(group);
    return group;
  }

  buildClouds() {
    const specs = [
      { x: 2, y: 8.8, z: -31, s: 1.25, dx: 0.15, dz: -0.06 },
      { x: -17, y: 7.6, z: -30, s: 1.1, dx: 0.09, dz: 0.12 },
      { x: 17, y: 8.2, z: -30, s: 1.0, dx: -0.08, dz: 0.14 },
      { x: -30, y: 4.6, z: -6, s: 0.9, dx: -0.12, dz: -0.07 },
      { x: 32, y: 6.2, z: -8, s: 0.9, dx: 0.11, dz: 0.06 },
      { x: 9, y: 14.5, z: 18, s: 0.75, dx: 0.055, dz: -0.1 },
      { x: -10, y: 15.8, z: 22, s: 0.7, dx: -0.07, dz: 0.09 },
      { x: 25, y: 12.2, z: -25, s: 0.8, dx: 0.12, dz: 0.035 },
    ];
    specs.forEach((s, i) => {
      this.createCloud(s.x, s.y, s.z, s.s, 300 + i * 73, s.dx, s.dz);
    });
  }

  setDragging(cloud, dragging) {
    cloud.userData.dragging = dragging;
  }

  nudge(cloud) {
    cloud.userData.nudge = 1;
  }

  reset() {
    for (const cloud of this.clouds) {
      cloud.position.set(
        cloud.userData.initialX,
        cloud.userData.baseY,
        cloud.userData.initialZ
      );
      cloud.userData.dragging = false;
      cloud.userData.nudge = 0;
    }
  }

  update(dt, time, state) {
    const wind = state ? state.wind : 0.4;
    const cloudiness = state ? state.cloud : 0.05;
    const night = state ? state.night : 0;
    const timeOfDay = state ? state.time : 15;

    const warm = smoothstep(15.8, 17.6, timeOfDay) * (1 - smoothstep(18.7, 20.2, timeOfDay));
    const tint = new THREE.Color('#ffffff')
      .lerp(new THREE.Color('#c3cbd1'), clamp(cloudiness * 0.7, 0, 0.7))
      .lerp(new THREE.Color('#ffd7b0'), warm * 0.26)
      .lerp(new THREE.Color('#7086a6'), night * 0.62)
      .multiplyScalar(1 - night * 0.7);
    this.material.color.copy(tint);
    this.material.emissive.set('#dfe9ec').lerp(new THREE.Color('#44506a'), night);
    this.material.emissiveIntensity = 0.3 * (1 - night * 0.9) + (state ? state.flash * 0.5 : 0);

    for (const cloud of this.clouds) {
      const d = cloud.userData;
      if (!d.dragging) {
        cloud.position.x += d.driftX * dt * (0.55 + wind * 1.1);
        cloud.position.z += d.driftZ * dt * (0.55 + wind * 1.1);
        const r = Math.hypot(cloud.position.x, cloud.position.z);
        if (r > 27) {
          d.driftX *= -1;
          d.driftZ *= -1;
        }
        d.nudge = Math.max(0, d.nudge - dt * 2.2);
      }
      const bob = Math.sin(time * 0.22 + d.phase) * 0.22 + Math.sin(time * 0.53 + d.phase * 1.7) * 0.08;
      cloud.position.y = d.baseY + bob + d.nudge * 0.18;
    }
  }
}
