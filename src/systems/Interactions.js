import * as THREE from 'three';
import { clamp } from '../utils/math.js';

const CLOUD_DRAG_RADIUS = 33;

export class Interactions {
  constructor({
    engine,
    terrain,
    village,
    collectibles,
    clouds,
    vegetation,
    effects,
    isBlocked,
    onHouseClick,
    onCollect,
    onPlant,
    onBuild,
    onRemove,
    onCloudGrab,
    onTooltip,
    onPointerIdle,
    onHint,
  }) {
    this.engine = engine;
    this.terrain = terrain;
    this.village = village;
    this.collectibles = collectibles;
    this.clouds = clouds;
    this.vegetation = vegetation;
    this.effects = effects;
    this.isBlocked = isBlocked || (() => false);
    this.onHouseClick = onHouseClick;
    this.onCollect = onCollect;
    this.onPlant = onPlant;
    this.onBuild = onBuild || (() => {});
    this.onRemove = onRemove || (() => {});
    this.onCloudGrab = onCloudGrab;
    this.onTooltip = onTooltip || (() => {});
    this.onPointerIdle = onPointerIdle || (() => {});
    this.onHint = onHint || (() => {});

    this.raycaster = new THREE.Raycaster();
    this.raycaster.far = 220;
    this.pointer = new THREE.Vector2(0, 0);
    this.hasPointer = false;
    this.isTouch = false;
    this.pointerDown = null;
    this.draggedCloud = null;
    this.dragOffset = new THREE.Vector3();
    this.dragPlane = new THREE.Plane();
    this.dragPlanePoint = new THREE.Vector3();
    this.suppressClick = false;
    this.tool = 'explore';
    this.hovered = null;
    this.lastHoverAt = 0;
    this.hoverQueued = false;
    this.hintCooldown = 0;
    this.enabled = true;

    this.dom = engine.renderer.domElement;
    this.removeRing = new THREE.Mesh(
      new THREE.RingGeometry(0.92, 1.0, 48),
      new THREE.MeshBasicMaterial({
        color: '#ffb09a',
        transparent: true,
        opacity: 0.9,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    this.removeRing.rotation.x = -Math.PI / 2;
    this.removeRing.visible = false;
    this.removeRing.renderOrder = 8;
    this.removeRingRadius = 0.7;
    engine.scene.add(this.removeRing);

    this.bind();
  }

  bind() {
    this.dom.addEventListener('pointerdown', this.handlePointerDown, { passive: true });
    this.dom.addEventListener('pointermove', this.handlePointerMove, { passive: true });
    this.dom.addEventListener('pointerup', this.handlePointerUp, { passive: true });
    this.dom.addEventListener('pointercancel', this.handlePointerCancel, { passive: true });
    this.dom.addEventListener('pointerleave', this.handlePointerLeave, { passive: true });
    this.dom.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  setEnabled(on) {
    this.enabled = on;
    if (!on) {
      this.hideHover();
      this.dom.style.cursor = 'default';
    }
  }

  setTool(tool) {
    this.tool = tool;
    this.vegetation.hideGhosts();
    this.village.hideHouseGhost();
    this.hideRemoveRing();
    if (this.hovered && this.hovered.type === 'ground') {
      this.updateGhost(this.hovered.point, true);
    }
    this.dom.style.cursor = tool === 'explore' ? 'grab' : tool === 'remove' ? 'default' : 'crosshair';
  }

  updatePointer(event) {
    const rect = this.dom.getBoundingClientRect();
    this.pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    this.screenX = event.clientX;
    this.screenY = event.clientY;
  }

  raycast() {
    this.raycaster.setFromCamera(this.pointer, this.engine.camera);
    const ray = this.raycaster.ray;
    const hits = [];

    const collectibleHits = this.raycaster.intersectObjects(this.collectibles.raycastMeshes, false);
    if (collectibleHits.length) {
      hits.push({ type: 'collectible', distance: collectibleHits[0].distance, hit: collectibleHits[0] });
    }
    const houseHits = this.raycaster.intersectObjects(this.village.interactiveMeshes, false);
    if (houseHits.length) {
      hits.push({ type: 'house', distance: houseHits[0].distance, hit: houseHits[0] });
    }
    const cloudHits = this.raycaster.intersectObjects(this.clouds.raycastMeshes, false);
    if (cloudHits.length) {
      hits.push({ type: 'cloud', distance: cloudHits[0].distance, hit: cloudHits[0] });
    }
    const groundHits = this.raycaster.intersectObject(this.terrain.mesh, false);
    if (groundHits.length) {
      hits.push({ type: 'ground', distance: groundHits[0].distance, hit: groundHits[0] });
    }

    if (!hits.length) return null;
    hits.sort((a, b) => a.distance - b.distance);
    const first = hits[0];

    if (first.type === 'collectible') {
      const obj = first.hit.object;
      let node = obj;
      while (node && !node.userData.collectibleId) node = node.parent;
      if (!node) return null;
      return { type: 'collectible', id: node.userData.collectibleId, point: first.hit.point.clone(), distance: first.distance };
    }
    if (first.type === 'house') {
      const obj = first.hit.object;
      let node = obj;
      while (node && !node.userData.houseId) node = node.parent;
      if (!node) return null;
      return { type: 'house', id: node.userData.houseId, point: first.hit.point.clone(), distance: first.distance };
    }
    if (first.type === 'cloud') {
      const object = first.hit.object;
      return { type: 'cloud', object, cloud: object.userData.cloud, point: first.hit.point.clone(), distance: first.distance };
    }
    return {
      type: 'ground',
      point: first.hit.point.clone(),
      distance: first.distance,
      object: first.hit.object,
    };
  }

  handlePointerDown = (event) => {
    if (!this.enabled || this.isBlocked()) return;
    if (event.pointerType === 'touch') this.isTouch = true;
    this.updatePointer(event);

    if (this.engine.introActive) {
      this.engine.skipIntro();
      this.suppressClick = true;
      return;
    }

    this.suppressClick = false;
    this.pointerDown = {
      x: event.clientX,
      y: event.clientY,
      time: performance.now(),
      id: event.pointerId,
    };

    const hit = this.raycast();
    if (hit && hit.type === 'cloud') {
      this.beginCloudDrag(hit.cloud, event);
    }
  };

  beginCloudDrag(cloud, event) {
    this.draggedCloud = cloud;
    this.engine.controls.enabled = false;
    cloud.userData.dragging = true;
    this.dom.style.cursor = 'grabbing';
    this.onTooltip(null);
    this.dragPlane.setFromNormalAndCoplanarPoint(new THREE.Vector3(0, 1, 0), cloud.position);
    this.raycaster.setFromCamera(this.pointer, this.engine.camera);
    const hitPoint = new THREE.Vector3();
    if (this.raycaster.ray.intersectPlane(this.dragPlane, hitPoint)) {
      this.dragOffset.copy(cloud.position).sub(hitPoint);
    } else {
      this.dragOffset.set(0, 0, 0);
    }
    try {
      this.dom.setPointerCapture(event.pointerId);
    } catch (error) {
      // Pointer capture is a nice-to-have; keep dragging with normal events.
    }
    if (this.onCloudGrab) this.onCloudGrab(cloud);
  }

  handlePointerMove = (event) => {
    if (!this.enabled || this.isBlocked()) return;
    this.updatePointer(event);

    if (this.draggedCloud) {
      this.raycaster.setFromCamera(this.pointer, this.engine.camera);
      const point = new THREE.Vector3();
      if (this.raycaster.ray.intersectPlane(this.dragPlane, point)) {
        point.add(this.dragOffset);
        const radius = Math.hypot(point.x, point.z);
        if (radius > CLOUD_DRAG_RADIUS) {
          point.x *= CLOUD_DRAG_RADIUS / radius;
          point.z *= CLOUD_DRAG_RADIUS / radius;
        }
        this.draggedCloud.position.x = point.x;
        this.draggedCloud.position.z = point.z;
      }
      return;
    }

    if (event.pointerType === 'touch') return;
    if (this.suppressClick) return;

    const now = performance.now();
    if (now - this.lastHoverAt < 55) {
      this.hoverQueued = true;
      return;
    }
    this.lastHoverAt = now;
    this.hoverQueued = false;
    this.updateHover();
  };

  updateHover() {
    const hit = this.raycast();
    if (!hit) {
      this.hideHover();
      return;
    }
    if (
      this.hovered &&
      hit.type !== 'ground' &&
      this.hovered.type === hit.type &&
      this.hovered.id === hit.id &&
      this.hovered.object === hit.object
    ) {
      this.hovered.point.copy(hit.point);
      return;
    }
    this.hideHover();

    if (hit.type === 'house') {
      const house = this.village.getHouse(hit.id);
      if (!house) return;
      this.hovered = hit;
      if (this.tool === 'remove') {
        this.village.setHoveredHouse(null);
        this.showRemoveRing(house.x, house.z, 1.18, house.halo.position.y);
        this.dom.style.cursor = 'pointer';
        this.onTooltip({
          title: `Remove ${house.name}`,
          subtitle: 'Click to clear this house',
          x: this.screenX,
          y: this.screenY,
          kind: 'remove',
          valid: false,
        });
      } else {
        this.village.setHoveredHouse(hit.id);
        this.dom.style.cursor = 'pointer';
        this.onTooltip({
          title: house.name,
          subtitle: 'Click to step inside',
          x: this.screenX,
          y: this.screenY,
          kind: 'house',
        });
      }
    } else if (hit.type === 'collectible') {
      const item = this.collectibles.byId[hit.id];
      if (!item || item.found) return;
      this.collectibles.setHovered(hit.id);
      this.hovered = hit;
      this.dom.style.cursor = 'pointer';
      this.onTooltip({
        title: item.name,
        subtitle: 'Click to collect',
        x: this.screenX,
        y: this.screenY,
        kind: 'relic',
      });
    } else if (hit.type === 'cloud') {
      this.hovered = hit;
      this.dom.style.cursor = 'grab';
      this.onTooltip({
        title: 'A wandering cloud',
        subtitle: 'Drag to move it',
        x: this.screenX,
        y: this.screenY,
        kind: 'cloud',
      });
    } else if (hit.type === 'ground') {
      this.hovered = hit;
      this.updateGhost(hit.point, false);
      const x = hit.point.x;
      const z = hit.point.z;
      if (this.tool === 'house') {
        const valid = this.canBuildHouse(hit.point);
        const type = this.village.getNextHouseType();
        const label = type === 'round' ? 'a round house' : type === 'tower' ? 'a little tower' : 'a cottage';
        this.dom.style.cursor = valid ? 'crosshair' : 'not-allowed';
        this.onTooltip({
          title: valid ? `Raise ${label}` : 'Not here',
          subtitle: valid ? 'Click to build · the next house changes style' : 'Too steep, too close, or in the water',
          x: this.screenX,
          y: this.screenY,
          kind: 'ground',
          valid,
        });
      } else if (this.tool === 'grass') {
        const valid = this.vegetation.canPlant('grass', x, z);
        this.dom.style.cursor = valid ? 'crosshair' : 'not-allowed';
        this.onTooltip({
          title: valid ? 'Plant a tuft of grass' : 'Not here',
          subtitle: valid ? 'Click to grow' : 'Too steep or already taken',
          x: this.screenX,
          y: this.screenY,
          kind: 'ground',
          valid,
        });
      } else if (this.tool === 'remove') {
        const target = this.vegetation.findRemovable(x, z, 0.68);
        if (target) {
          const radius = target.kind === 'tree' ? 0.62 : 0.3;
          this.showRemoveRing(target.x, target.z, radius, hit.point.y + 0.035);
          this.dom.style.cursor = 'pointer';
          this.onTooltip({
            title: `Remove ${this.removeLabel(target)}`,
            subtitle: 'Click to clear it away',
            x: this.screenX,
            y: this.screenY,
            kind: 'remove',
            valid: false,
          });
        } else {
          this.hideRemoveRing();
          this.dom.style.cursor = 'not-allowed';
          this.onTooltip({
            title: 'Nothing to remove here',
            subtitle: 'Houses, trees, flowers and grass can be cleared',
            x: this.screenX,
            y: this.screenY,
            kind: 'remove',
            valid: false,
          });
        }
      } else if (this.tool === 'tree' || this.tool === 'flower') {
        const kind = this.tool;
        const valid = this.vegetation.canPlant(kind, x, z);
        this.dom.style.cursor = valid ? 'crosshair' : 'not-allowed';
        this.onTooltip({
          title: valid ? (this.tool === 'tree' ? 'Plant a tree here' : 'Plant wildflowers here') : 'Not here',
          subtitle: valid ? 'Click to grow' : 'Too steep or already taken',
          x: this.screenX,
          y: this.screenY,
          kind: 'ground',
          valid,
        });
      }
    }
  }

  canBuildHouse(point) {
    return this.village.canPlaceHouse(point.x, point.z) && this.vegetation.isClearForHouse(point.x, point.z);
  }

  removeLabel(target) {
    if (target.kind === 'tree') return 'this tree';
    if (target.kind === 'grass') return 'this grass';
    return 'these wildflowers';
  }

  showRemoveRing(x, z, radius, y) {
    if (!this.removeRing) return;
    this.removeRingRadius = radius;
    this.removeRing.position.set(x, y, z);
    this.removeRing.scale.setScalar(radius);
    this.removeRing.visible = true;
  }

  hideRemoveRing() {
    if (this.removeRing) this.removeRing.visible = false;
  }

  updateGhost(point, force) {
    if (this.tool === 'explore' || this.tool === 'remove') {
      this.vegetation.hideGhosts();
      this.village.hideHouseGhost();
      return;
    }
    if (this.tool === 'house') {
      this.vegetation.hideGhosts();
      const valid = this.canBuildHouse(point);
      this.village.showHouseGhost(this.village.getNextHouseType(), point.x, point.z, valid);
      if (force && !valid) this.onHint?.('A house needs a flat, open patch of meadow.');
      return;
    }
    this.village.hideHouseGhost();
    const kind = this.tool === 'tree' ? 'tree' : this.tool === 'grass' ? 'grass' : 'flower';
    const valid = this.vegetation.canPlant(kind, point.x, point.z);
    this.vegetation.showGhost(kind, point.x, point.z, valid);
    if (force && !valid) {
      const hints = {
        tree: 'A tree needs flatter, open ground.',
        grass: 'Grass needs a little open ground.',
        flower: 'Wildflowers need a little open ground.',
      };
      this.onHint?.(hints[kind]);
    }
  }

  hideHover() {
    this.hovered = null;
    this.hoverQueued = false;
    this.village.setHoveredHouse(null);
    this.collectibles.setHovered(null);
    this.vegetation.hideGhosts();
    this.village.hideHouseGhost();
    this.hideRemoveRing();
    if (!this.draggedCloud) {
      this.dom.style.cursor = this.tool === 'explore' ? 'default' : this.tool === 'remove' ? 'default' : 'crosshair';
    }
    this.onTooltip(null);
  }

  handlePointerUp = (event) => {
    if (!this.enabled) {
      this.pointerDown = null;
      return;
    }
    if (this.draggedCloud) {
      const cloud = this.draggedCloud;
      cloud.userData.dragging = false;
      this.clouds.nudge(cloud);
      this.draggedCloud = null;
      this.engine.controls.enabled = true;
      this.dom.style.cursor = 'grab';
      this.suppressClick = true;
      this.onHint?.('The cloud drifts where you leave it.');
      this.updateHover();
      return;
    }

    const down = this.pointerDown;
    this.pointerDown = null;
    if (!down || this.suppressClick) {
      this.suppressClick = false;
      return;
    }
    const dist = Math.hypot(event.clientX - down.x, event.clientY - down.y);
    const elapsed = performance.now() - down.time;
    if (dist > 8 || elapsed > 620) return;
    if (this.isBlocked()) return;

    this.updatePointer(event);
    const hit = this.raycast();
    if (!hit) return;

    if (hit.type === 'collectible') {
      const item = this.collectibles.byId[hit.id];
      if (item && !item.found) {
        this.collectibles.setHovered(null);
        if (this.onCollect) this.onCollect(hit.id);
      }
    } else if (hit.type === 'house') {
      const house = this.village.getHouse(hit.id);
      if (!house) return;
      if (this.tool === 'remove') {
        this.village.removeHouse(hit.id);
        this.effects.plantPuff(hit.point.clone(), '#d8c7a6', 24);
        this.onRemove({ kind: 'house', house });
        this.hovered = null;
        this.hideRemoveRing();
        this.updateHover();
      } else if (this.onHouseClick) {
        this.onHouseClick(house);
      }
    } else if (hit.type === 'cloud') {
      this.clouds.nudge(hit.cloud);
      this.updateHover();
    } else if (hit.type === 'ground') {
      if (this.tool === 'remove') this.removeAt(hit.point);
      else if (this.tool === 'house') this.buildHouseAt(hit.point);
      else if (this.tool === 'tree' || this.tool === 'flower' || this.tool === 'grass') {
        this.plantAt(hit.point);
      }
    }
  };

  plantAt(point) {
    let kind = 'flower';
    if (this.tool === 'tree') kind = 'tree';
    else if (this.tool === 'grass') kind = 'grass';
    else if (this.tool === 'flower') kind = 'flower';
    const result = this.vegetation.plant(kind, point.x, point.z);
    if (result.ok) {
      if (kind === 'grass') {
        this.effects.plantPuff(point, '#9fc46a', 9);
      } else {
        this.effects.plantPuff(point, kind === 'tree' ? '#8a6a49' : '#b9a179', kind === 'tree' ? 20 : 10);
      }
      if (kind === 'tree') {
        this.effects.sparkle(new THREE.Vector3(point.x, point.y + 0.4, point.z), '#d9f2b0', 10);
      }
      if (this.onPlant) this.onPlant(kind, point);
      if (this.tool !== 'explore') {
        this.updateHover();
      }
    } else if (result.reason === 'cap') {
      const capHints = {
        tree: 'The island has as many trees as it can hold.',
        grass: 'The meadow is already deep enough in grass here.',
        flower: 'This meadow is already full of flowers.',
      };
      this.onHint?.(capHints[kind] || 'The island is full here.');
    } else if (this.tool !== 'explore') {
      this.onHint?.('That spot is too steep or already taken.');
    }
  }

  buildHouseAt(point) {
    const result = this.village.addHouse(point.x, point.z);
    if (result.ok) {
      this.effects.plantPuff(point.clone(), '#d8c6a2', 26);
      this.effects.sparkle(new THREE.Vector3(point.x, point.y + 0.8, point.z), '#ffe6b0', 14);
      this.onBuild('house', result.house);
      this.hovered = null;
      this.updateHover();
    } else if (result.reason === 'cap') {
      this.onHint?.('The village has no room for another house.');
    } else {
      this.onHint?.('A house needs a flatter, more open patch of meadow.');
    }
  }

  removeAt(point) {
    const target = this.vegetation.findRemovable(point.x, point.z, 0.72);
    if (!target) {
      this.onHint?.('Nothing to clear here.');
      return;
    }
    const removed = this.vegetation.removeTarget(target);
    if (!removed) return;
    this.effects.plantPuff(point.clone(), '#cbb894', removed.kind === 'tree' ? 22 : 12);
    this.onRemove(removed);
    this.hovered = null;
    this.updateHover();
  }

  handlePointerCancel = () => {
    this.pointerDown = null;
    if (this.draggedCloud) {
      this.draggedCloud.userData.dragging = false;
      this.draggedCloud = null;
      this.engine.controls.enabled = true;
    }
    this.hideHover();
  };

  handlePointerLeave = () => {
    if (this.draggedCloud) return;
    this.hideHover();
  };

  update(dt) {
    this.hintCooldown = Math.max(0, this.hintCooldown - dt);
    if (
      this.hoverQueued &&
      this.enabled &&
      !this.isBlocked() &&
      performance.now() - this.lastHoverAt >= 55
    ) {
      this.hoverQueued = false;
      this.lastHoverAt = performance.now();
      this.updateHover();
    }
    if (this.removeRing && this.removeRing.visible) {
      const pulse = 1 + Math.sin(performance.now() * 0.005) * 0.055;
      this.removeRing.scale.setScalar(this.removeRingRadius * pulse);
      this.removeRing.material.opacity = 0.7 + Math.sin(performance.now() * 0.005) * 0.16;
    }
  }

  dispose() {
    this.dom.removeEventListener('pointerdown', this.handlePointerDown);
    this.dom.removeEventListener('pointermove', this.handlePointerMove);
    this.dom.removeEventListener('pointerup', this.handlePointerUp);
    this.dom.removeEventListener('pointercancel', this.handlePointerCancel);
    this.dom.removeEventListener('pointerleave', this.handlePointerLeave);
  }
}
