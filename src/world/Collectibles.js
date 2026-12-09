import * as THREE from 'three';
import {
  ISLAND,
  OLD_OAK,
  POND,
  VILLAGE,
  WATERFALL_TOP,
  WATERFALL_DIR,
  GROVE,
  TAU_CONST,
} from './Layout.js';
import { terrainHeight } from './heightfield.js';
import { glowTexture } from '../utils/textures.js';
import { clamp, easeOutCubic, mulberry32, TAU } from '../utils/math.js';

const ITEMS = [
  {
    id: 'acorn',
    name: 'Golden Acorn',
    clue: 'The old oak keeps a secret in its roots.',
    found: 'The Golden Acorn hums with autumn warmth.',
    color: '#f1c45c',
    icon: 'acorn',
  },
  {
    id: 'star',
    name: 'Star Shard',
    clue: 'A splinter of sky rests on a wandering stone.',
    found: 'The Star Shard is cold, and faintly singing.',
    color: '#9edcff',
    icon: 'star',
  },
  {
    id: 'moonstone',
    name: 'Moonstone',
    clue: 'Look where the water leaps and never lands.',
    found: 'The Moonstone glows like a swallowed moon.',
    color: '#a9c9ff',
    icon: 'moon',
  },
  {
    id: 'bell',
    name: 'Brass Bell',
    clue: 'A little bell is tied near the old pier.',
    found: 'The Brass Bell rings, though nothing touched it.',
    color: '#e6b764',
    icon: 'bell',
  },
  {
    id: 'mushroom',
    name: 'Dream Mushroom',
    clue: 'It glows where the grove grows quiet.',
    found: 'The Dream Mushroom smells of rain and honey.',
    color: '#c69cf0',
    icon: 'mushroom',
  },
];

function createGlow(color, scale = 1) {
  const mat = new THREE.SpriteMaterial({
    map: glowTexture(),
    color,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.setScalar(scale);
  return sprite;
}

export class Collectibles {
  constructor({ scene, island, onCollect, onAllFound } = {}) {
    this.group = new THREE.Group();
    this.group.name = 'collectibles';
    scene.add(this.group);
    this.scene = scene;
    this.island = island;
    this.items = [];
    this.byId = {};
    this.raycastMeshes = [];
    this.hovered = null;
    this.foundCount = 0;
    this.onCollect = onCollect;
    this.onAllFound = onAllFound;
    this.random = mulberry32(717171);
    this.build();
  }

  getData() {
    return ITEMS;
  }

  addItem(def, group, basePos, parent) {
    group.position.copy(basePos);
    parent.add(group);
    const halo = createGlow(def.color, 1.15);
    group.add(halo);
    const hit = new THREE.Mesh(
      new THREE.SphereGeometry(0.5, 8, 6),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false })
    );
    hit.userData.collectibleId = def.id;
    group.add(hit);
    this.raycastMeshes.push(hit);

    const item = {
      ...def,
      group,
      halo,
      hit,
      basePos: basePos.clone(),
      baseParent: parent,
      found: false,
      collecting: -1,
      hover: 0,
      spin: this.random() * TAU,
      bobPhase: this.random() * TAU,
      worldPosition: new THREE.Vector3(),
    };
    this.items.push(item);
    this.byId[def.id] = item;
  }

  build() {
    this.buildAcorn();
    this.buildStar();
    this.buildMoonstone();
    this.buildBell();
    this.buildMushroom();
  }

  buildAcorn() {
    const group = new THREE.Group();
    const gold = new THREE.MeshStandardMaterial({
      color: '#e9b955',
      emissive: new THREE.Color('#b47922'),
      emissiveIntensity: 0.55,
      roughness: 0.3,
      metalness: 0.45,
    });
    const capMat = new THREE.MeshStandardMaterial({
      color: '#b27a3b',
      roughness: 0.55,
      metalness: 0.2,
    });
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 10), gold);
    body.scale.set(1, 1.18, 1);
    body.position.y = 0.17;
    group.add(body);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.165, 12, 6, 0, TAU, 0, Math.PI * 0.55), capMat);
    cap.position.y = 0.24;
    group.add(cap);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.025, 0.11, 5), capMat);
    stem.position.y = 0.37;
    group.add(stem);
    group.traverse((o) => {
      if (o.isMesh) o.castShadow = true;
    });
    const x = OLD_OAK.x + 1.25;
    const z = OLD_OAK.z + 0.75;
    const base = new THREE.Vector3(x, terrainHeight(x, z) + 0.12, z);
    this.addItem(ITEMS[0], group, base, this.group);
  }

  buildStar() {
    const group = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({
      color: '#c7efff',
      emissive: new THREE.Color('#67bde0'),
      emissiveIntensity: 1.35,
      roughness: 0.15,
      metalness: 0.2,
      flatShading: true,
    });
    const shard = new THREE.Mesh(new THREE.OctahedronGeometry(0.18, 0), mat);
    shard.scale.set(0.72, 1.5, 0.72);
    group.add(shard);
    const inner = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.1, 0),
      new THREE.MeshBasicMaterial({ color: '#e9fbff', transparent: true, opacity: 0.9 })
    );
    inner.scale.set(0.6, 1.3, 0.6);
    group.add(inner);
    const parent = this.island.getRelicParent();
    const base = new THREE.Vector3(0.78, 1.28, 0.52);
    this.addItem(ITEMS[1], group, base, parent);
  }

  buildMoonstone() {
    const group = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({
      color: '#b7d5ff',
      emissive: new THREE.Color('#5c88de'),
      emissiveIntensity: 0.9,
      roughness: 0.12,
      metalness: 0.15,
      transparent: true,
      opacity: 0.92,
    });
    const stone = new THREE.Mesh(new THREE.OctahedronGeometry(0.17, 1), mat);
    stone.scale.set(1, 1.25, 1);
    group.add(stone);
    const perpX = -WATERFALL_DIR.z;
    const perpZ = WATERFALL_DIR.x;
    const x = WATERFALL_TOP.x - WATERFALL_DIR.x * 1.25 + perpX * 1.1;
    const z = WATERFALL_TOP.z - WATERFALL_DIR.z * 1.25 + perpZ * 1.1;
    const base = new THREE.Vector3(x, terrainHeight(x, z) + 0.36, z);
    this.addItem(ITEMS[2], group, base, this.group);
  }

  buildBell() {
    const group = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({
      color: '#dca85a',
      emissive: new THREE.Color('#8a571f'),
      emissiveIntensity: 0.5,
      roughness: 0.28,
      metalness: 0.75,
    });
    const bell = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.14, 0.2, 12, 1, true), mat);
    bell.position.y = 0.18;
    group.add(bell);
    const top = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 6, 0, TAU, 0, Math.PI / 2), mat);
    top.position.y = 0.28;
    group.add(top);
    const clapper = new THREE.Mesh(new THREE.SphereGeometry(0.032, 6, 5), mat);
    clapper.position.y = 0.09;
    group.add(clapper);
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.012, 5, 12), mat);
    handle.position.y = 0.36;
    group.add(handle);
    group.traverse((o) => {
      if (o.isMesh) o.castShadow = true;
    });
    const toVillage = new THREE.Vector2(VILLAGE.x - POND.x, VILLAGE.z - POND.z).normalize();
    const perp = new THREE.Vector2(-toVillage.y, toVillage.x);
    const x = POND.x + toVillage.x * 2.02 + perp.x * 0.85;
    const z = POND.z + toVillage.y * 2.02 + perp.y * 0.85;
    const base = new THREE.Vector3(x, POND.waterY + 0.28, z);
    this.addItem(ITEMS[3], group, base, this.group);
  }

  buildMushroom() {
    const group = new THREE.Group();
    const stemMat = new THREE.MeshStandardMaterial({
      color: '#efe4f7',
      roughness: 0.85,
    });
    const capMat = new THREE.MeshStandardMaterial({
      color: '#b78ae8',
      emissive: new THREE.Color('#6e3fa9'),
      emissiveIntensity: 0.85,
      roughness: 0.6,
    });
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.08, 0.25, 7), stemMat);
    stem.position.y = 0.12;
    group.add(stem);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 7, 0, TAU, 0, Math.PI / 2), capMat);
    cap.position.y = 0.25;
    cap.scale.y = 0.65;
    group.add(cap);
    const dotMat = new THREE.MeshBasicMaterial({ color: '#efe2ff' });
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * TAU + 0.3;
      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.03, 5, 4), dotMat);
      dot.position.set(Math.cos(a) * 0.12, 0.28, Math.sin(a) * 0.12);
      group.add(dot);
    }
    group.traverse((o) => {
      if (o.isMesh) o.castShadow = true;
    });
    const x = GROVE.x - 0.4;
    const z = GROVE.z - 0.85;
    const base = new THREE.Vector3(x, terrainHeight(x, z) + 0.15, z);
    this.addItem(ITEMS[4], group, base, this.group);
  }

  setHovered(id) {
    this.hovered = id;
  }

  collect(id) {
    const item = this.byId[id];
    if (!item || item.found || item.collecting >= 0) return null;
    item.collecting = 0;
    item.found = true;
    item.collectingPos = new THREE.Vector3();
    item.group.getWorldPosition(item.collectingPos);
    this.foundCount++;
    if (this.onCollect) this.onCollect(item, item.collectingPos.clone());
    if (this.foundCount === ITEMS.length && this.onAllFound) {
      this.onAllFound();
    }
    return item;
  }

  reset() {
    this.foundCount = 0;
    for (const item of this.items) {
      item.found = false;
      item.collecting = -1;
      item.group.visible = true;
      item.group.scale.setScalar(1);
      item.group.position.copy(item.basePos);
      const parent = item.baseParent || this.group;
      if (item.group.parent !== parent) {
        parent.add(item.group);
      }
      item.halo.material.opacity = 0.55;
    }
  }

  update(dt, time, state) {
    const night = state ? state.night : 0;
    for (const item of this.items) {
      if (item.collecting >= 0) {
        item.collecting += dt / 0.55;
        const t = clamp(item.collecting, 0, 1);
        const s = 1 - easeOutCubic(t);
        item.group.scale.setScalar(Math.max(0.001, s));
        item.group.rotation.y += dt * 10;
        item.halo.material.opacity = (1 - t) * 0.95;
        if (t >= 1) {
          item.collecting = -1;
          item.group.visible = false;
        }
        continue;
      }
      if (item.found) continue;
      const hoverTarget = this.hovered === item.id ? 1 : 0;
      item.hover += (hoverTarget - item.hover) * Math.min(1, dt * 8);
      item.spin += dt * 0.55;
      if (item.baseParent === this.island.getRelicParent()) {
        item.group.position.set(
          item.basePos.x,
          item.basePos.y + Math.sin(time * 1.1 + item.bobPhase) * 0.06,
          item.basePos.z
        );
      } else {
        item.group.position.set(
          item.basePos.x,
          item.basePos.y + Math.sin(time * 1.2 + item.bobPhase) * 0.07,
          item.basePos.z
        );
      }
      item.group.rotation.y = item.spin;
      item.group.rotation.z = Math.sin(time * 0.8 + item.bobPhase) * 0.08;
      const pulse = 0.88 + Math.sin(time * 2.3 + item.bobPhase) * 0.12;
      const scale = (1 + item.hover * 0.2) * pulse;
      item.group.scale.setScalar(scale);
      item.halo.material.opacity = (0.4 + night * 0.28 + item.hover * 0.25) * pulse;
      const haloScale = (1.1 + item.hover * 0.35) * pulse;
      item.halo.scale.setScalar(haloScale);
    }
  }
}
