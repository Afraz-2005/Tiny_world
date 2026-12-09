import * as THREE from 'three';

function makeCanvas(w, h) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  return { canvas, ctx: canvas.getContext('2d') };
}

function toTexture(canvas, { repeatX = 1, repeatY = 1, filter = true } = {}) {
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(repeatX, repeatY);
  if (filter) {
    texture.minFilter = THREE.LinearMipmapLinearFilter;
    texture.magFilter = THREE.LinearFilter;
  }
  texture.anisotropy = 4;
  return texture;
}

const cache = new Map();

function cached(key, build) {
  if (!cache.has(key)) cache.set(key, build());
  return cache.get(key);
}

export function floorTexture() {
  return cached('floor', () => {
    const { canvas, ctx } = makeCanvas(512, 512);
    ctx.fillStyle = '#8a5f3a';
    ctx.fillRect(0, 0, 512, 512);
    const plankH = 512 / 8;
    for (let row = 0; row < 8; row++) {
      const y = row * plankH;
      const tone = 0.82 + Math.abs(Math.sin(row * 12.9898) * 0.25);
      ctx.fillStyle = `rgb(${Math.round(138 * tone)}, ${Math.round(95 * tone)}, ${Math.round(58 * tone)})`;
      ctx.fillRect(0, y + 2, 512, plankH - 4);
      ctx.fillStyle = 'rgba(49, 31, 19, 0.55)';
      ctx.fillRect(0, y, 512, 3);
      ctx.fillRect(0, y + plankH - 1.5, 512, 1.5);
      const offset = row % 2 ? 150 : 340;
      ctx.fillRect(offset, y, 2.5, plankH);
      ctx.fillRect((offset + 256) % 512, y, 1.5, plankH);
      ctx.strokeStyle = 'rgba(68, 44, 26, 0.24)';
      ctx.lineWidth = 1;
      for (let i = 0; i < 15; i++) {
        const gy = y + 7 + ((i * 37 + row * 53) % (plankH - 14));
        ctx.beginPath();
        ctx.moveTo(0, gy);
        for (let x = 0; x <= 512; x += 32) {
          ctx.lineTo(x, gy + Math.sin((x + i * 31) * 0.03) * 1.7);
        }
        ctx.stroke();
      }
      for (let i = 0; i < 2; i++) {
        const kx = (row * 191 + i * 233) % 480 + 16;
        const ky = y + plankH * 0.45 + i * 12;
        ctx.strokeStyle = 'rgba(58, 36, 21, 0.35)';
        ctx.beginPath();
        ctx.ellipse(kx, ky, 11, 4.5, 0.2, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
    for (let i = 0; i < 1600; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      const row = Math.floor(y / plankH);
      const tone = 0.82 + Math.abs(Math.sin(row * 12.9898) * 0.25);
      ctx.strokeStyle = Math.random() > 0.5
        ? `rgba(238, 194, 141, ${0.02 + Math.random() * 0.06})`
        : `rgba(50, 30, 16, ${0.02 + Math.random() * 0.07})`;
      ctx.lineWidth = 0.6 + Math.random() * 2.2;
      ctx.beginPath();
      const len = 8 + Math.random() * 34;
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + len * 0.5, y + (Math.random() - 0.5) * 2.4, x + len, y + (Math.random() - 0.5) * 1.6);
      ctx.stroke();
    }
    return toTexture(canvas, { repeatX: 2.2, repeatY: 2.2 });
  });
}

export function wallTexture() {
  return cached('wall', () => {
    const { canvas, ctx } = makeCanvas(512, 512);
    ctx.fillStyle = '#e8dcc4';
    ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 2600; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      const a = Math.random() * 0.05;
      ctx.fillStyle = Math.random() > 0.5 ? `rgba(255,248,228,${a})` : `rgba(120,96,66,${a})`;
      ctx.fillRect(x, y, 2 + Math.random() * 3, 2 + Math.random() * 3);
    }
    ctx.strokeStyle = 'rgba(154, 126, 88, 0.12)';
    for (let i = 0; i < 8; i++) {
      ctx.beginPath();
      ctx.moveTo(0, i * 64 + Math.random() * 20);
      ctx.bezierCurveTo(160, i * 64 + 30, 330, i * 64 - 20, 512, i * 64 + 12);
      ctx.stroke();
    }
    return toTexture(canvas, { repeatX: 2, repeatY: 1.4 });
  });
}

export function stoneWallTexture() {
  return cached('stoneWall', () => {
    const { canvas, ctx } = makeCanvas(512, 512);
    ctx.fillStyle = '#6f716c';
    ctx.fillRect(0, 0, 512, 512);
    const rows = 7;
    const rowH = 512 / rows;
    for (let r = 0; r < rows; r++) {
      let x = r % 2 ? -40 : 0;
      while (x < 512) {
        const w = 55 + Math.random() * 55;
        const tone = 0.72 + Math.random() * 0.34;
        ctx.fillStyle = `rgb(${Math.round(116 * tone)}, ${Math.round(116 * tone)}, ${Math.round(107 * tone)})`;
        ctx.beginPath();
        const y = r * rowH + 4;
        const h = rowH - 8;
        ctx.roundRect(x + 3, y, w - 6, h, 8);
        ctx.fill();
        ctx.strokeStyle = 'rgba(48, 47, 42, 0.5)';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.strokeStyle = 'rgba(224, 216, 197, 0.1)';
        ctx.beginPath();
        ctx.moveTo(x + 10, y + 8);
        ctx.lineTo(x + w - 14, y + 6);
        ctx.stroke();
        x += w;
      }
    }
    return toTexture(canvas, { repeatX: 1.8, repeatY: 1.2 });
  });
}

export function rugTexture(base = '#974d3d') {
  return cached(`rug-${base}`, () => {
    const { canvas, ctx } = makeCanvas(512, 512);
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, 512, 512);
    ctx.strokeStyle = '#e6c98c';
    ctx.lineWidth = 12;
    ctx.strokeRect(16, 16, 480, 480);
    ctx.strokeStyle = 'rgba(48, 26, 26, 0.65)';
    ctx.lineWidth = 4;
    ctx.strokeRect(32, 32, 448, 448);
    ctx.strokeStyle = 'rgba(237, 210, 154, 0.85)';
    ctx.lineWidth = 3;
    ctx.strokeRect(44, 44, 424, 424);
    ctx.fillStyle = 'rgba(240, 218, 170, 0.8)';
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const x = 256 + Math.cos(a) * 220;
      const y = 256 + Math.sin(a) * 220;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(a);
      ctx.beginPath();
      ctx.moveTo(0, -9);
      ctx.lineTo(7, 0);
      ctx.lineTo(0, 9);
      ctx.lineTo(-7, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    ctx.strokeStyle = 'rgba(240, 218, 170, 0.7)';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(256, 256, 120, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(256, 256, 54, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = 'rgba(72, 38, 34, 0.65)';
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.3;
      ctx.beginPath();
      ctx.ellipse(256 + Math.cos(a) * 84, 256 + Math.sin(a) * 84, 13, 6, a, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = 'rgba(243, 221, 173, 0.9)';
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
      const r = i % 2 === 0 ? 44 : 18;
      const x = 256 + Math.cos(a) * r;
      const y = 256 + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
    for (let i = 0; i < 500; i++) {
      ctx.fillStyle = `rgba(30, 18, 15, ${Math.random() * 0.08})`;
      ctx.fillRect(Math.random() * 512, Math.random() * 512, 2, 2);
    }
    // Woven weft and hand-knotted pile.
    for (let y = 0; y < 512; y += 4) {
      ctx.strokeStyle = y % 8 === 0 ? 'rgba(255, 240, 212, 0.045)' : 'rgba(32, 18, 14, 0.05)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y + Math.sin(y * 0.3) * 1.2);
      ctx.stroke();
    }
    for (let x = 0; x < 512; x += 5) {
      ctx.strokeStyle = 'rgba(28, 16, 12, 0.035)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + Math.sin(x * 0.2) * 1.4, 512);
      ctx.stroke();
    }
    for (let i = 0; i < 1800; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      ctx.strokeStyle = Math.random() > 0.5
        ? `rgba(255, 235, 196, ${0.04 + Math.random() * 0.1})`
        : `rgba(40, 22, 18, ${0.04 + Math.random() * 0.1})`;
      ctx.lineWidth = 0.7 + Math.random() * 1.2;
      const len = 2 + Math.random() * 7;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + (Math.random() - 0.5) * 2, y + len);
      ctx.stroke();
    }
    return toTexture(canvas);
  });
}

export function quiltTexture() {
  return cached('quilt', () => {
    const { canvas, ctx } = makeCanvas(512, 512);
    const colors = ['#a85c50', '#d8b071', '#7e9c7b', '#d9d2b8', '#8a6d9b', '#c38763'];
    const cols = 4;
    const rows = 4;
    const cell = 512 / cols;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const color = colors[(r * cols + c + r) % colors.length];
        ctx.fillStyle = color;
        ctx.fillRect(c * cell, r * cell, cell, cell);
        ctx.strokeStyle = 'rgba(246, 236, 208, 0.6)';
        ctx.lineWidth = 3;
        ctx.setLineDash([7, 7]);
        ctx.strokeRect(c * cell + 8, r * cell + 8, cell - 16, cell - 16);
        ctx.setLineDash([]);
        ctx.fillStyle = 'rgba(255, 246, 220, 0.45)';
        for (let i = 0; i < 5; i++) {
          const x = c * cell + 20 + Math.random() * (cell - 40);
          const y = r * cell + 20 + Math.random() * (cell - 40);
          ctx.beginPath();
          ctx.arc(x, y, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    ctx.strokeStyle = 'rgba(70, 44, 34, 0.25)';
    for (let i = 0; i < 60; i++) {
      ctx.beginPath();
      ctx.moveTo(Math.random() * 512, Math.random() * 512);
      ctx.lineTo(Math.random() * 512, Math.random() * 512);
      ctx.stroke();
    }
    // Cotton weave and the little dips of hand stitching.
    for (let y = 0; y < 512; y += 3) {
      ctx.strokeStyle = y % 6 === 0 ? 'rgba(255, 249, 228, 0.06)' : 'rgba(52, 34, 26, 0.045)';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y + Math.sin(y * 0.18) * 0.8);
      ctx.stroke();
    }
    for (let x = 0; x < 512; x += 3) {
      ctx.strokeStyle = 'rgba(46, 30, 24, 0.035)';
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + Math.sin(x * 0.21) * 0.6, 512);
      ctx.stroke();
    }
    for (let i = 0; i < 700; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255, 248, 226, 0.1)' : 'rgba(54, 36, 28, 0.08)';
      ctx.fillRect(x, y, 1 + Math.random() * 2, 1 + Math.random() * 2);
    }
    return toTexture(canvas);
  });
}

export function starChartTexture() {
  return cached('starChart', () => {
    const { canvas, ctx } = makeCanvas(512, 512);
    const g = ctx.createRadialGradient(256, 256, 20, 256, 256, 320);
    g.addColorStop(0, '#223452');
    g.addColorStop(1, '#101a2e');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 512);
    ctx.strokeStyle = 'rgba(154, 188, 218, 0.14)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 12; i++) {
      ctx.beginPath();
      ctx.arc(256, 256, 30 + i * 19, 0, Math.PI * 2);
      ctx.stroke();
    }
    const stars = [];
    for (let i = 0; i < 70; i++) {
      stars.push({ x: 20 + Math.random() * 472, y: 20 + Math.random() * 472, r: Math.random() * 1.8 + 0.5 });
    }
    const constellations = [
      [0, 12, 24, 35, 41],
      [3, 9, 17, 28, 33],
      [50, 58, 63, 59, 47],
    ];
    ctx.strokeStyle = 'rgba(214, 229, 255, 0.4)';
    for (const line of constellations) {
      ctx.beginPath();
      line.forEach((idx, i) => {
        const s = stars[idx];
        if (i === 0) ctx.moveTo(s.x, s.y);
        else ctx.lineTo(s.x, s.y);
      });
      ctx.stroke();
    }
    for (const s of stars) {
      ctx.fillStyle = 'rgba(240, 246, 255, 0.9)';
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(160, 200, 255, 0.22)';
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r * 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = 'rgba(188, 209, 238, 0.35)';
    ctx.lineWidth = 1;
    ctx.strokeRect(14, 14, 484, 484);
    ctx.fillStyle = 'rgba(219, 230, 246, 0.65)';
    ctx.font = 'italic 16px Georgia';
    ctx.fillText('a chart of small heavens', 30, 490);
    return toTexture(canvas);
  });
}

export function windowTexture(kind = 'day') {
  return cached(`window-${kind}`, () => {
    const { canvas, ctx } = makeCanvas(320, 420);
    const night = kind === 'night';
    const g = ctx.createLinearGradient(0, 0, 0, 420);
    if (night) {
      g.addColorStop(0, '#091226');
      g.addColorStop(0.5, '#1c2c4a');
      g.addColorStop(1, '#5b5c71');
    } else {
      g.addColorStop(0, '#7aa8cf');
      g.addColorStop(0.4, '#c6d8df');
      g.addColorStop(0.72, '#f3c893');
      g.addColorStop(1, '#dd9a70');
    }
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 320, 420);

    if (night) {
      for (let i = 0; i < 90; i++) {
        const x = Math.random() * 320;
        const y = Math.random() * 300;
        const r = Math.random() * 1.7 + 0.3;
        ctx.fillStyle = `rgba(240, 244, 255, ${0.35 + Math.random() * 0.6})`;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      const mg = ctx.createRadialGradient(235, 100, 4, 235, 100, 60);
      mg.addColorStop(0, 'rgba(255, 252, 235, 1)');
      mg.addColorStop(0.35, 'rgba(238, 243, 255, 0.95)');
      mg.addColorStop(1, 'rgba(180, 205, 255, 0)');
      ctx.fillStyle = mg;
      ctx.beginPath();
      ctx.arc(235, 100, 60, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#eef3ff';
      ctx.beginPath();
      ctx.arc(235, 100, 21, 0, Math.PI * 2);
      ctx.fill();
    } else {
      const sg = ctx.createRadialGradient(225, 120, 3, 225, 120, 70);
      sg.addColorStop(0, 'rgba(255, 250, 220, 1)');
      sg.addColorStop(0.3, 'rgba(255, 236, 178, 0.95)');
      sg.addColorStop(1, 'rgba(255, 220, 150, 0)');
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.arc(225, 120, 70, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
      for (const [cx, cy, s] of [[80, 95, 1], [140, 70, 0.7], [260, 165, 0.5]]) {
        ctx.beginPath();
        ctx.ellipse(cx, cy, 34 * s, 13 * s, 0.03, 0, Math.PI * 2);
        ctx.ellipse(cx + 24 * s, cy - 7 * s, 24 * s, 9 * s, 0.03, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // A tiny floating island in the distance.
    ctx.fillStyle = night ? 'rgba(19, 24, 35, 0.92)' : 'rgba(78, 91, 73, 0.85)';
    ctx.beginPath();
    ctx.ellipse(160, 296, 105, 24, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(60, 296);
    ctx.quadraticCurveTo(150, 390, 255, 300);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = night ? 'rgba(13, 18, 27, 0.9)' : 'rgba(46, 60, 45, 0.9)';
    ctx.beginPath();
    ctx.ellipse(160, 293, 106, 19, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = night ? '#151d2a' : '#4f6a4b';
    for (const [tx, ty, ts] of [[120, 262, 1], [165, 268, 1.25], [205, 264, 0.8]]) {
      ctx.beginPath();
      ctx.moveTo(tx, ty + 12 * ts);
      ctx.lineTo(tx - 9 * ts, ty - 10 * ts);
      ctx.lineTo(tx + 9 * ts, ty - 10 * ts);
      ctx.closePath();
      ctx.fill();
    }
    if (!night) {
      ctx.fillStyle = 'rgba(92, 112, 96, 0.7)';
      for (const [hx, hz] of [[140, 286], [175, 288], [190, 283]]) {
        ctx.fillRect(hx, hz, 8, 6);
      }
    }

    // Soft window framing inside the glass.
    ctx.fillStyle = 'rgba(30, 35, 38, 0.2)';
    ctx.fillRect(0, 0, 320, 10);
    ctx.fillRect(0, 410, 320, 10);
    ctx.fillRect(0, 0, 10, 420);
    ctx.fillRect(310, 0, 10, 420);
    return toTexture(canvas);
  });
}

export function paintingTexture() {
  return cached('painting', () => {
    const { canvas, ctx } = makeCanvas(320, 240);
    const g = ctx.createLinearGradient(0, 0, 0, 240);
    g.addColorStop(0, '#9dbfd3');
    g.addColorStop(0.6, '#f2d3a1');
    g.addColorStop(1, '#b6945d');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 320, 240);
    ctx.fillStyle = '#e8c386';
    ctx.beginPath();
    ctx.arc(240, 70, 28, 0, Math.PI * 2);
    ctx.fill();
    const layers = [
      ['#6d835a', 130],
      ['#566c49', 155],
      ['#3f5236', 180],
    ];
    for (const [color, base] of layers) {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, 240);
      ctx.lineTo(0, base);
      ctx.quadraticCurveTo(70, base - 30, 150, base + 4);
      ctx.quadraticCurveTo(235, base + 35, 320, base - 8);
      ctx.lineTo(320, 240);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillStyle = '#3b4a31';
    ctx.beginPath();
    ctx.arc(98, 145, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(95, 155, 6, 34);
    ctx.fillStyle = 'rgba(243, 231, 202, 0.65)';
    for (let i = 0; i < 40; i++) {
      ctx.fillRect(Math.random() * 320, 40 + Math.random() * 160, 1.5, 4);
    }
    ctx.strokeStyle = 'rgba(64, 48, 29, 0.3)';
    ctx.lineWidth = 2;
    ctx.strokeRect(2, 2, 316, 236);
    return toTexture(canvas);
  });
}

export function tileTexture() {
  return cached('tile', () => {
    const { canvas, ctx } = makeCanvas(512, 512);
    ctx.fillStyle = '#514f4a';
    ctx.fillRect(0, 0, 512, 512);
    const size = 128;
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        const tone = 0.8 + Math.random() * 0.3;
        ctx.fillStyle = `rgb(${Math.round(100 * tone)}, ${Math.round(101 * tone)}, ${Math.round(95 * tone)})`;
        ctx.beginPath();
        ctx.roundRect(c * size + 4, r * size + 4, size - 8, size - 8, 5);
        ctx.fill();
        ctx.strokeStyle = 'rgba(230, 224, 208, 0.08)';
        ctx.strokeRect(c * size + 12, r * size + 12, size - 24, size - 24);
        for (let i = 0; i < 6; i++) {
          ctx.strokeStyle = 'rgba(36, 35, 32, 0.18)';
          ctx.beginPath();
          ctx.moveTo(c * size + 15 + Math.random() * 90, r * size + 15);
          ctx.lineTo(c * size + 15 + Math.random() * 90, r * size + size - 15);
          ctx.stroke();
        }
      }
    }
    return toTexture(canvas, { repeatX: 1.6, repeatY: 1.6 });
  });
}

export function makeGlowTexture() {
  return cached('glow', () => {
    const { canvas, ctx } = makeCanvas(128, 128);
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.3, 'rgba(255,240,200,0.85)');
    g.addColorStop(0.7, 'rgba(255,200,120,0.25)');
    g.addColorStop(1, 'rgba(255,190,100,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    return toTexture(canvas);
  });
}

export const interiorAssets = {
  floorTexture,
  wallTexture,
  stoneWallTexture,
  rugTexture,
  quiltTexture,
  starChartTexture,
  windowTexture,
  paintingTexture,
  tileTexture,
  makeGlowTexture,
};
