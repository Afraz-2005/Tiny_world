import * as THREE from 'three';
import { makeGlowTexture } from './interiorAssets.js';
import { clamp, TAU } from '../utils/math.js';

export function mat(color, options = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: 0.88,
    metalness: 0,
    ...options,
  });
}

export function addBox(parent, w, h, d, material, x, y, z, options = {}) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  mesh.position.set(x, y, z);
  mesh.rotation.set(options.rx || 0, options.ry || 0, options.rz || 0);
  mesh.castShadow = options.castShadow !== false;
  mesh.receiveShadow = options.receiveShadow !== false;
  parent.add(mesh);
  return mesh;
}

export function addCylinder(parent, rTop, rBottom, h, material, x, y, z, options = {}) {
  const mesh = new THREE.Mesh(
    new THREE.CylinderGeometry(rTop, rBottom, h, options.segments || 14, 1, options.openEnded || false),
    material
  );
  mesh.position.set(x, y, z);
  mesh.rotation.set(options.rx || 0, options.ry || 0, options.rz || 0);
  mesh.castShadow = options.castShadow !== false;
  mesh.receiveShadow = options.receiveShadow !== false;
  parent.add(mesh);
  return mesh;
}

export function addSphere(parent, radius, material, x, y, z, options = {}) {
  const mesh = new THREE.Mesh(
    new THREE.SphereGeometry(radius, options.widthSegments || 16, options.heightSegments || 12),
    material
  );
  mesh.position.set(x, y, z);
  mesh.scale.set(options.sx || 1, options.sy || 1, options.sz || 1);
  mesh.castShadow = options.castShadow !== false;
  mesh.receiveShadow = options.receiveShadow !== false;
  parent.add(mesh);
  return mesh;
}

export function addTorus(parent, radius, tube, material, x, y, z, options = {}) {
  const mesh = new THREE.Mesh(
    new THREE.TorusGeometry(radius, tube, options.radialSegments || 8, options.tubularSegments || 24),
    material
  );
  mesh.position.set(x, y, z);
  mesh.rotation.set(options.rx || 0, options.ry || 0, options.rz || 0);
  mesh.castShadow = options.castShadow !== false;
  mesh.receiveShadow = options.receiveShadow !== false;
  parent.add(mesh);
  return mesh;
}

const invisibleMaterial = new THREE.MeshBasicMaterial({
  transparent: true,
  opacity: 0,
  depthWrite: false,
  colorWrite: false,
});

export function addHotspot(parent, { id, x, y, z, radius = 0.4, title, subtitle, label, actionId }) {
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 8, 6), invisibleMaterial);
  mesh.position.set(x, y, z);
  mesh.userData.hotspot = {
    id,
    title,
    subtitle,
    label,
    actionId: actionId || id,
  };
  mesh.renderOrder = 0;
  parent.add(mesh);
  return mesh;
}

export function archGeometry(width, height, depth = 0.03) {
  const r = width / 2;
  const shape = new THREE.Shape();
  shape.moveTo(-r, 0);
  shape.lineTo(r, 0);
  shape.lineTo(r, height - r);
  shape.absarc(0, height - r, r, 0, Math.PI, false);
  shape.lineTo(-r, 0);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: false,
    curveSegments: 18,
  });
  geo.translate(0, -height / 2, -depth / 2);
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    uv.setXY(i, pos.getX(i) / width + 0.5, pos.getY(i) / height + 0.5);
  }
  uv.needsUpdate = true;
  return geo;
}

// An arch-shaped picture frame: the outer arch minus the opening. Unlike a
// solid plaque, this leaves the middle genuinely open, so whatever is behind
// the wall can be seen through the glass.
export function archRingGeometry(outerWidth, outerHeight, innerWidth, innerHeight, depth = 0.03) {
  const or = outerWidth / 2;
  const ir = innerWidth / 2;
  const border = (outerWidth - innerWidth) / 2;
  const shape = new THREE.Shape();
  shape.moveTo(-or, 0);
  shape.lineTo(or, 0);
  shape.lineTo(or, outerHeight - or);
  shape.absarc(0, outerHeight - or, or, 0, Math.PI, false);
  shape.lineTo(-or, 0);

  const hole = new THREE.Path();
  const y0 = border;
  hole.moveTo(-ir, y0);
  hole.lineTo(ir, y0);
  hole.lineTo(ir, y0 + innerHeight - ir);
  hole.absarc(0, y0 + innerHeight - ir, ir, 0, Math.PI, false);
  hole.lineTo(-ir, y0);
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: false,
    curveSegments: 20,
  });
  geo.translate(0, -outerHeight / 2, -depth / 2);
  return geo;
}

export function makeWindow({
  width = 1.25,
  height = 1.9,
  glassMaterial,
  frameMaterial,
  depth = 0.08,
}) {
  const group = new THREE.Group();
  const frameOuter = new THREE.Mesh(
    archRingGeometry(width + 0.16, height + 0.16, width, height, Math.max(0.14, depth)),
    frameMaterial
  );
  frameOuter.position.z = -0.085;
  frameOuter.castShadow = true;
  group.add(frameOuter);
  const glass2 = new THREE.Mesh(archGeometry(width, height, 0.02), glassMaterial);
  glass2.position.z = 0.018;
  glass2.receiveShadow = true;
  group.add(glass2);
  const barV = new THREE.Mesh(new THREE.BoxGeometry(0.045, height * 0.9, 0.04), frameMaterial);
  barV.position.set(0, -0.03, 0.05);
  group.add(barV);
  const barH = new THREE.Mesh(new THREE.BoxGeometry(width * 0.92, 0.045, 0.04), frameMaterial);
  barH.position.set(0, 0.06, 0.05);
  group.add(barH);
  const sill = new THREE.Mesh(new THREE.BoxGeometry(width + 0.28, 0.08, 0.24), frameMaterial);
  sill.position.set(0, -height / 2 - 0.06, 0.04);
  sill.castShadow = true;
  group.add(sill);
  return { group, glass: glass2 };
}

export function createFlame(parent, { x = 0, y = 0, z = 0, scale = 1, light = true, lightColor = '#ff9c4a', intensity = 2.2 } = {}) {
  const group = new THREE.Group();
  group.position.set(x, y, z);
  parent.add(group);
  const colors = [
    { color: '#ffdd9a', h: 0.34, r: 0.1, opacity: 0.95 },
    { color: '#ffac4d', h: 0.44, r: 0.13, opacity: 0.8 },
    { color: '#e8622e', h: 0.52, r: 0.17, opacity: 0.55 },
  ];
  const flames = [];
  for (const spec of colors) {
    const m = new THREE.Mesh(
      new THREE.ConeGeometry(spec.r, spec.h, 7),
      new THREE.MeshBasicMaterial({
        color: spec.color,
        transparent: true,
        opacity: spec.opacity,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      })
    );
    m.position.y = spec.h / 2;
    group.add(m);
    flames.push(m);
  }
  group.scale.setScalar(scale);
  let pointLight = null;
  if (light) {
    pointLight = new THREE.PointLight(lightColor, intensity, 5.5, 2);
    pointLight.position.set(0, 0.35 * scale, 0);
    group.add(pointLight);
  }
  function update(time, boost = 1) {
    const flicker = 0.85 + Math.sin(time * 9.1) * 0.09 + Math.sin(time * 17.3 + 1.7) * 0.06;
    for (let i = 0; i < flames.length; i++) {
      const f = flames[i];
      const wave = Math.sin(time * (7 + i * 2.3) + i * 2.1) * 0.08;
      f.scale.set(0.9 + wave * 0.3 + (boost - 1) * 0.16, flicker * (1 + i * 0.07) * boost, 0.9 + wave * 0.3);
      f.rotation.z = Math.sin(time * 4.3 + i) * 0.08;
      f.rotation.x = Math.cos(time * 3.7 + i * 1.3) * 0.07;
    }
    if (pointLight) {
      pointLight.intensity = intensity * flicker * boost;
    }
  }
  return { group, update, light: pointLight, flames };
}

export function createSteam(parent, {
  x = 0,
  y = 0,
  z = 0,
  count = 10,
  color = '#eee7db',
  size = 0.34,
  rise = 1.25,
  spread = 0.2,
  speed = 0.22,
  opacity = 0.24,
} = {}) {
  const group = new THREE.Group();
  group.position.set(x, y, z);
  parent.add(group);
  const sprites = [];
  for (let i = 0; i < count; i++) {
    const material = new THREE.SpriteMaterial({
      map: makeGlowTexture(),
      color,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });
    const sprite = new THREE.Sprite(material);
    sprite.userData.phase = (i / count) * 0.9 + Math.random() * 0.1;
    sprite.userData.speed = speed * (0.8 + Math.random() * 0.4);
    sprite.userData.sway = 0.15 + Math.random() * 0.2;
    sprite.userData.phase2 = Math.random() * TAU;
    group.add(sprite);
    sprites.push(sprite);
  }
  function update(time, intensity = 1) {
    for (const sprite of sprites) {
      const t = (time * sprite.userData.speed + sprite.userData.phase) % 1;
      const sway = sprite.userData.sway;
      sprite.position.set(
        Math.sin(time * 0.7 + sprite.userData.phase2) * sway * (0.3 + t) + (sprite.userData.phase2 - Math.PI) * 0.02,
        t * rise,
        Math.cos(time * 0.53 + sprite.userData.phase2) * sway * 0.4
      );
      const s = size * (0.35 + t * 1.65);
      sprite.scale.setScalar(s);
      sprite.material.opacity = Math.sin(Math.PI * Math.min(1, t * 1.08)) * opacity * intensity;
      sprite.material.rotation = time * 0.12 + sprite.userData.phase2;
    }
  }
  return { group, update };
}

export function glyphTexture(glyph, font = '48px Georgia') {
  const key = `glyph:${glyph}:${font}`;
  if (glyphTexture.cache.has(key)) return glyphTexture.cache.get(key);
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 128, 128);
  ctx.font = font;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffffff';
  ctx.shadowColor = 'rgba(255, 235, 190, 0.85)';
  ctx.shadowBlur = 12;
  ctx.fillText(glyph, 64, 68);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  glyphTexture.cache.set(key, texture);
  return texture;
}
glyphTexture.cache = new Map();

export function createGlyphField(parent, {
  glyphs = ['♪', '♫'],
  color = '#ffe2a2',
  count = 7,
  origin = new THREE.Vector3(),
  rise = 1.7,
  radius = 0.5,
  speed = 0.35,
  size = 0.22,
} = {}) {
  const group = new THREE.Group();
  group.position.copy(origin);
  parent.add(group);
  const sprites = [];
  for (let i = 0; i < count; i++) {
    const material = new THREE.SpriteMaterial({
      map: glyphTexture(glyphs[i % glyphs.length]),
      color,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
    });
    const sprite = new THREE.Sprite(material);
    sprite.userData.phase = i / count + Math.random() * 0.08;
    sprite.userData.angle = Math.random() * TAU;
    sprite.userData.radius = radius * (0.4 + Math.random() * 0.8);
    sprite.userData.speed = speed * (0.8 + Math.random() * 0.5);
    group.add(sprite);
    sprites.push(sprite);
  }
  function update(time, intensity = 1) {
    for (const sprite of sprites) {
      const t = (time * sprite.userData.speed + sprite.userData.phase) % 1;
      const angle = sprite.userData.angle + t * 2.4;
      sprite.position.set(
        Math.cos(angle) * sprite.userData.radius * (0.7 + t * 0.7),
        t * rise,
        Math.sin(angle) * sprite.userData.radius * 0.55
      );
      sprite.scale.setScalar(size * (0.7 + t * 0.8));
      sprite.material.opacity = Math.sin(Math.PI * Math.min(1, t * 1.05)) * intensity;
      sprite.material.rotation = Math.sin(time * 1.2 + sprite.userData.angle) * 0.15;
    }
  }
  return { group, update };
}

export function createCat(parent) {
  const group = new THREE.Group();
  parent.add(group);
  const fur = mat('#c98248', { roughness: 0.95 });
  const furLight = mat('#e3b37a', { roughness: 0.95 });
  const dark = mat('#5c3a28', { roughness: 0.9 });
  const body = addSphere(group, 0.23, fur, 0, 0.16, 0, { sx: 1.25, sy: 0.82, sz: 0.95 });
  const belly = addSphere(group, 0.16, furLight, 0.02, 0.1, 0.13, { sx: 1.1, sy: 0.55, sz: 0.5 });
  const head = new THREE.Group();
  head.position.set(0.19, 0.28, 0.12);
  group.add(head);
  addSphere(head, 0.14, fur, 0, 0, 0, { sx: 1, sy: 0.92, sz: 0.94 });
  addSphere(head, 0.08, furLight, 0.025, -0.035, 0.09, { sy: 0.8, sz: 0.65 });
  for (const side of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.11, 4), fur);
    ear.position.set(0.13 * side, 0.12, -0.02);
    ear.rotation.z = -0.22 * side;
    head.add(ear);
    const inner = new THREE.Mesh(new THREE.ConeGeometry(0.028, 0.06, 4), furLight);
    inner.position.set(0.13 * side, 0.12, 0.006);
    inner.rotation.z = -0.22 * side;
    head.add(inner);
    const eye = addBox(head, 0.035, 0.012, 0.01, dark, 0.085 * side, 0.02, 0.13, { castShadow: false });
    eye.rotation.z = 0.25 * side;
    for (let w = 0; w < 2; w++) {
      const whisker = new THREE.Mesh(new THREE.CylinderGeometry(0.0025, 0.0025, 0.16, 3), dark);
      whisker.position.set(0.11 * side, -0.025 + w * 0.025, 0.12);
      whisker.rotation.z = Math.PI / 2 + side * (w ? 0.2 : -0.2);
      whisker.rotation.y = 0.4 * side;
      head.add(whisker);
    }
  }
  const tailCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.22, 0.12, 0.02),
    new THREE.Vector3(-0.38, 0.1, 0.12),
    new THREE.Vector3(-0.44, 0.2, 0.26),
    new THREE.Vector3(-0.32, 0.32, 0.32),
  ]);
  const tail = new THREE.Mesh(new THREE.TubeGeometry(tailCurve, 12, 0.035, 5, false), fur);
  tail.castShadow = true;
  group.add(tail);

  for (let i = 0; i < 4; i++) {
    const paw = addSphere(group, 0.05, furLight, 0.24 + (i % 2) * 0.1, 0.035, -0.12 + Math.floor(i / 2) * 0.22, {
      sx: 1.5,
      sy: 0.55,
      sz: 0.9,
    });
    paw.castShadow = true;
  }

  const hearts = createGlyphField(group, {
    glyphs: ['♥'],
    color: '#ff9db0',
    count: 5,
    origin: new THREE.Vector3(0.1, 0.3, 0.1),
    rise: 0.9,
    radius: 0.35,
    speed: 0.33,
    size: 0.15,
  });

  const state = { pet: -1, stretch: 0 };
  function trigger() {
    state.pet = 0;
    state.stretch = 0;
  }
  function update(time, dt) {
    const breath = 1 + Math.sin(time * 1.3) * 0.025;
    body.scale.set(1.25 * breath, 0.82 * breath, 0.95);
    tail.rotation.y = Math.sin(time * 0.8) * 0.12;
    head.rotation.x = Math.sin(time * 0.35) * 0.05;
    if (state.pet >= 0) {
      state.pet += dt;
      const t = clamp(state.pet / 1.9, 0, 1);
      const bounce = Math.sin(clamp(t * 5, 0, Math.PI)) * 0.05;
      group.position.y = bounce;
      head.rotation.z = Math.sin(time * 10) * 0.12 * (1 - t);
      hearts.update(time * 1.8, Math.sin(Math.PI * t));
      if (t >= 1) state.pet = -1;
    } else {
      group.position.y = 0;
      head.rotation.z = 0;
      hearts.update(time, 0);
    }
  }
  return { group, update, trigger, state };
}

export function createRoomLights(scene, { warm = '#ffbd7c', intensity = 2.2, windowColor = '#ffd9a3', windowIntensity = 0.7 } = {}) {
  const hemi = new THREE.HemisphereLight('#ffe4c4', '#40342c', 0.62);
  scene.add(hemi);
  const ambient = new THREE.AmbientLight('#ffe9cf', 0.28);
  scene.add(ambient);
  const main = new THREE.PointLight(warm, intensity, 13, 2);
  main.position.set(0, 2.75, 1.4);
  main.castShadow = true;
  main.shadow.mapSize.set(1024, 1024);
  main.shadow.bias = -0.0015;
  main.shadow.normalBias = 0.03;
  main.shadow.camera.far = 12;
  scene.add(main);
  const windowLight = new THREE.PointLight(windowColor, windowIntensity, 8, 2);
  windowLight.position.set(0, 2, -2.2);
  scene.add(windowLight);
  // Soft fill from the open fourth wall keeps the cutaway readable.
  const fill = new THREE.PointLight('#ffd7a8', 4.2, 12, 2);
  fill.position.set(0, 2.15, 3.2);
  scene.add(fill);
  return { hemi, ambient, main, windowLight, fill };
}

export function starField({
  count = 100,
  width = 2.5,
  height = 1.8,
  z = 0,
  color = '#dbe9ff',
  seed = 1,
} = {}) {
  const random = (() => {
    let s = seed;
    return () => {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
  })();
  const group = new THREE.Group();
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (random() - 0.5) * width;
    positions[i * 3 + 1] = (random() - 0.5) * height;
    positions[i * 3 + 2] = z + (random() - 0.5) * 0.1;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const material = new THREE.PointsMaterial({
    color,
    size: 0.035,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    map: makeGlowTexture(),
    sizeAttenuation: true,
    toneMapped: false,
  });
  const points = new THREE.Points(geo, material);
  group.add(points);

  const lineMaterial = new THREE.LineBasicMaterial({
    color: '#9dc4ff',
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
  });
  const lines = new THREE.Group();
  const constellationSets = [
    [0, 7, 15, 24, 32],
    [4, 12, 21, 27, 38],
    [55, 64, 72, 81, 90],
  ];
  for (const set of constellationSets) {
    const linePositions = [];
    for (let i = 0; i < set.length - 1; i++) {
      const a = set[i] % count;
      const b = set[i + 1] % count;
      linePositions.push(positions[a * 3], positions[a * 3 + 1], positions[a * 3 + 2]);
      linePositions.push(positions[b * 3], positions[b * 3 + 1], positions[b * 3 + 2]);
    }
    const lgeo = new THREE.BufferGeometry();
    lgeo.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
    lines.add(new THREE.LineSegments(lgeo, lineMaterial.clone()));
  }
  group.add(lines);

  function setOpacity(value) {
    material.opacity = value;
    for (const line of lines.children) line.material.opacity = value * 0.65;
    group.visible = value > 0.005;
  }
  setOpacity(0);
  return { group, points, lines, setOpacity, material };
}
