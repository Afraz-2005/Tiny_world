import * as THREE from 'three';
import { buildHazelCottage } from './scenes/HazelCottage.js';
import { buildRoundHouse } from './scenes/RoundHouse.js';
import { buildFernTower } from './scenes/FernTower.js';
import { makeGlowTexture } from './interiorAssets.js';
import { clamp } from '../utils/math.js';

const BUILDERS = {
  hazel: buildHazelCottage,
  round: buildRoundHouse,
  tower: buildFernTower,
};

export class InteriorView {
  constructor({ canvas, onReady, onHint, onTooltip } = {}) {
    this.canvas = canvas;
    this.onReady = onReady || (() => {});
    this.onHint = onHint || (() => {});
    this.onTooltip = onTooltip || (() => {});
    this.isOpen = false;
    this.currentId = null;
    this.worldScene = null;
    this.scenes = {};
    this.current = null;
    this.elapsed = 0;
    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();
    this.dragging = false;
    this.moved = 0;
    this.lastX = 0;
    this.lastY = 0;
    this.hovered = null;
    this.hoveredObject = null;
    this.lastHoverCheck = 0;

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setClearColor(0x000000, 0);
    this.renderer.autoClear = false;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    this.renderer.setPixelRatio(this.pixelRatio);

    this.camera = new THREE.PerspectiveCamera(40, 1, 0.1, 60);
    this.worldCamera = new THREE.PerspectiveCamera(40, 1, 0.1, 420);
    this.targetTheta = 0;
    this.theta = 0;
    this.targetPhi = 1.35;
    this.phi = 1.35;
    this.targetRadius = 6.5;
    this.radius = 6.5;
    this.cameraTarget = new THREE.Vector3(0, 1.3, 0);
    this.worldScale = 1.35;

    this.hoverHalo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: makeGlowTexture(),
        color: '#ffdda0',
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        toneMapped: false,
      })
    );
    this.hoverHalo.scale.setScalar(0.55);
    this.hoverHalo.visible = false;

    this.bind();
    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(canvas.parentElement || canvas);
    window.addEventListener('resize', () => this.resize());
  }

  bind() {
    this.canvas.addEventListener('pointerdown', this.handlePointerDown);
    this.canvas.addEventListener('pointermove', this.handlePointerMove);
    this.canvas.addEventListener('pointerup', this.handlePointerUp);
    this.canvas.addEventListener('pointercancel', this.handlePointerUp);
    this.canvas.addEventListener('pointerleave', () => {
      if (!this.dragging) this.setHovered(null);
    });
    this.canvas.addEventListener(
      'wheel',
      (event) => {
        if (!this.isOpen) return;
        event.preventDefault();
        this.targetRadius = clamp(this.targetRadius + event.deltaY * 0.0032, 5.1, 8.4);
      },
      { passive: false }
    );
  }

  setWorld(scene) {
    this.worldScene = scene;
  }

  buildScene(id) {
    const builder = BUILDERS[id];
    if (!builder) return null;
    const data = builder({});
    data.scene.add(this.hoverHalo);
    data.scene.userData.hotspotList = data.hotspots;
    this.scenes[id] = data;
    return data;
  }

  open(id) {
    const data = this.scenes[id] || this.buildScene(id);
    if (!data) return;
    this.currentId = id;
    this.current = data;
    this.isOpen = true;
    this.elapsed = 0;
    this.setHovered(null);
    this.cameraTarget.copy(data.camera.target);
    this.targetTheta = data.camera.theta;
    this.theta = data.camera.theta;
    this.targetPhi = data.camera.phi;
    this.phi = data.camera.phi;
    this.targetRadius = data.camera.radius;
    this.radius = data.camera.radius;
    this.updateCamera(1);
    requestAnimationFrame(() => this.resize());
    window.setTimeout(() => this.resize(), 120);
    this.onReady(data);
  }

  close() {
    this.isOpen = false;
    this.setHovered(null);
    this.dragging = false;
  }

  resize() {
    if (!this.current && !this.isOpen) {
      // Still size the renderer for the first open.
    }
    const parent = this.canvas.parentElement;
    const w = Math.max(1, parent ? parent.clientWidth : this.canvas.clientWidth);
    const h = Math.max(1, parent ? parent.clientHeight : this.canvas.clientHeight);
    this.renderer.setSize(w, h, false);
    this.renderer.setPixelRatio(this.pixelRatio);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  updateCamera(dt) {
    const k = Math.min(1, dt * 9);
    this.theta += (this.targetTheta - this.theta) * k;
    this.phi += (this.targetPhi - this.phi) * k;
    this.radius += (this.targetRadius - this.radius) * k;
    const sinPhi = Math.sin(this.phi);
    this.camera.position.set(
      this.cameraTarget.x + this.radius * sinPhi * Math.sin(this.theta),
      this.cameraTarget.y + this.radius * Math.cos(this.phi),
      this.cameraTarget.z + this.radius * sinPhi * Math.cos(this.theta)
    );
    this.camera.lookAt(this.cameraTarget);
  }

  pointerFromEvent(event) {
    const rect = this.canvas.getBoundingClientRect();
    this.pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  }

  raycastHotspot() {
    if (!this.current) return null;
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const hits = this.raycaster.intersectObjects(this.current.hotspots, false);
    if (!hits.length) return null;
    const object = hits[0].object;
    return object.userData.hotspot ? { object, data: object.userData.hotspot } : null;
  }

  setHovered(hit) {
    if (!hit) {
      this.hovered = null;
      this.hoveredObject = null;
      this.hoverHalo.visible = false;
      this.hoverHalo.material.opacity = 0;
      this.canvas.style.cursor = 'grab';
      this.onTooltip(null);
      return;
    }
    this.hovered = hit.data;
    this.hoveredObject = hit.object;
    this.hoverHalo.visible = true;
    this.canvas.style.cursor = 'pointer';
    this.onTooltip({
      title: hit.data.title,
      subtitle: hit.data.subtitle,
      x: this.lastClientX,
      y: this.lastClientY,
    });
  }

  handlePointerDown = (event) => {
    if (!this.isOpen) return;
    this.dragging = true;
    this.moved = 0;
    this.lastX = event.clientX;
    this.lastY = event.clientY;
    try {
      this.canvas.setPointerCapture(event.pointerId);
    } catch (error) {
      // optional
    }
  };

  handlePointerMove = (event) => {
    if (!this.isOpen) return;
    this.lastClientX = event.clientX;
    this.lastClientY = event.clientY;
    this.pointerFromEvent(event);

    if (this.dragging) {
      const dx = event.clientX - this.lastX;
      const dy = event.clientY - this.lastY;
      this.moved += Math.abs(dx) + Math.abs(dy);
      this.lastX = event.clientX;
      this.lastY = event.clientY;
      this.targetTheta = clamp(this.targetTheta - dx * 0.0045, -0.5, 0.5);
      this.targetPhi = clamp(this.targetPhi - dy * 0.0035, 1.13, 1.55);
      this.onTooltip(null);
      return;
    }

    const now = performance.now();
    if (now - this.lastHoverCheck < 45) return;
    this.lastHoverCheck = now;
    const hit = this.raycastHotspot();
    if (hit) {
      if (!this.hovered || this.hovered.id !== hit.data.id) this.setHovered(hit);
      else this.onTooltip({
        title: hit.data.title,
        subtitle: hit.data.subtitle,
        x: event.clientX,
        y: event.clientY,
      });
    } else if (this.hovered) {
      this.setHovered(null);
    }
  };

  handlePointerUp = (event) => {
    if (!this.isOpen) return;
    if (this.dragging && this.moved < 7) {
      this.pointerFromEvent(event);
      this.lastClientX = event.clientX;
      this.lastClientY = event.clientY;
      const hit = this.raycastHotspot();
      if (hit) {
        this.trigger(hit.data.id);
        this.onTooltip({
          title: hit.data.title,
          subtitle: 'Click to look closer',
          x: event.clientX,
          y: event.clientY,
        });
      }
    }
    this.dragging = false;
  };

  trigger(id) {
    if (!this.current) return;
    const hint = this.current.trigger(id);
    if (hint) this.onHint(hint, id);
    this.setHovered(this.hovered ? { object: this.hoveredObject, data: this.hovered } : null);
  }

  triggerAction(id) {
    this.trigger(id);
  }

  update(dt) {
    if (!this.isOpen || !this.current) return;
    this.elapsed += dt;
    this.updateCamera(dt);
    this.current.update(dt, this.elapsed);
    if (this.hoveredObject) {
      const pos = new THREE.Vector3();
      this.hoveredObject.getWorldPosition(pos);
      this.hoverHalo.position.copy(pos);
      this.hoverHalo.material.opacity = 0.3 + Math.sin(this.elapsed * 3.2) * 0.08;
      this.hoverHalo.scale.setScalar(0.5 + Math.sin(this.elapsed * 2.4) * 0.04);
    }
  }

  render() {
    if (!this.current) return;
    this.renderer.clear(true, true, true);
    // The room is a cutaway sitting in the live world. Render the real island
    // first with a camera matched to the room camera, then lay the room over
    // it. Window openings are genuine holes, so the world seen through them is
    // the same world, with the same weather and light, at the same parallax.
    if (this.worldScene) {
      const worldCamera = this.worldCamera;
      const s = this.worldScale;
      worldCamera.position.set(
        this.cameraTarget.x + (this.camera.position.x - this.cameraTarget.x) * s,
        this.cameraTarget.y + (this.camera.position.y - this.cameraTarget.y) * s,
        this.cameraTarget.z + (this.camera.position.z - this.cameraTarget.z) * s
      );
      worldCamera.quaternion.copy(this.camera.quaternion);
      worldCamera.fov = this.camera.fov;
      worldCamera.aspect = this.camera.aspect;
      worldCamera.updateProjectionMatrix();
      this.renderer.render(this.worldScene, worldCamera);
      this.renderer.clearDepth();
    }
    this.renderer.render(this.current.scene, this.camera);
  }

  dispose() {
    this.resizeObserver.disconnect();
    this.renderer.dispose();
  }
}
