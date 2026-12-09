import * as THREE from 'three';

const cache = new Map();

function canvas(size = 64) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  return c;
}

export function softDotTexture() {
  if (cache.has('softDot')) return cache.get('softDot');
  const c = canvas(128);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.35, 'rgba(255,255,255,0.72)');
  g.addColorStop(0.7, 'rgba(255,255,255,0.16)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  cache.set('softDot', tex);
  return tex;
}

export function glowTexture() {
  if (cache.has('glow')) return cache.get('glow');
  const c = canvas(256);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, 'rgba(255,255,255,0.9)');
  g.addColorStop(0.15, 'rgba(255,255,255,0.5)');
  g.addColorStop(0.45, 'rgba(255,255,255,0.12)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  cache.set('glow', tex);
  return tex;
}

export function groundDetailTexture() {
  if (cache.has('groundDetail')) return cache.get('groundDetail');
  const size = 512;
  const c = canvas(size);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, size, size);
  let seed = 73;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  // Soft mottling.
  for (let i = 0; i < 900; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 4 + rand() * 40;
    const dark = rand() > 0.45;
    const a = 0.015 + rand() * 0.035;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, dark ? `rgba(74,84,48,${a})` : `rgba(255,255,238,${a})`);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // Fine flecks, like tiny blades and pebbles.
  for (let i = 0; i < 2600; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const a = 0.03 + rand() * 0.13;
    ctx.fillStyle = rand() > 0.5 ? `rgba(60,76,40,${a})` : `rgba(255,255,230,${a})`;
    ctx.fillRect(x, y, 1 + rand() * 1.6, 2 + rand() * 3.5);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(5, 5);
  tex.anisotropy = 4;
  cache.set('groundDetail', tex);
  return tex;
}

export function streakTexture() {
  if (cache.has('streak')) return cache.get('streak');
  const c = canvas(64);
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 64);
  g.addColorStop(0, 'rgba(255,255,255,0)');
  g.addColorStop(0.45, 'rgba(255,255,255,0.85)');
  g.addColorStop(0.7, 'rgba(255,255,255,1)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(28, 0, 8, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  cache.set('streak', tex);
  return tex;
}

export function woodTexture(base = '#8a5a36', dark = '#6b4327') {
  const key = `wood-${base}-${dark}`;
  if (cache.has(key)) return cache.get(key);
  const w = 512;
  const h = 256;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);
  let seed = 31;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  const planks = 6;
  const plankH = h / planks;
  for (let i = 0; i < planks; i++) {
    const shade = 0.92 + rand() * 0.16;
    ctx.fillStyle = `rgba(0,0,0,${(1 - shade) * 0.55})`;
    ctx.fillRect(0, i * plankH, w, plankH);
    ctx.strokeStyle = dark;
    ctx.globalAlpha = 0.45;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, i * plankH + 1);
    ctx.lineTo(w, i * plankH + 1);
    ctx.stroke();
    ctx.globalAlpha = 1;
    for (let g = 0; g < 9; g++) {
      const y = i * plankH + 6 + rand() * (plankH - 12);
      ctx.strokeStyle = `rgba(48,26,12,${0.06 + rand() * 0.08})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      const offset = rand() * w;
      for (let x = 0; x <= w; x += 16) {
        ctx.lineTo(x, y + Math.sin((x + offset) * 0.02) * 2 + (rand() - 0.5) * 1.4);
      }
      ctx.stroke();
    }
    // A few knots.
    if (rand() > 0.55) {
      const x = rand() * w;
      const y = i * plankH + plankH * (0.3 + rand() * 0.4);
      ctx.strokeStyle = 'rgba(50,28,12,0.35)';
      ctx.beginPath();
      ctx.ellipse(x, y, 5 + rand() * 5, 2.5, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  cache.set(key, tex);
  return tex;
}

export function plasterTexture(base = '#efe3ca') {
  const key = `plaster-${base}`;
  if (cache.has(key)) return cache.get(key);
  const size = 256;
  const c = canvas(size);
  const ctx = c.getContext('2d');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);
  let seed = 12;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < 1400; i++) {
    const a = rand() * 0.06;
    ctx.fillStyle = rand() > 0.5 ? `rgba(90,70,45,${a})` : `rgba(255,255,240,${a})`;
    ctx.fillRect(rand() * size, rand() * size, 1 + rand() * 3, 1 + rand() * 3);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  cache.set(key, tex);
  return tex;
}

export function roofTexture(base = '#b75b42') {
  const key = `roof-${base}`;
  if (cache.has(key)) return cache.get(key);
  const w = 256;
  const h = 256;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(58,26,18,0.3)';
  ctx.lineWidth = 2;
  const rows = 13;
  const rowH = h / rows;
  for (let r = 0; r < rows; r++) {
    ctx.beginPath();
    ctx.moveTo(0, r * rowH);
    ctx.lineTo(w, r * rowH);
    ctx.stroke();
    const offset = (r % 2) * 14;
    for (let x = offset; x < w; x += 28) {
      ctx.beginPath();
      ctx.moveTo(x, r * rowH);
      ctx.quadraticCurveTo(x + 3, r * rowH + rowH * 0.5, x, (r + 1) * rowH);
      ctx.strokeStyle = 'rgba(58,26,18,0.22)';
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  cache.set(key, tex);
  return tex;
}

export function windowTexture() {
  if (cache.has('window')) return cache.get('window');
  const c = canvas(128);
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 128);
  g.addColorStop(0, '#ffe9a9');
  g.addColorStop(0.6, '#ffc45f');
  g.addColorStop(1, '#e8903a');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  ctx.beginPath();
  ctx.arc(40, 34, 18, 0, Math.PI * 2);
  ctx.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  cache.set('window', tex);
  return tex;
}

export function starTexture() {
  if (cache.has('star')) return cache.get('star');
  const c = canvas(64);
  const ctx = c.getContext('2d');
  ctx.translate(32, 32);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 30);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.3, 'rgba(255,255,255,0.6)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(-32, -32, 64, 64);
  ctx.fillStyle = 'rgba(255,255,255,0.95)';
  ctx.beginPath();
  ctx.moveTo(0, -24);
  ctx.quadraticCurveTo(3, -3, 24, 0);
  ctx.quadraticCurveTo(3, 3, 0, 24);
  ctx.quadraticCurveTo(-3, 3, -24, 0);
  ctx.quadraticCurveTo(-3, -3, 0, -24);
  ctx.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  cache.set('star', tex);
  return tex;
}

export function createTextSprite(text, options = {}) {
  const {
    fontSize = 48,
    font = '600 48px Georgia, serif',
    color = '#fff4da',
    padding = 24,
    background = 'rgba(35,28,20,0.55)',
    radius = 16,
  } = options;
  const c = document.createElement('canvas');
  const ctx = c.getContext('2d');
  ctx.font = font;
  const metrics = ctx.measureText(text);
  c.width = Math.ceil(metrics.width + padding * 2);
  c.height = Math.ceil(fontSize * 1.8);
  const ctx2 = c.getContext('2d');
  ctx2.font = font;
  ctx2.textAlign = 'center';
  ctx2.textBaseline = 'middle';
  if (background) {
    ctx2.fillStyle = background;
    const r = radius;
    const w = c.width;
    const h = c.height;
    ctx2.beginPath();
    ctx2.roundRect(0, 0, w, h, r);
    ctx2.fill();
  }
  ctx2.fillStyle = color;
  ctx2.fillText(text, c.width / 2, c.height / 2 + 2);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function sunTexture() {
  if (cache.has('sun')) return cache.get('sun');
  const size = 256;
  const c = canvas(size);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, 'rgba(255,255,245,1)');
  g.addColorStop(0.18, 'rgba(255,248,214,1)');
  g.addColorStop(0.27, 'rgba(255,226,158,0.96)');
  g.addColorStop(0.45, 'rgba(255,196,120,0.32)');
  g.addColorStop(0.75, 'rgba(255,186,110,0.08)');
  g.addColorStop(1, 'rgba(255,186,110,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  cache.set('sun', tex);
  return tex;
}

export function moonTexture() {
  if (cache.has('moon')) return cache.get('moon');
  const size = 256;
  const c = canvas(size);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 40, 128, 128, 128);
  g.addColorStop(0, 'rgba(250,250,245,1)');
  g.addColorStop(0.24, 'rgba(244,245,236,1)');
  g.addColorStop(0.3, 'rgba(236,240,232,0.55)');
  g.addColorStop(0.55, 'rgba(220,232,245,0.12)');
  g.addColorStop(1, 'rgba(220,232,245,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  ctx.fillStyle = 'rgba(175,186,192,0.35)';
  for (const [x, y, r] of [[112, 110, 10], [145, 138, 7], [126, 155, 5], [150, 100, 4]]) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  cache.set('moon', tex);
  return tex;
}

export function streakGlowTexture() {
  if (cache.has('streakGlow')) return cache.get('streakGlow');
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 32;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 256, 0);
  g.addColorStop(0, 'rgba(255,255,255,0)');
  g.addColorStop(0.55, 'rgba(255,255,255,0.6)');
  g.addColorStop(0.8, 'rgba(255,255,255,1)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.filter = 'blur(2px)';
  ctx.fillRect(0, 13, 256, 6);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  cache.set('streakGlow', tex);
  return tex;
}

export function constellationTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 512, 512);
  const pts = [
    [80, 300], [160, 240], [240, 280], [320, 190], [390, 240], [430, 160], [300, 100],
  ];
  ctx.strokeStyle = 'rgba(255,226,164,0.55)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.stroke();
  pts.forEach(([x, y]) => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, 18);
    g.addColorStop(0, 'rgba(255,246,215,0.95)');
    g.addColorStop(1, 'rgba(255,246,215,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - 18, y - 18, 36, 36);
    ctx.fillStyle = '#fff7dd';
    ctx.beginPath();
    ctx.arc(x, y, 2.6, 0, Math.PI * 2);
    ctx.fill();
  });
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
