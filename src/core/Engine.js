import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { SPAWN } from '../world/Layout.js';
import { clamp, easeInOutCubic, lerp } from '../utils/math.js';

export class Engine {
  constructor({ container, lowPower = false }) {
    this.container = container;
    this.lowPower = lowPower;
    // Phones and weak laptops are fill-rate bound, not vertex bound: the
    // single biggest cost is the backbuffer. 1.15 on the low path still looks
    // crisp on a small screen, and 1.5 on desktop keeps the painterly edges
    // soft without paying for 4x the pixels of a retina panel.
    this.dprCap = lowPower ? 1.15 : 1.5;
    this.pixelRatio = Math.min(window.devicePixelRatio || 1, this.dprCap);
    this.frameTimes = [];
    this.qualityTimer = 0;
    this.qualityStep = 0;
    this.slowChecks = 0;
    this.shadowFrame = 0;
    this.onPixelRatioChange = null;
    this.onQualityStep = null;

    this.renderer = new THREE.WebGLRenderer({
      antialias: !lowPower,
      powerPreference: 'high-performance',
      stencil: false,
      alpha: false,
    });
    this.renderer.setPixelRatio(this.pixelRatio);
    this.renderer.setSize(container.clientWidth, container.clientHeight, false);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = lowPower ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;
    // Shadow casters barely move (only the sun does), so the map is refreshed
    // every other frame instead of every frame. Nobody can see the difference
    // in a soft evening shadow, and it halves the shadow pass.
    this.renderer.shadowMap.autoUpdate = false;
    this.renderer.shadowMap.needsUpdate = true;
    this.renderer.domElement.classList.add('world-canvas');
    this.renderer.domElement.setAttribute('aria-label', 'A tiny floating island. Drag to orbit, scroll to zoom.');
    container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(41, 1, 0.4, 420);
    this.camera.position.set(SPAWN.intro.x, SPAWN.intro.y, SPAWN.intro.z);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.target.set(SPAWN.target.x, SPAWN.target.y, SPAWN.target.z);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.062;
    this.controls.enablePan = false;
    this.controls.minDistance = 10.5;
    this.controls.maxDistance = 43;
    this.controls.minPolarAngle = 0.22;
    this.controls.maxPolarAngle = 1.42;
    this.controls.rotateSpeed = 0.72;
    this.controls.zoomSpeed = 0.8;
    this.controls.enabled = false;
    this.controls.update();

    this.homePosition = new THREE.Vector3(SPAWN.camera.x, SPAWN.camera.y, SPAWN.camera.z);
    this.homeTarget = new THREE.Vector3(SPAWN.target.x, SPAWN.target.y, SPAWN.target.z);

    this.introActive = true;
    this.introTime = 0;
    this.introDuration = 3.4;
    this.introFrom = new THREE.Vector3(SPAWN.intro.x, SPAWN.intro.y, SPAWN.intro.z);
    this.introTo = this.homePosition.clone();
    this.introTarget = this.homeTarget.clone();
    this.tweenActive = false;
    this.tweenTime = 0;
    this.tweenDuration = 1.4;
    this.tweenFromPos = new THREE.Vector3();
    this.tweenToPos = new THREE.Vector3();
    this.tweenFromTarget = new THREE.Vector3();
    this.tweenToTarget = new THREE.Vector3();

    this.camera.lookAt(this.controls.target);
    this.controls.addEventListener('start', () => this.skipIntro());

    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(container);
    window.addEventListener('orientationchange', this.resize);
    this.resize();
  }

  resize = () => {
    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
    this.renderer.setPixelRatio(this.pixelRatio);
  };

  skipIntro() {
    if (!this.introActive) return;
    this.introActive = false;
    this.camera.position.copy(this.homePosition);
    this.controls.target.copy(this.homeTarget);
    this.controls.enabled = true;
    this.controls.update();
  }

  flyHome(duration = 1.6) {
    if (this.introActive) {
      this.skipIntro();
    }
    this.tweenActive = true;
    this.tweenTime = 0;
    this.tweenDuration = duration;
    this.tweenFromPos.copy(this.camera.position);
    this.tweenToPos.copy(this.homePosition);
    this.tweenFromTarget.copy(this.controls.target);
    this.tweenToTarget.copy(this.homeTarget);
    this.controls.enabled = false;
  }

  update(dt) {
    if (this.introActive) {
      this.introTime += dt;
      const t = clamp(this.introTime / this.introDuration, 0, 1);
      const eased = easeInOutCubic(t);
      this.camera.position.lerpVectors(this.introFrom, this.introTo, eased);
      this.camera.lookAt(this.introTarget);
      if (t >= 1) {
        this.introActive = false;
        this.controls.target.copy(this.homeTarget);
        this.controls.enabled = true;
        this.controls.update();
      }
      return;
    }

    if (this.tweenActive) {
      this.tweenTime += dt;
      const t = clamp(this.tweenTime / this.tweenDuration, 0, 1);
      const eased = easeInOutCubic(t);
      this.camera.position.lerpVectors(this.tweenFromPos, this.tweenToPos, eased);
      this.controls.target.lerpVectors(this.tweenFromTarget, this.tweenToTarget, eased);
      this.camera.lookAt(this.controls.target);
      if (t >= 1) {
        this.tweenActive = false;
        this.controls.enabled = true;
        this.controls.update();
      }
      return;
    }

    this.controls.update();
  }

  render() {
    // Refresh the sun's shadow map on alternate frames (every third on the low
    // path). The scene is static apart from slow sun drift and the grass sway,
    // so half-rate shadows are invisible but much cheaper.
    const stride = this.lowPower ? 3 : 2;
    this.shadowFrame = (this.shadowFrame + 1) % stride;
    if (this.shadowFrame === 0) this.renderer.shadowMap.needsUpdate = true;
    this.renderer.render(this.scene, this.camera);
  }

  noteFrame(dt) {
    if (this.introActive || this.tweenActive) return;
    this.frameTimes.push(dt);
    if (this.frameTimes.length > 90) this.frameTimes.shift();
    this.qualityTimer += dt;
    if (this.qualityTimer < 2.4 || this.frameTimes.length < 40) return;
    this.qualityTimer = 0;
    const avg = this.frameTimes.reduce((a, b) => a + b, 0) / this.frameTimes.length;
    if (avg > 0.034 && this.pixelRatio > 1) {
      this.setPixelRatio(Math.max(1, this.pixelRatio - 0.3));
    } else if (avg < 0.0155 && this.pixelRatio < this.dprCap) {
      this.setPixelRatio(Math.min(this.dprCap, this.pixelRatio + 0.15));
    }
    // Still slow at 1x? Step the lighting quality down, one notch at a time.
    if (avg > 0.042 && this.pixelRatio <= 1.01) {
      this.slowChecks += 1;
      if (this.slowChecks >= 2 && this.qualityStep < 2) {
        this.qualityStep += 1;
        this.slowChecks = 0;
        if (this.onQualityStep) this.onQualityStep(this.qualityStep);
      }
    } else {
      this.slowChecks = 0;
    }
    this.frameTimes.length = 0;
  }

  setPixelRatio(ratio) {
    const next = Math.round(ratio * 100) / 100;
    if (Math.abs(next - this.pixelRatio) < 0.02) return;
    this.pixelRatio = next;
    this.renderer.setPixelRatio(next);
    this.resize();
    if (this.onPixelRatioChange) this.onPixelRatioChange(next);
  }

  dispose() {
    this.resizeObserver.disconnect();
    window.removeEventListener('orientationchange', this.resize);
    this.controls.dispose();
    this.renderer.dispose();
  }
}
