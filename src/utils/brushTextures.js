import * as THREE from 'three';

// Hand-painted canvas maps shared by the world. Every texture is generated
// once and cached, so the brushwork costs nothing after the first frame.

const cache = new Map();

function makeCanvas(w, h) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  return canvas;
}

function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function textureFrom(canvas, { repeat = false } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  if (repeat) {
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  }
  return tex;
}

function taperedStroke(ctx, x, y, length, width, angle, color, alpha = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.moveTo(0, length * 0.5);
  ctx.bezierCurveTo(width * 0.9, length * 0.1, width * 0.7, -length * 0.28, 0, -length * 0.5);
  ctx.bezierCurveTo(-width * 0.55, -length * 0.2, -width * 0.85, length * 0.16, 0, length * 0.5);
  ctx.fillStyle = color;
  ctx.globalAlpha = alpha;
  ctx.fill();
  ctx.restore();
}

export function leafBrushTexture() {
  if (cache.has('leafBrush')) return cache.get('leafBrush');
  const size = 256;
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const rand = rng(7123);
  ctx.clearRect(0, 0, size, size);

  // A loose spray of twigs, each carrying small pointed leaf daubs. The map is
  // deliberately pale: vertex colours provide the greens and pinks.
  const twigs = 13;
  for (let i = 0; i < twigs; i++) {
    const a = (i / twigs) * Math.PI * 2 + (rand() - 0.5) * 0.6;
    const len = 42 + rand() * 62;
    const cx = size * 0.5;
    const cy = size * 0.5;
    const tipX = cx + Math.cos(a) * len * 1.16;
    const tipY = cy + Math.sin(a) * len * 1.16;
    ctx.strokeStyle = 'rgba(128, 116, 92, 0.28)';
    ctx.lineWidth = 1.3 + rand() * 1.2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 12, cy + Math.sin(a) * 12);
    ctx.quadraticCurveTo(
      cx + Math.cos(a + 0.25) * len * 0.68,
      cy + Math.sin(a + 0.25) * len * 0.68,
      tipX,
      tipY
    );
    ctx.stroke();

    const leaves = 3 + Math.floor(rand() * 3);
    for (let l = 0; l < leaves; l++) {
      const t = 0.35 + (l / leaves) * 0.65;
      const lx = cx + Math.cos(a) * len * t + (rand() - 0.5) * 24;
      const ly = cy + Math.sin(a) * len * t + (rand() - 0.5) * 24;
      const leafAngle = a + (rand() - 0.5) * 1.8;
      const leafLength = 18 + rand() * 24;
      const leafWidth = 7 + rand() * 7;
      const shade = rand() > 0.35 ? 'rgba(255, 255, 252, 0.9)' : 'rgba(214, 212, 198, 0.8)';
      taperedStroke(ctx, lx, ly, leafLength, leafWidth, leafAngle, shade, 0.78 + rand() * 0.2);
      // A brighter bristle along the leaf catches the light.
      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate(leafAngle);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, leafLength * 0.34);
      ctx.quadraticCurveTo(1.5, 0, 0, -leafLength * 0.34);
      ctx.stroke();
      ctx.restore();
    }
  }

  // Loose leaves drift between the twigs, softening the radial structure.
  for (let i = 0; i < 120; i++) {
    const a = rand() * Math.PI * 2;
    const r = Math.sqrt(rand()) * size * 0.43;
    const x = size * 0.5 + Math.cos(a) * r;
    const y = size * 0.5 + Math.sin(a) * r;
    const leafAngle = rand() * Math.PI * 2;
    const leafLength = 11 + rand() * 26;
    const leafWidth = 4 + rand() * 8;
    const shade = rand();
    const fill = shade > 0.62
      ? `rgba(255, 255, 248, ${0.6 + rand() * 0.35})`
      : shade > 0.28
        ? `rgba(224, 228, 206, ${0.45 + rand() * 0.32})`
        : `rgba(178, 190, 160, ${0.35 + rand() * 0.3})`;
    taperedStroke(ctx, x, y, leafLength, leafWidth, leafAngle, fill, 0.55 + rand() * 0.4);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(leafAngle);
    ctx.strokeStyle = 'rgba(255, 255, 250, 0.5)';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(0, leafLength * 0.32);
    ctx.quadraticCurveTo(1.4, 0, 0, -leafLength * 0.3);
    ctx.stroke();
    ctx.restore();
  }

  // A few loose dabs to break the radial pattern.
  for (let i = 0; i < 64; i++) {
    const a = rand() * Math.PI * 2;
    const r = Math.sqrt(rand()) * size * 0.44;
    const x = size * 0.5 + Math.cos(a) * r;
    const y = size * 0.5 + Math.sin(a) * r;
    ctx.fillStyle = rand() > 0.4 ? 'rgba(255,255,250,0.66)' : 'rgba(196,200,180,0.5)';
    ctx.beginPath();
    ctx.ellipse(x, y, 2 + rand() * 6, 1.2 + rand() * 3.2, rand() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = textureFrom(canvas);
  cache.set('leafBrush', tex);
  return tex;
}

export function shingleTexture(base = '#b8583f', dark = '#8d3f2f') {
  const key = `shingle-${base}-${dark}`;
  if (cache.has(key)) return cache.get(key);
  const w = 512;
  const h = 256;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  const rand = rng(3021);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);

  // Rows of hand-cut shingles, each with its own tilt and load of paint.
  const rowH = 26;
  for (let row = 0; row < h / rowH + 1; row++) {
    const y = row * rowH;
    const offset = row % 2 ? 22 : 0;
    for (let x = -40 + offset; x < w + 40; x += 44) {
      const jitter = (rand() - 0.5) * 4;
      const sw = 38 + rand() * 9;
      const tone = rand();
      ctx.fillStyle = tone > 0.66
        ? `rgba(255, 214, 176, ${0.05 + rand() * 0.12})`
        : `rgba(58, 20, 12, ${0.04 + rand() * 0.12})`;
      ctx.beginPath();
      ctx.moveTo(x + jitter, y + 2);
      ctx.lineTo(x + sw, y + 3 + (rand() - 0.5) * 3);
      ctx.lineTo(x + sw - 2, y + rowH - 1);
      ctx.lineTo(x + 1, y + rowH - 2 + (rand() - 0.5) * 2);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = 'rgba(50, 19, 12, 0.32)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(x + 2, y + rowH - 1);
      ctx.lineTo(x + sw, y + rowH - 2);
      ctx.stroke();
    }
  }
  // Broad dry-brush passes.
  for (let i = 0; i < 900; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const len = 6 + rand() * 26;
    ctx.strokeStyle = rand() > 0.5
      ? `rgba(255, 206, 162, ${0.04 + rand() * 0.12})`
      : `rgba(55, 22, 14, ${0.03 + rand() * 0.1})`;
    ctx.lineWidth = 0.7 + rand() * 1.6;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + len * 0.4, y + (rand() - 0.5) * 3, x + len, y + (rand() - 0.5) * 2);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(44, 18, 12, 0.24)';
  for (let y = 0; y < h; y += rowH) {
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(w * 0.3, y + 1.5, w * 0.7, y - 1.5, w, y + 1);
    ctx.stroke();
  }
  const tex = textureFrom(canvas, { repeat: true });
  tex.repeat.set(2.2, 1.4);
  cache.set(key, tex);
  return tex;
}

export function thatchTexture(base = '#bb9553', dark = '#8a6a3c') {
  const key = `thatch-${base}-${dark}`;
  if (cache.has(key)) return cache.get(key);
  const size = 512;
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const rand = rng(8741);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);

  // Soft under-painting so the straw does not look like a flat pattern.
  for (let i = 0; i < 90; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 20 + rand() * 90;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, rand() > 0.5 ? 'rgba(255, 234, 188, 0.12)' : 'rgba(83, 57, 27, 0.12)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // Thousands of straw brushstrokes, mostly running downhill with the roof.
  for (let i = 0; i < 3400; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const len = 8 + rand() * 42;
    const lean = (rand() - 0.5) * 0.5;
    const light = rand();
    ctx.strokeStyle = light > 0.6
      ? `rgba(255, 235, 186, ${0.06 + rand() * 0.18})`
      : light > 0.25
        ? `rgba(128, 94, 47, ${0.04 + rand() * 0.14})`
        : `rgba(68, 49, 25, ${0.05 + rand() * 0.12})`;
    ctx.lineWidth = 0.6 + rand() * 1.7;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + len * 0.4, y + lean * len * 0.5, x + len, y + lean * len);
    ctx.stroke();
  }

  // Banding from the courses of thatch.
  for (let i = 0; i < 12; i++) {
    const y = (i / 12) * size + (rand() - 0.5) * 6;
    ctx.strokeStyle = `rgba(74, 52, 26, ${0.1 + rand() * 0.12})`;
    ctx.lineWidth = 2 + rand() * 3;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(size * 0.3, y + 5, size * 0.7, y - 4, size, y + 2);
    ctx.stroke();
  }

  const tex = textureFrom(canvas, { repeat: true });
  tex.repeat.set(2.6, 1.8);
  cache.set(key, tex);
  return tex;
}

export function plasterTexture(base = '#efe4cb') {
  const key = `plaster-${base}`;
  if (cache.has(key)) return cache.get(key);
  const size = 256;
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const rand = rng(6623);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 70; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 8 + rand() * 46;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, rand() > 0.5 ? 'rgba(255, 250, 232, 0.18)' : 'rgba(178, 158, 122, 0.1)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  for (let i = 0; i < 900; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const len = 2 + rand() * 14;
    ctx.strokeStyle = rand() > 0.5
      ? `rgba(255, 253, 240, ${0.05 + rand() * 0.14})`
      : `rgba(149, 124, 85, ${0.03 + rand() * 0.1})`;
    ctx.lineWidth = 0.6 + rand() * 1.4;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + len * 0.5, y + (rand() - 0.5) * 3, x + len, y + (rand() - 0.5) * 2);
    ctx.stroke();
  }
  const tex = textureFrom(canvas, { repeat: true });
  tex.repeat.set(2.4, 2.4);
  cache.set(key, tex);
  return tex;
}

export function stoneTexture(base = '#8b8372') {
  const key = `stone-${base}`;
  if (cache.has(key)) return cache.get(key);
  const size = 512;
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const rand = rng(1357);
  ctx.fillStyle = '#6b6559';
  ctx.fillRect(0, 0, size, size);

  const rows = 7;
  const rowH = size / rows;
  for (let r = 0; r < rows; r++) {
    const y = r * rowH;
    let x = -30 + (r % 2) * 34;
    while (x < size + 30) {
      const w = 46 + rand() * 72;
      const tone = new THREE.Color(base).offsetHSL((rand() - 0.5) * 0.03, (rand() - 0.5) * 0.05, (rand() - 0.5) * 0.16);
      ctx.fillStyle = `#${tone.getHexString()}`;
      ctx.beginPath();
      ctx.moveTo(x + 3, y + 4 + (rand() - 0.5) * 3);
      ctx.lineTo(x + w - 4, y + 3 + (rand() - 0.5) * 4);
      ctx.lineTo(x + w - 2, y + rowH - 4 + (rand() - 0.5) * 3);
      ctx.lineTo(x + 2, y + rowH - 5 + (rand() - 0.5) * 2);
      ctx.closePath();
      ctx.fill();

      // A loaded brush of light along the top of each stone.
      ctx.strokeStyle = `rgba(224, 216, 195, ${0.1 + rand() * 0.12})`;
      ctx.lineWidth = 1.4 + rand() * 3;
      ctx.beginPath();
      ctx.moveTo(x + 6, y + 6);
      ctx.lineTo(x + w - 8, y + 5);
      ctx.stroke();
      x += w + 3;
    }
  }
  for (let i = 0; i < 1600; i++) {
    const x = rand() * size;
    const y = rand() * size;
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255, 250, 230, 0.08)' : 'rgba(40, 36, 28, 0.1)';
    ctx.fillRect(x, y, 1 + rand() * 4, 0.7 + rand() * 1.4);
  }
  const tex = textureFrom(canvas, { repeat: true });
  tex.repeat.set(1.6, 1.6);
  cache.set(key, tex);
  return tex;
}

// Boulders are not built from neat courses of masonry: they are rounded lumps
// of layered rock. Broad, tapered brush strokes follow the stone's grain and
// low daubs of lichen break up the surface, so the pond border reads as
// hand-painted scree rather than low-poly geometry.
export function paintedRockTexture(base = '#8d8674') {
  const key = `rock-${base}`;
  if (cache.has(key)) return cache.get(key);
  const size = 512;
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const rand = rng(9241);
  const tint = new THREE.Color(base);
  ctx.fillStyle = `#${tint.clone().offsetHSL(0, 0, -0.08).getHexString()}`;
  ctx.fillRect(0, 0, size, size);

  const strokeColor = (light, sat = 0.03) =>
    `#${tint.clone().offsetHSL((rand() - 0.5) * 0.02, (rand() - 0.5) * sat, light).getHexString()}`;

  // Deep bedding planes first: long, soft strokes that follow the strata.
  for (let i = 0; i < 70; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const len = 90 + rand() * 190;
    const w = 14 + rand() * 30;
    const angle = -0.55 + (rand() - 0.5) * 0.5;
    taperedStroke(ctx, x, y, len, w, angle, strokeColor(-0.13 - rand() * 0.06, 0.02), 0.35);
  }

  // Mid-tone facets: the loaded body of the brush.
  for (let i = 0; i < 420; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const len = 34 + rand() * 96;
    const w = 8 + rand() * 22;
    const angle = -0.5 + (rand() - 0.5) * 1.2;
    taperedStroke(ctx, x, y, len, w, angle, strokeColor((rand() - 0.45) * 0.16), 0.34 + rand() * 0.26);
  }

  // Dry light ridges where the stone catches the sun.
  for (let i = 0; i < 210; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const len = 20 + rand() * 70;
    const w = 3 + rand() * 8;
    const angle = -0.55 + (rand() - 0.5) * 0.9;
    taperedStroke(ctx, x, y, len, w, angle, strokeColor(0.09 + rand() * 0.11), 0.24 + rand() * 0.2);
  }

  // Hairline cracks and pores.
  for (let i = 0; i < 240; i++) {
    const x = rand() * size;
    const y = rand() * size;
    ctx.strokeStyle = `rgba(48, 44, 36, ${0.06 + rand() * 0.1})`;
    ctx.lineWidth = 0.6 + rand() * 1.4;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (rand() - 0.5) * 26, y + (rand() - 0.5) * 10);
    ctx.stroke();
  }

  // Lichen and grit.
  const lichen = `#${new THREE.Color('#93a06c').getHexString()}`;
  for (let i = 0; i < 520; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 0.8 + rand() * 4.2;
    ctx.globalAlpha = 0.08 + rand() * 0.18;
    ctx.fillStyle = rand() > 0.63 ? lichen : rand() > 0.5 ? '#ded6c0' : '#3a362c';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  const tex = textureFrom(canvas, { repeat: true });
  tex.repeat.set(1.25, 1.25);
  cache.set(key, tex);
  return tex;
}

export function needleBrushTexture() {
  if (cache.has('needleBrush')) return cache.get('needleBrush');
  const size = 256;
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const rand = rng(4801);
  ctx.clearRect(0, 0, size, size);
  const baseX = size * 0.5;
  const baseY = size * 0.87;

  for (let i = 0; i < 46; i++) {
    const spread = (rand() - 0.5) * 2.1;
    const length = 78 + rand() * 122;
    const tipX = baseX + Math.sin(spread) * length * 0.9;
    const tipY = baseY - Math.cos(spread) * length;
    ctx.strokeStyle = rand() > 0.25 ? 'rgba(255, 255, 250, 0.8)' : 'rgba(188, 196, 176, 0.75)';
    ctx.lineWidth = 1.1 + rand() * 2.1;
    ctx.beginPath();
    ctx.moveTo(baseX + (rand() - 0.5) * 18, baseY);
    ctx.quadraticCurveTo(
      (baseX + tipX) * 0.5 + (rand() - 0.5) * 20,
      (baseY + tipY) * 0.5,
      tipX,
      tipY
    );
    ctx.stroke();
  }
  // Short inner needles give the spray a painterly body.
  for (let i = 0; i < 34; i++) {
    const spread = (rand() - 0.5) * 2.6;
    const length = 26 + rand() * 54;
    ctx.strokeStyle = 'rgba(230, 235, 220, 0.55)';
    ctx.lineWidth = 1 + rand() * 1.6;
    ctx.beginPath();
    ctx.moveTo(baseX, baseY);
    ctx.lineTo(baseX + Math.sin(spread) * length, baseY - Math.cos(spread) * length);
    ctx.stroke();
  }
  // Warm twig at the base, tucked behind the needles.
  ctx.strokeStyle = 'rgba(120, 88, 54, 0.6)';
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.moveTo(baseX, baseY + 14);
  ctx.quadraticCurveTo(baseX - 8, baseY - 18, baseX + 2, baseY - 42);
  ctx.stroke();

  const tex = textureFrom(canvas);
  cache.set('needleBrush', tex);
  return tex;
}

export function grassBrushTexture() {
  if (cache.has('grassBrush')) return cache.get('grassBrush');
  const size = 256;
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const rand = rng(9917);
  ctx.clearRect(0, 0, size, size);

  const baseY = size * 0.93;
  for (let i = 0; i < 22; i++) {
    const rootX = size * 0.5 + (rand() - 0.5) * 86;
    const lean = (rand() - 0.5) * 0.8;
    const length = 78 + rand() * 118;
    const width = 2.4 + rand() * 3.6;
    const tipX = rootX + Math.sin(lean) * length * 0.9;
    const tipY = baseY - Math.cos(lean) * length;
    const shade = rand() > 0.3 ? 'rgba(255,255,248,0.9)' : 'rgba(200,206,184,0.82)';
    ctx.strokeStyle = shade;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(rootX, baseY);
    ctx.bezierCurveTo(
      rootX + Math.sin(lean) * length * 0.2,
      baseY - length * 0.4,
      rootX + Math.sin(lean + 0.24) * length * 0.6,
      baseY - length * 0.7,
      tipX,
      tipY
    );
    ctx.stroke();
    // A fine bright edge, like the loaded side of a brush.
    ctx.strokeStyle = 'rgba(255,255,250,0.5)';
    ctx.lineWidth = Math.max(0.8, width * 0.32);
    ctx.beginPath();
    ctx.moveTo(rootX + 1.2, baseY);
    ctx.quadraticCurveTo(rootX + Math.sin(lean + 0.2) * length * 0.5, baseY - length * 0.55, tipX, tipY);
    ctx.stroke();
  }

  // Small seed heads and dry tips.
  for (let i = 0; i < 12; i++) {
    const x = size * 0.5 + (rand() - 0.5) * 150;
    const y = 40 + rand() * 100;
    ctx.fillStyle = rand() > 0.45 ? 'rgba(255,248,220,0.7)' : 'rgba(205,199,166,0.7)';
    ctx.beginPath();
    ctx.ellipse(x, y, 1.4 + rand() * 2.4, 2.4 + rand() * 3.6, rand() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = textureFrom(canvas);
  cache.set('grassBrush', tex);
  return tex;
}

export function snowBrushTexture() {
  if (cache.has('snowBrush')) return cache.get('snowBrush');
  const size = 512;
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const rand = rng(4811);
  ctx.fillStyle = '#f7fafd';
  ctx.fillRect(0, 0, size, size);

  // Cloudy under-painting: soft blue-grey hollows where the snow lies thin,
  // warm cream where the light catches the loaded brush.
  for (let i = 0; i < 150; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 18 + rand() * 96;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    const shade = rand();
    g.addColorStop(
      0,
      shade > 0.62
        ? `rgba(255,253,244,${0.12 + rand() * 0.18})`
        : `rgba(142,168,189,${0.06 + rand() * 0.12})`
    );
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // Wide dry-brush sweeps following the roof pitch. These give the lumps a
  // painted, directional grain instead of a clean plastic surface.
  for (let i = 0; i < 44; i++) {
    const x = rand() * size;
    const y = -40 + rand() * size;
    const len = 90 + rand() * 230;
    const angle = -0.42 + (rand() - 0.5) * 0.35;
    const width = 5 + rand() * 18;
    const light = rand() > 0.46;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    const grad = ctx.createLinearGradient(-len * 0.5, 0, len * 0.5, 0);
    grad.addColorStop(0, 'rgba(255,255,255,0)');
    grad.addColorStop(0.35, light ? 'rgba(255,255,250,0.46)' : 'rgba(160,181,198,0.24)');
    grad.addColorStop(0.7, light ? 'rgba(255,255,248,0.3)' : 'rgba(140,163,184,0.17)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(0, 0, len * 0.5, width * 0.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Sparse bristle marks, so the snow does not read as a smooth gradient.
  for (let i = 0; i < 1200; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const len = 2 + rand() * 12;
    const angle = -0.45 + (rand() - 0.5) * 0.8;
    ctx.strokeStyle =
      rand() > 0.5
        ? `rgba(255,255,252,${0.12 + rand() * 0.24})`
        : `rgba(146,171,190,${0.08 + rand() * 0.18})`;
    ctx.lineWidth = 0.6 + rand() * 2.2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.sin(angle) * len, y - Math.cos(angle) * len);
    ctx.stroke();
  }

  // Longer, broken dry-brush flecks ride across the bristles and catch the
  // raking light. Without these the lumps read as smooth fondant at close
  // range; with them the snow keeps a painterly, hand-loaded grain.
  for (let i = 0; i < 70; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const len = 16 + rand() * 54;
    const angle = -0.5 + (rand() - 0.5) * 0.55;
    ctx.strokeStyle =
      rand() > 0.4
        ? `rgba(255,255,251,${0.18 + rand() * 0.2})`
        : `rgba(132,158,180,${0.1 + rand() * 0.16})`;
    ctx.lineWidth = 0.7 + rand() * 2.6;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(
      x + Math.sin(angle) * len * 0.5 + 2,
      y - Math.cos(angle) * len * 0.5,
      x + Math.sin(angle) * len,
      y - Math.cos(angle) * len
    );
    ctx.stroke();
  }

  const tex = textureFrom(canvas, { repeat: true });
  cache.set('snowBrush', tex);
  return tex;
}

export function barkTexture(seed = 33) {
  const key = `bark-${seed}`;
  if (cache.has(key)) return cache.get(key);
  const w = 512;
  const h = 512;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  const rand = rng(seed);
  ctx.fillStyle = '#6a4d35';
  ctx.fillRect(0, 0, w, h);

  // Broad tonal bands first: the under-painting of the bark.
  for (let i = 0; i < 34; i++) {
    const x = rand() * w;
    const bandW = 12 + rand() * 58;
    const g = ctx.createLinearGradient(x, 0, x + bandW, 0);
    const dark = rand() > 0.5;
    g.addColorStop(0, 'rgba(0,0,0,0)');
    g.addColorStop(0.5, dark ? 'rgba(38,24,14,0.18)' : 'rgba(206,170,126,0.14)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x, 0, bandW, h);
  }

  // Long, wavy ridges following the grain.
  for (let i = 0; i < 420; i++) {
    const x = rand() * w;
    const y0 = -30 + rand() * 40;
    const len = h * (0.5 + rand() * 0.8);
    const sway = -10 + rand() * 20;
    const dark = rand() > 0.52;
    ctx.strokeStyle = dark
      ? `rgba(38, 24, 14, ${0.08 + rand() * 0.22})`
      : `rgba(196, 158, 112, ${0.05 + rand() * 0.16})`;
    ctx.lineWidth = 0.7 + rand() * 4.8;
    ctx.beginPath();
    ctx.moveTo(x, y0);
    ctx.bezierCurveTo(
      x + sway,
      y0 + len * 0.3,
      x - sway * 0.7,
      y0 + len * 0.7,
      x + sway * 0.3,
      y0 + len
    );
    ctx.stroke();
  }

  // Cracks and knots.
  for (let i = 0; i < 9; i++) {
    const x = 30 + rand() * (w - 60);
    const y = 30 + rand() * (h - 60);
    const rx = 12 + rand() * 30;
    const ry = 24 + rand() * 64;
    ctx.strokeStyle = `rgba(30, 18, 10, ${0.25 + rand() * 0.2})`;
    ctx.lineWidth = 2 + rand() * 3;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, (rand() - 0.5) * 0.4, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(188, 148, 102, 0.2)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(x + 2, y + 2, rx * 0.7, ry * 0.7, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Moss gathering on one side.
  for (let i = 0; i < 210; i++) {
    const x = rand() * w;
    const y = rand() > 0.55 ? rand() * h : h - rand() * h * 0.35;
    const r = 1 + rand() * 7;
    ctx.fillStyle = `rgba(${72 + rand() * 34}, ${108 + rand() * 48}, ${48 + rand() * 30}, ${0.05 + rand() * 0.2})`;
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * (0.4 + rand() * 0.5), rand() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = textureFrom(canvas, { repeat: true });
  tex.repeat.set(1.4, 1.1);
  cache.set(key, tex);
  return tex;
}

export function paintedGroundTexture() {
  if (cache.has('paintedGround')) return cache.get('paintedGround');
  const size = 512;
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const rand = rng(6109);
  ctx.fillStyle = '#f4f1e0';
  ctx.fillRect(0, 0, size, size);

  // Soft washes.
  for (let i = 0; i < 120; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 14 + rand() * 90;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    const dark = rand() > 0.5;
    g.addColorStop(0, dark ? 'rgba(92,105,62,0.09)' : 'rgba(255,252,220,0.12)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // Directional grass strokes. They tile, so keep the marks inside the canvas.
  for (let i = 0; i < 2600; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const len = 3 + rand() * 16;
    const angle = -Math.PI * 0.5 + (rand() - 0.5) * 1.1;
    const light = rand() > 0.48;
    ctx.strokeStyle = light
      ? `rgba(255, 255, 230, ${0.06 + rand() * 0.16})`
      : `rgba(55, 78, 38, ${0.05 + rand() * 0.14})`;
    ctx.lineWidth = 0.7 + rand() * 1.5;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(
      x + Math.cos(angle + 0.4) * len * 0.4,
      y + Math.sin(angle + 0.4) * len * 0.4,
      x + Math.cos(angle) * len,
      y + Math.sin(angle) * len
    );
    ctx.stroke();
  }

  // Fine flecks for soil and tiny flowers.
  for (let i = 0; i < 700; i++) {
    ctx.fillStyle = rand() > 0.6 ? 'rgba(255,250,212,0.35)' : 'rgba(63,50,34,0.22)';
    ctx.fillRect(rand() * size, rand() * size, 1 + rand() * 2, 1 + rand() * 3);
  }

  const tex = textureFrom(canvas, { repeat: true });
  tex.repeat.set(4.2, 4.2);
  cache.set('paintedGround', tex);
  return tex;
}

export function woolTexture(base = '#c9a77c', accent = '#8f6d4d') {
  const key = `wool-${base}-${accent}`;
  if (cache.has(key)) return cache.get(key);
  const size = 256;
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const rand = rng(2287);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);

  // Woven cross-hatch, then fuzzy brush strokes along the weft.
  for (let i = 0; i < 46; i++) {
    const y = (i / 46) * size;
    ctx.strokeStyle = i % 2 ? `rgba(255,255,255,${0.025 + rand() * 0.05})` : `rgba(60,42,26,${0.02 + rand() * 0.05})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(size, y + (rand() - 0.5) * 3);
    ctx.stroke();
  }
  for (let i = 0; i < 90; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const len = 8 + rand() * 30;
    ctx.strokeStyle = rand() > 0.5 ? accent : 'rgba(255,246,224,0.25)';
    ctx.globalAlpha = 0.08 + rand() * 0.16;
    ctx.lineWidth = 0.8 + rand() * 2.2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + len * 0.5, y + (rand() - 0.5) * 7, x + len, y + (rand() - 0.5) * 3);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  // Flecks of fibre catching light.
  for (let i = 0; i < 420; i++) {
    ctx.fillStyle = rand() > 0.4 ? 'rgba(255,248,230,0.3)' : 'rgba(70,48,30,0.18)';
    ctx.fillRect(rand() * size, rand() * size, 0.8 + rand() * 2, 0.8 + rand() * 1.4);
  }
  const tex = textureFrom(canvas, { repeat: true });
  tex.repeat.set(2, 2);
  cache.set(key, tex);
  return tex;
}

export function clothTexture(base = '#9c5b4c', accent = '#6e3a31') {
  const key = `cloth-${base}-${accent}`;
  if (cache.has(key)) return cache.get(key);
  const size = 256;
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const rand = rng(5519);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 70; i++) {
    const y = rand() * size;
    ctx.strokeStyle = rand() > 0.5 ? accent : 'rgba(255,238,210,0.14)';
    ctx.globalAlpha = 0.05 + rand() * 0.12;
    ctx.lineWidth = 2 + rand() * 6;
    ctx.beginPath();
    ctx.moveTo(-10, y);
    ctx.wavy = true;
    ctx.bezierCurveTo(size * 0.3, y + (rand() - 0.5) * 6, size * 0.66, y + (rand() - 0.5) * 6, size + 10, y);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  for (let i = 0; i < 800; i++) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255,240,215,0.12)' : 'rgba(40,24,18,0.12)';
    ctx.fillRect(rand() * size, rand() * size, 1, 1 + rand() * 2);
  }
  const tex = textureFrom(canvas, { repeat: true });
  tex.repeat.set(1.6, 1.6);
  cache.set(key, tex);
  return tex;
}

export function painterlyWoodTexture(base = '#7d5638', dark = '#523522') {
  const key = `paintedWood-${base}-${dark}`;
  if (cache.has(key)) return cache.get(key);
  const w = 512;
  const h = 256;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  const rand = rng(1871);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);

  // Long grain strokes, some dark and some catching the light.
  for (let i = 0; i < 360; i++) {
    const y = rand() * h;
    const x = -30 + rand() * 80;
    const len = w * (0.45 + rand() * 0.7);
    ctx.strokeStyle = rand() > 0.45
      ? `rgba(43, 26, 14, ${0.04 + rand() * 0.16})`
      : `rgba(228, 190, 140, ${0.03 + rand() * 0.12})`;
    ctx.lineWidth = 0.6 + rand() * 3;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + len * 0.3, y + (rand() - 0.5) * 12, x + len * 0.65, y + (rand() - 0.5) * 16, x + len, y + (rand() - 0.5) * 8);
    ctx.stroke();
  }
  // Knots.
  for (let i = 0; i < 5; i++) {
    const x = rand() * w;
    const y = rand() * h;
    for (let r = 5; r < 22; r += 4) {
      ctx.strokeStyle = `rgba(48, 28, 15, ${0.18 - r * 0.004})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(x, y, r * 1.8, r * 0.6, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  // Plank seams.
  for (let i = 1; i < 4; i++) {
    const y = (i / 4) * h + (rand() - 0.5) * 4;
    ctx.strokeStyle = 'rgba(35, 20, 10, 0.3)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y + (rand() - 0.5) * 2);
    ctx.stroke();
  }
  // Fine brush grain.
  for (let i = 0; i < 900; i++) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255,232,190,0.08)' : 'rgba(40,22,12,0.07)';
    ctx.fillRect(rand() * w, rand() * h, 2 + rand() * 8, 0.8);
  }
  const tex = textureFrom(canvas, { repeat: true });
  tex.repeat.set(1.2, 1.2);
  cache.set(key, tex);
  return tex;
}

export function foamTexture() {
  if (cache.has('foam')) return cache.get('foam');
  const size = 256;
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const rand = rng(9143);
  ctx.clearRect(0, 0, size, size);

  // Soft current streaks, brightest at the centre and feathered at the edges.
  for (let i = 0; i < 150; i++) {
    const x = size * 0.5 + (rand() - 0.5) * size * 0.88;
    const y = rand() * size;
    const len = 8 + rand() * 38;
    const width = 0.8 + rand() * 3.2;
    const a = rand() * Math.PI;
    const edge = 1 - Math.min(1, Math.abs(x / size - 0.5) * 2.4);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(a);
    ctx.fillStyle = `rgba(255, 255, 250, ${(0.1 + rand() * 0.5) * edge})`;
    ctx.beginPath();
    ctx.ellipse(0, 0, len * 0.5, width, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  // A few crisp little pearls.
  for (let i = 0; i < 80; i++) {
    const x = size * 0.5 + (rand() - 0.5) * size * 0.7;
    const y = rand() * size;
    const r = 0.8 + rand() * 2.6;
    ctx.fillStyle = `rgba(255,255,255,${0.25 + rand() * 0.45})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = textureFrom(canvas, { repeat: true });
  cache.set('foam', tex);
  return tex;
}

// The falling sheet needs its own brushwork: long, soft whitewater threads
// that run down the fall, with fat foam lobes where the current piles up. The
// pattern is drawn with wrapped copies so it can scroll seamlessly.
export function waterfallFoamTexture() {
  if (cache.has('fall-foam')) return cache.get('fall-foam');
  const size = 512;
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const rand = rng(5317);
  ctx.clearRect(0, 0, size, size);

  const drawWrapped = (fn) => {
    for (const dy of [-size, 0, size]) {
      ctx.save();
      ctx.translate(0, dy);
      fn();
      ctx.restore();
    }
  };

  // Broad whitewater lobes: the slow, heavy parts of the cascade.
  for (let i = 0; i < 80; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 30 + rand() * 92;
    drawWrapped(() => {
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, `rgba(255,255,255,${0.12 + rand() * 0.2})`);
      g.addColorStop(0.6, `rgba(255,255,255,${0.04 + rand() * 0.1})`);
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    });
  }

  // Long threads of falling water, slightly wavy. Wide enough to read as
  // sheets of foam rather than a bead curtain.
  for (let i = 0; i < 330; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const len = 50 + rand() * 190;
    const w = 4 + rand() * 22;
    const angle = (rand() - 0.5) * 0.3;
    const alpha = 0.06 + rand() * 0.26;
    const light = rand() > 0.2 ? '255, 255, 252' : '198, 232, 233';
    drawWrapped(() => taperedStroke(ctx, x, y, len, w, angle, `rgba(${light},1)`, alpha));
  }

  // A few crisp churn curls and pearls.
  for (let i = 0; i < 90; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 1.4 + rand() * 5.2;
    drawWrapped(() => {
      ctx.fillStyle = `rgba(255,255,255,${0.2 + rand() * 0.4})`;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  const tex = textureFrom(canvas, { repeat: true });
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  // The foam sheet scrolls fast across a curving ribbon, so the mip chain
  // samples badly (a low mip turned into a flat rectangular patch over the
  // fall). The texture is only ever seen close to camera, so a single crisp
  // level is both cleaner and cheaper on low-end GPUs.
  tex.generateMipmaps = false;
  tex.minFilter = THREE.LinearFilter;
  cache.set('fall-foam', tex);
  return tex;
}

// A soft bank of spray for the foot of the waterfall: overlapping white
// billows masked into a round puff, so the mist has a painted edge instead of
// reading as a ring of glowing dots.
export function mistPuffTexture() {
  if (cache.has('mist-puff')) return cache.get('mist-puff');
  const size = 256;
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const rand = rng(4271);
  ctx.clearRect(0, 0, size, size);

  for (let i = 0; i < 30; i++) {
    const a = rand() * Math.PI * 2;
    const rr = Math.pow(rand(), 0.6) * size * 0.24;
    const x = size * 0.5 + Math.cos(a) * rr;
    const y = size * 0.5 + Math.sin(a) * rr * 0.86;
    const r = size * (0.1 + rand() * 0.2);
    const alpha = 0.06 + rand() * 0.13;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(255,255,255,${alpha})`);
    g.addColorStop(0.55, `rgba(250,255,253,${alpha * 0.6})`);
    g.addColorStop(1, 'rgba(250,255,253,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // A few curved brush strokes keep the puff in the same hand-painted language
  // as the foam and grass.
  for (let i = 0; i < 14; i++) {
    const x = size * (0.2 + rand() * 0.6);
    const y = size * (0.2 + rand() * 0.6);
    const r = size * (0.06 + rand() * 0.12);
    ctx.strokeStyle = `rgba(255,255,255,${0.05 + rand() * 0.08})`;
    ctx.lineWidth = 3 + rand() * 9;
    ctx.beginPath();
    ctx.arc(x, y, r, rand() * Math.PI, rand() * Math.PI + 1.6);
    ctx.stroke();
  }

  // Mask the whole thing into a soft circle so billboards never show corners.
  const mask = ctx.createRadialGradient(size / 2, size / 2, size * 0.18, size / 2, size / 2, size * 0.5);
  mask.addColorStop(0, 'rgba(255,255,255,1)');
  mask.addColorStop(0.72, 'rgba(255,255,255,0.75)');
  mask.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.globalCompositeOperation = 'destination-in';
  ctx.fillStyle = mask;
  ctx.fillRect(0, 0, size, size);
  ctx.globalCompositeOperation = 'source-over';

  const tex = textureFrom(canvas);
  cache.set('mist-puff', tex);
  return tex;
}

export function painterlyIronTexture(base = '#3b3732', rust = '#7b5134') {
  const key = `iron-${base}-${rust}`;
  if (cache.has(key)) return cache.get(key);
  const size = 256;
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const rand = rng(4417);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);

  // Mottled soot and hammer marks.
  for (let i = 0; i < 180; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 2 + rand() * 22;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, rand() > 0.3 ? 'rgba(8,8,8,0.22)' : 'rgba(200,190,170,0.08)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // Old rust, gathered in brush dabs.
  for (let i = 0; i < 46; i++) {
    const x = rand() * size;
    const y = rand() * size;
    ctx.fillStyle = `rgba(123, 81, 52, ${0.05 + rand() * 0.22})`;
    ctx.beginPath();
    ctx.ellipse(x, y, 2 + rand() * 9, 1 + rand() * 4, rand() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  // Brushed highlights.
  for (let i = 0; i < 120; i++) {
    ctx.strokeStyle = `rgba(220, 210, 192, ${0.025 + rand() * 0.07})`;
    ctx.lineWidth = 0.6 + rand();
    ctx.beginPath();
    ctx.moveTo(rand() * size, rand() * size);
    ctx.lineTo(rand() * size, rand() * size);
    ctx.stroke();
  }
  const tex = textureFrom(canvas, { repeat: true });
  tex.repeat.set(2, 2);
  cache.set(key, tex);
  return tex;
}

export function windowGlassTexture(kind = 'day') {
  const key = `windowGlass-${kind}`;
  if (cache.has(key)) return cache.get(key);
  const w = 256;
  const h = 320;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  const rand = rng(6621);
  const night = kind === 'night';

  const sky = ctx.createLinearGradient(0, 0, 0, h);
  if (night) {
    sky.addColorStop(0, '#0b1630');
    sky.addColorStop(0.45, '#243b58');
    sky.addColorStop(0.78, '#68757c');
    sky.addColorStop(1, '#9b8d78');
  } else {
    sky.addColorStop(0, '#79a8cf');
    sky.addColorStop(0.38, '#b6d1da');
    sky.addColorStop(0.66, '#efd0a0');
    sky.addColorStop(0.83, '#dc9d72');
    sky.addColorStop(1, '#7b7d58');
  }
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  if (night) {
    for (let i = 0; i < 70; i++) {
      const x = rand() * w;
      const y = rand() * h * 0.62;
      ctx.fillStyle = `rgba(240,246,255,${0.3 + rand() * 0.65})`;
      ctx.beginPath();
      ctx.arc(x, y, 0.4 + rand() * 1.2, 0, Math.PI * 2);
      ctx.fill();
    }
    // A low moon.
    const mg = ctx.createRadialGradient(w * 0.72, h * 0.23, 1, w * 0.72, h * 0.23, 24);
    mg.addColorStop(0, 'rgba(255,250,232,0.95)');
    mg.addColorStop(0.35, 'rgba(240,238,218,0.55)');
    mg.addColorStop(1, 'rgba(240,238,218,0)');
    ctx.fillStyle = mg;
    ctx.beginPath();
    ctx.arc(w * 0.72, h * 0.23, 24, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Soft cloud bands.
    for (let i = 0; i < 8; i++) {
      const x = rand() * w;
      const y = h * (0.2 + rand() * 0.42);
      const rx = 24 + rand() * 60;
      const ry = 6 + rand() * 12;
      const cg = ctx.createRadialGradient(x, y, 0, x, y, rx);
      cg.addColorStop(0, 'rgba(255,250,240,0.28)');
      cg.addColorStop(1, 'rgba(255,250,240,0)');
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(1, ry / rx);
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.arc(0, 0, rx, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  // A distant haze of hills, the island's horizon.
  ctx.fillStyle = night ? 'rgba(23,32,38,0.6)' : 'rgba(96,112,80,0.42)';
  ctx.beginPath();
  ctx.moveTo(0, h * 0.77);
  for (let x = 0; x <= w; x += 16) {
    ctx.lineTo(x, h * 0.77 + Math.sin(x * 0.035 + 1.2) * 10 + Math.sin(x * 0.09) * 4);
  }
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = night ? 'rgba(17,24,27,0.7)' : 'rgba(73,88,58,0.55)';
  ctx.beginPath();
  ctx.moveTo(0, h * 0.85);
  for (let x = 0; x <= w; x += 14) {
    ctx.lineTo(x, h * 0.85 + Math.sin(x * 0.055 + 0.4) * 12);
  }
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();

  // Little painted tree clumps on the horizon.
  for (let i = 0; i < 16; i++) {
    const x = rand() * w;
    const y = h * (0.78 + rand() * 0.13);
    const s = 3 + rand() * 8;
    ctx.fillStyle = night ? 'rgba(12,18,18,0.8)' : 'rgba(53,67,43,0.75)';
    ctx.beginPath();
    ctx.ellipse(x, y, s, s * 0.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(x - 0.7, y, 1.4, s * 1.3);
  }

  // A diagonal wash of reflected sky on the glass.
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const refl = ctx.createLinearGradient(0, 0, w, h);
  refl.addColorStop(0, 'rgba(255,255,255,0.18)');
  refl.addColorStop(0.22, 'rgba(255,255,255,0.05)');
  refl.addColorStop(0.24, 'rgba(255,255,255,0)');
  refl.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = refl;
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(255,255,255,0.16)';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(-20, h * 0.15);
  ctx.lineTo(w * 0.5, -20);
  ctx.stroke();
  ctx.restore();

  // A hairline of warm interior light along the bottom.
  const warm = ctx.createLinearGradient(0, h - 38, 0, h);
  warm.addColorStop(0, 'rgba(255, 198, 118, 0)');
  warm.addColorStop(1, 'rgba(255, 198, 118, 0.28)');
  ctx.fillStyle = warm;
  ctx.fillRect(0, h - 38, w, 38);

  const tex = textureFrom(canvas);
  cache.set(key, tex);
  return tex;
}

export function lampGlassTexture() {
  if (cache.has('lampGlass')) return cache.get('lampGlass');
  const size = 128;
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const g = ctx.createRadialGradient(size * 0.5, size * 0.62, 4, size * 0.5, size * 0.5, size * 0.72);
  g.addColorStop(0, '#fff5cf');
  g.addColorStop(0.35, '#ffd989');
  g.addColorStop(0.7, '#e9a84e');
  g.addColorStop(1, '#9b5b2c');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  // Painted soot at the edges and a warm filament glow.
  for (let i = 0; i < 40; i++) {
    ctx.fillStyle = `rgba(90,54,28,${0.03 + Math.random() * 0.08})`;
    ctx.beginPath();
    ctx.arc(Math.random() * size, Math.random() * size, 2 + Math.random() * 14, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = 'rgba(255,252,226,0.7)';
  ctx.beginPath();
  ctx.ellipse(size * 0.5, size * 0.55, 4, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  const tex = textureFrom(canvas, { repeat: false });
  cache.set('lampGlass', tex);
  return tex;
}

export function koiTexture(variant = 0) {
  const key = `koi-${variant}`;
  if (cache.has(key)) return cache.get(key);
  const w = 256;
  const h = 128;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  const rand = rng(3300 + variant * 71);
  const palettes = [
    { base: '#f6e9d2', patch: '#e46f35', patch2: '#c94a2d', fin: '#eaa272' },
    { base: '#f2dcae', patch: '#d1402c', patch2: '#a92722', fin: '#de8a62' },
    { base: '#efe6d6', patch: '#2f2c2a', patch2: '#5b554d', fin: '#7a7066' },
    { base: '#f4e6c8', patch: '#e9a23c', patch2: '#d78124', fin: '#f0bf74' },
  ];
  const pal = palettes[variant % palettes.length];
  ctx.fillStyle = pal.base;
  ctx.fillRect(0, 0, w, h);

  // Large, soft-edged koi patches, painted with a dry brush.
  for (let i = 0; i < 22; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const rx = 16 + rand() * 48;
    const ry = 8 + rand() * 22;
    const g = ctx.createRadialGradient(x, y, 0, x, y, rx);
    const c = rand() > 0.4 ? pal.patch : pal.patch2;
    g.addColorStop(0, c);
    g.addColorStop(0.62, c);
    g.addColorStop(0.86, `${c}99`);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.globalAlpha = 0.72 + rand() * 0.28;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, ry / rx);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  // A few concentrated dabs along the back, the way sumi is laid down.
  for (let i = 0; i < 16; i++) {
    const x = rand() * w;
    const y = h * (0.18 + rand() * 0.34);
    const r = 4 + rand() * 13;
    ctx.globalAlpha = 0.45 + rand() * 0.4;
    ctx.fillStyle = rand() > 0.5 ? pal.patch2 : pal.patch;
    ctx.beginPath();
    ctx.ellipse(x, y, r * (1.2 + rand()), r * 0.55, (rand() - 0.5) * 0.7, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // A darker back and pale belly, so the lathe has a rounded read.
  const back = ctx.createLinearGradient(0, 0, 0, h);
  back.addColorStop(0, 'rgba(44,38,32,0.28)');
  back.addColorStop(0.32, 'rgba(44,38,32,0.04)');
  back.addColorStop(0.66, 'rgba(255,252,240,0.06)');
  back.addColorStop(1, 'rgba(255,252,240,0.34)');
  ctx.fillStyle = back;
  ctx.fillRect(0, 0, w, h);

  // Fine scale crescents.
  for (let y = 8; y < h; y += 9) {
    for (let x = (y / 9) % 2 ? 4 : 10; x < w; x += 14) {
      ctx.strokeStyle = rand() > 0.5 ? 'rgba(255,248,230,0.17)' : 'rgba(72,48,32,0.12)';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.arc(x, y, 4.2, -0.2, Math.PI + 0.2);
      ctx.stroke();
    }
  }
  // Painted sparkle along the flank.
  for (let i = 0; i < 60; i++) {
    ctx.fillStyle = `rgba(255, 252, 235, ${0.05 + rand() * 0.13})`;
    ctx.beginPath();
    ctx.ellipse(rand() * w, rand() * h, 1 + rand() * 5, 0.5 + rand() * 1.5, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = textureFrom(canvas, { repeat: true });
  tex.repeat.set(1, 1);
  cache.set(key, tex);
  return tex;
}


