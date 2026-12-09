import * as THREE from 'three';

// The interior lives in its own WebGL context, so the exterior scene cannot be
// sampled directly from it. This little window renders the real world with the
// main renderer a few times a second, reads the pixels back and hands them to
// the interior as a plain canvas texture.
export class OutsideView {
  constructor({ renderer, scene, width = 256, height = 192 } = {}) {
    this.renderer = renderer;
    this.scene = scene;
    this.width = width;
    this.height = height;
    this.timer = 0;
    this.interval = 1 / 4;
    this.ready = false;
    this.house = null;

    this.canvas = document.createElement('canvas');
    this.canvas.width = width;
    this.canvas.height = height;
    this.context = this.canvas.getContext('2d', { willReadFrequently: false });
    this.texture = new THREE.CanvasTexture(this.canvas);
    this.texture.colorSpace = THREE.SRGBColorSpace;
    this.texture.minFilter = THREE.LinearFilter;
    this.texture.magFilter = THREE.LinearFilter;
    this.texture.generateMipmaps = false;

    this.target = new THREE.WebGLRenderTarget(width, height, {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
      type: THREE.UnsignedByteType,
      depthBuffer: true,
      stencilBuffer: false,
      samples: 0,
    });
    this.target.texture.colorSpace = THREE.SRGBColorSpace;

    this.pixels = new Uint8Array(width * height * 4);
    this.image = this.context.createImageData(width, height);
    this.camera = new THREE.PerspectiveCamera(58, width / height, 0.05, 260);
    this.camera.rotation.order = 'YXZ';

    // A reusable warm veil, so the view sits behind glass rather than floating
    // in the opening like a cinema screen.
    this.veil = document.createElement('canvas');
    this.veil.width = width;
    this.veil.height = height;
    this.veilContext = this.veil.getContext('2d');
  }

  setHouse(house) {
    if (!house || !house.group) return;
    this.house = house;
    const rotation = house.rotation || 0;
    let dirX = 0;
    let dirZ = -1;
    if (house.type === 'cottage') {
      // The cottage window sits in the right-hand wall.
      dirX = Math.cos(rotation);
      dirZ = -Math.sin(rotation);
    } else {
      // Round house and tower both look out through the back wall.
      dirX = -Math.sin(rotation);
      dirZ = -Math.cos(rotation);
    }
    const ground = house.group.position.y;
    const px = house.x + dirX * 1.1;
    const pz = house.z + dirZ * 1.1;
    this.camera.position.set(px, ground + 1.95, pz);
    this.camera.lookAt(px + dirX * 12, ground + 0.82, pz + dirZ * 12);
    this.ready = false;
    this.timer = this.interval;
  }

  update(dt = 0) {
    if (!this.house) return;
    this.timer += dt;
    if (this.timer < this.interval) return;
    this.timer = 0;
    this.capture();
  }

  capture() {
    if (!this.renderer || !this.scene) return;
    const renderer = this.renderer;
    const previous = renderer.getRenderTarget();
    try {
      renderer.setRenderTarget(this.target);
      renderer.render(this.scene, this.camera);
      renderer.readRenderTargetPixels(this.target, 0, 0, this.width, this.height, this.pixels);
    } catch (error) {
      renderer.setRenderTarget(previous);
      return;
    }
    renderer.setRenderTarget(previous);

    // readRenderTargetPixels returns bottom-up rows; canvas wants top-down.
    const rowSize = this.width * 4;
    const data = this.image.data;
    for (let y = 0; y < this.height; y++) {
      const source = (this.height - 1 - y) * rowSize;
      data.set(this.pixels.subarray(source, source + rowSize), y * rowSize);
    }
    this.context.putImageData(this.image, 0, 0);

    // A soft diagonal reflection across the glass, and a vignette so the pane
    // feels set into the wall.
    const ctx = this.veilContext;
    ctx.clearRect(0, 0, this.width, this.height);
    const glare = ctx.createLinearGradient(0, 0, this.width, this.height);
    glare.addColorStop(0, 'rgba(255,252,236,0.16)');
    glare.addColorStop(0.22, 'rgba(255,252,236,0.03)');
    glare.addColorStop(0.24, 'rgba(255,252,236,0)');
    glare.addColorStop(1, 'rgba(255,252,236,0)');
    ctx.fillStyle = glare;
    ctx.fillRect(0, 0, this.width, this.height);
    ctx.strokeStyle = 'rgba(255, 250, 232, 0.18)';
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(-20, this.height * 0.22);
    ctx.lineTo(this.width * 0.5, -20);
    ctx.stroke();

    const vignette = ctx.createRadialGradient(
      this.width * 0.5,
      this.height * 0.48,
      this.height * 0.2,
      this.width * 0.5,
      this.height * 0.5,
      this.width * 0.7
    );
    vignette.addColorStop(0, 'rgba(32,20,10,0)');
    vignette.addColorStop(0.75, 'rgba(32,20,10,0.04)');
    vignette.addColorStop(1, 'rgba(32,20,10,0.24)');
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, this.width, this.height);

    this.context.drawImage(this.veil, 0, 0);
    this.texture.needsUpdate = true;
    this.ready = true;
  }

  dispose() {
    this.target.dispose();
    this.texture.dispose();
  }
}
