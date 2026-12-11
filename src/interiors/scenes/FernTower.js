import * as THREE from 'three';
import {
  stoneWallTexture,
  tileTexture,
  rugTexture,
  starChartTexture,
  paintingTexture,
} from '../interiorAssets.js';
import {
  mat,
  addBox,
  addCylinder,
  addSphere,
  addTorus,
  addHotspot,
  makeWindow,
  createFlame,
  createRoomLights,
  starField,
  glyphTexture,
} from '../props.js';
import { clamp, easeOutCubic, TAU } from '../../utils/math.js';
import { painterlyWoodTexture, woolTexture } from '../../utils/brushTextures.js';

function connect(parent, a, b, radius, material, segments = 6) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, len, segments), material);
  mesh.position.copy(a).add(b).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

export function buildFernTower(context = {}) {
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2('#181d27', 0.028);

  const wood = mat('#d4bfa1', {
    map: painterlyWoodTexture('#7d5638', '#523522'),
    bumpMap: painterlyWoodTexture('#7d5638', '#523522'),
    bumpScale: 0.018,
    roughness: 0.9,
  });
  const darkWood = mat('#dccdb7', {
    map: painterlyWoodTexture('#4b3320', '#2b1a0e'),
    bumpMap: painterlyWoodTexture('#4b3320', '#2b1a0e'),
    bumpScale: 0.018,
    roughness: 0.94,
  });
  const stone = mat('#ffffff', { map: stoneWallTexture(), roughness: 0.98, side: THREE.DoubleSide });
  const iron = mat('#37352f', { roughness: 0.45, metalness: 0.6 });
  const brass = mat('#c7a25d', { roughness: 0.3, metalness: 0.7 });
  const copper = mat('#b7794d', { roughness: 0.4, metalness: 0.5 });
  const cream = mat('#f0e3c8', { roughness: 0.9 });
  const paper = mat('#efe6d1', { roughness: 0.96 });
  const navy = mat('#162238', { roughness: 0.95 });
  const blueRug = new THREE.MeshStandardMaterial({
    map: rugTexture('#3d566a'),
    bumpMap: rugTexture('#3d566a'),
    bumpScale: 0.014,
    roughness: 1,
    side: THREE.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -1,
  });

  const arc = Math.PI * 2 - 1.35;
  const thetaStart = 0.675;

  // Floor.
  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(3.15, 64),
    mat('#ffffff', { map: tileTexture(), roughness: 0.82 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);
  const rim = new THREE.Mesh(new THREE.RingGeometry(3.0, 3.17, 64), darkWood);
  rim.rotation.x = -Math.PI / 2;
  rim.position.y = 0.012;
  scene.add(rim);

  // Walls. The back bay is built around the arched window instead of behind
  // it, so the opening is a real way out to the island.
  const windowAngle = 0.27;
  const windowBottom = 1.045;
  const windowTop = 3.455;
  const wallLeft = new THREE.Mesh(
    new THREE.CylinderGeometry(3.08, 3.14, 3.8, 40, 1, true, thetaStart, Math.PI - windowAngle - thetaStart),
    stone
  );
  wallLeft.position.y = 1.9;
  wallLeft.receiveShadow = true;
  wallLeft.castShadow = true;
  scene.add(wallLeft);
  const wallRight = new THREE.Mesh(
    new THREE.CylinderGeometry(3.08, 3.14, 3.8, 40, 1, true, Math.PI + windowAngle, thetaStart + arc - Math.PI - windowAngle),
    stone
  );
  wallRight.position.y = 1.9;
  wallRight.receiveShadow = true;
  wallRight.castShadow = true;
  scene.add(wallRight);
  const wallUnder = new THREE.Mesh(
    new THREE.CylinderGeometry(3.08, 3.14, windowBottom, 40, 1, true, Math.PI - windowAngle, windowAngle * 2),
    stone
  );
  wallUnder.position.y = windowBottom / 2;
  wallUnder.receiveShadow = true;
  wallUnder.castShadow = true;
  scene.add(wallUnder);
  const wallOver = new THREE.Mesh(
    new THREE.CylinderGeometry(3.08, 3.14, 3.8 - windowTop, 40, 1, true, Math.PI - windowAngle, windowAngle * 2),
    stone
  );
  wallOver.position.y = (windowTop + 3.8) / 2;
  wallOver.receiveShadow = true;
  wallOver.castShadow = true;
  scene.add(wallOver);
  {
    const plate = new THREE.Shape();
    const halfW = 0.85;
    const halfH = 1.22;
    plate.moveTo(-halfW, -halfH);
    plate.lineTo(halfW, -halfH);
    plate.lineTo(halfW, halfH);
    plate.lineTo(-halfW, halfH);
    plate.closePath();
    const archW = 1.66;
    const archH = 2.41;
    const r = archW / 2;
    const hole = new THREE.Path();
    hole.moveTo(-r, -archH / 2);
    hole.lineTo(r, -archH / 2);
    hole.lineTo(r, archH / 2 - r);
    hole.absarc(0, archH / 2 - r, r, 0, Math.PI, false);
    hole.lineTo(-r, -archH / 2);
    plate.holes.push(hole);
    const plateGeo = new THREE.ExtrudeGeometry(plate, { depth: 0.02, bevelEnabled: false, curveSegments: 20 });
    const filler = new THREE.Mesh(plateGeo, stone);
    filler.position.set(0, 2.25, -3.06);
    filler.receiveShadow = true;
    scene.add(filler);
  }
  const wainscot = new THREE.Mesh(
    new THREE.CylinderGeometry(3.06, 3.1, 0.95, 40, 1, true, thetaStart, arc),
    mat('#65462f', { roughness: 0.93, side: THREE.DoubleSide })
  );
  wainscot.position.y = 0.475;
  scene.add(wainscot);
  const wainscotTrim = new THREE.Mesh(
    new THREE.CylinderGeometry(3.09, 3.09, 0.07, 40, 1, true, thetaStart, arc),
    darkWood
  );
  wainscotTrim.position.y = 0.97;
  scene.add(wainscotTrim);
  const wallBandLeft = new THREE.Mesh(
    new THREE.CylinderGeometry(3.11, 3.11, 0.13, 40, 1, true, thetaStart, Math.PI - windowAngle - thetaStart),
    darkWood
  );
  wallBandLeft.position.y = 3.15;
  scene.add(wallBandLeft);
  const wallBandRight = new THREE.Mesh(
    new THREE.CylinderGeometry(3.11, 3.11, 0.13, 40, 1, true, Math.PI + windowAngle, thetaStart + arc - Math.PI - windowAngle),
    darkWood
  );
  wallBandRight.position.y = 3.15;
  scene.add(wallBandRight);

  // Ceiling with painted stars.
  const ceiling = new THREE.Mesh(new THREE.CircleGeometry(3.1, 48), navy);
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.y = 3.82;
  scene.add(ceiling);
  const ceilingStars = starField({ count: 90, width: 5.2, height: 5.2, seed: 67 });
  ceilingStars.group.rotation.x = -Math.PI / 2;
  ceilingStars.group.position.y = 3.79;
  ceilingStars.setOpacity(0.75);
  scene.add(ceilingStars.group);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU;
    connect(
      scene,
      new THREE.Vector3(0, 3.78, 0),
      new THREE.Vector3(Math.cos(a) * 3.02, 3.22, Math.sin(a) * 3.02),
      0.045,
      darkWood,
      5
    );
  }
  const rimArc = Math.PI * 2 - 0.7;
  const rimTorus = new THREE.Mesh(new THREE.TorusGeometry(3.02, 0.05, 8, 48, rimArc), darkWood);
  rimTorus.position.y = 3.22;
  rimTorus.rotation.set(Math.PI / 2, 0, -Math.PI / 2 + 0.35);
  rimTorus.castShadow = true;
  scene.add(rimTorus);
  addCylinder(scene, 0.1, 0.14, 0.62, darkWood, 0, 3.5, 0);

  // Front arch posts.
  for (const side of [-1, 1]) {
    addCylinder(scene, 0.085, 0.11, 3.1, darkWood, side * 2.4, 1.55, 2.05);
  }
  addBox(scene, 5.1, 0.17, 0.2, darkWood, 0, 3.08, 2.05);

  // Arched window at the back.
  const windowGroup = new THREE.Group();
  windowGroup.position.set(0, 2.25, -2.98);
  scene.add(windowGroup);
  const glassMaterial = new THREE.MeshStandardMaterial({
    color: '#e6efff',
    transparent: true,
    opacity: 0.1,
    roughness: 0.06,
    metalness: 0.05,
    emissive: new THREE.Color('#9bbcff'),
    emissiveIntensity: 0.03,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const windowBuild = makeWindow({
    width: 1.5,
    height: 2.25,
    glassMaterial,
    frameMaterial: darkWood,
    depth: 0.11,
  });
  windowGroup.add(windowBuild.group);
  addBox(windowGroup, 1.85, 0.1, 0.34, wood, 0, -1.17, 0.04);
  for (let i = 0; i < 2; i++) {
    addCylinder(windowGroup, 0.06, 0.07, 0.15, mat('#809a86', { roughness: 0.9 }), -0.5 + i * 0.16, -1.08, 0.08);
  }

  // The star vista revealed by the telescope.
  const vista = starField({ count: 180, width: 1.35, height: 2.0, seed: 123, color: '#dbe9ff' });
  vista.group.position.set(0, 2.28, -2.88);
  scene.add(vista.group);
  const vistaGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glyphTexture('✦'),
      color: '#a8ccff',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
    })
  );
  vistaGlow.position.set(0, 2.55, -2.86);
  vistaGlow.scale.setScalar(0.7);
  scene.add(vistaGlow);

  // Rug.
  const rug = new THREE.Mesh(new THREE.CircleGeometry(1.75, 48), blueRug);
  rug.rotation.x = -Math.PI / 2;
  rug.scale.set(1.2, 1, 1);
  rug.position.set(0.15, 0.016, 0.2);
  rug.receiveShadow = true;
  scene.add(rug);

  // Wall star chart.
  const chart = new THREE.Group();
  chart.position.set(-2.72, 2.15, -0.95);
  chart.rotation.y = Math.PI / 2;
  scene.add(chart);
  addBox(chart, 1.5, 1.5, 0.06, darkWood, 0, 0, 0);
  const chartPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(1.34, 1.34),
    new THREE.MeshStandardMaterial({
      map: starChartTexture(),
      roughness: 0.85,
      emissive: new THREE.Color('#3a568f'),
      emissiveIntensity: 0.18,
    })
  );
  chartPlane.position.z = 0.04;
  chart.add(chartPlane);

  // Desk.
  const desk = new THREE.Group();
  desk.position.set(-1.75, 0, -1.62);
  desk.rotation.y = 0.28;
  scene.add(desk);
  addBox(desk, 1.95, 0.09, 1.0, wood, 0, 0.82, 0);
  for (const [x, z] of [[-0.82, -0.34], [0.82, -0.34], [-0.82, 0.34], [0.82, 0.34]]) {
    addBox(desk, 0.07, 0.78, 0.07, darkWood, x, 0.4, z);
  }
  addBox(desk, 1.88, 0.07, 0.1, darkWood, 0, 0.4, -0.38);
  // Open book.
  const bookGroup = new THREE.Group();
  bookGroup.position.set(-0.25, 0.87, 0.05);
  bookGroup.rotation.y = -0.18;
  desk.add(bookGroup);
  addBox(bookGroup, 0.62, 0.035, 0.45, darkWood, 0, 0, 0);
  const pageL = addBox(bookGroup, 0.29, 0.025, 0.42, paper, -0.15, 0.035, 0, { ry: 0.04 });
  const pageR = addBox(bookGroup, 0.29, 0.025, 0.42, paper, 0.15, 0.035, 0, { ry: -0.04 });
  for (let side = -1; side <= 1; side += 2) {
    for (let i = 0; i < 6; i++) {
      addBox(bookGroup, 0.17, 0.003, 0.008, mat('#7f7462', { roughness: 1 }), side * 0.14, 0.052, -0.13 + i * 0.045, {
        castShadow: false,
      });
    }
    addBox(bookGroup, 0.07, 0.004, 0.03, mat('#9e4d44', { roughness: 1 }), side * 0.16, 0.052, -0.155, {
      castShadow: false,
    });
    for (let i = 0; i < 3; i++) {
      const star = new THREE.Mesh(
        new THREE.SphereGeometry(0.006, 4, 3),
        new THREE.MeshBasicMaterial({ color: '#6f88b8', toneMapped: false })
      );
      star.position.set(side * 0.14 + (i - 1) * 0.03, 0.054, 0.01 + i * 0.06);
      bookGroup.add(star);
    }
  }
  const flipPivot = new THREE.Group();
  flipPivot.position.set(0.02, 0.052, 0);
  bookGroup.add(flipPivot);
  const flippingPage = addBox(flipPivot, 0.28, 0.006, 0.4, paper, 0.14, 0, 0, { castShadow: false });
  flippingPage.visible = false;
  const bookHotspot = addHotspot(bookGroup, {
    id: 'book',
    x: 0,
    y: 0.1,
    z: 0,
    radius: 0.35,
    title: 'The star atlas',
    subtitle: 'Every page is a different sky.',
    label: 'Turn the page',
  });

  // Desk clutter.
  addCylinder(desk, 0.055, 0.06, 0.12, navy, 0.58, 0.9, -0.22, { segments: 8 });
  addCylinder(desk, 0.01, 0.012, 0.34, cream, 0.62, 1.08, -0.24, { rz: -0.45 });
  for (let i = 0; i < 3; i++) {
    addSphere(desk, 0.03, mat(i === 1 ? '#8fa9c6' : '#d9c190', { roughness: 0.8 }), 0.62 + i * 0.02, 1.24 + i * 0.03, -0.24, {
      sy: 0.4,
      castShadow: false,
    });
  }
  addCylinder(desk, 0.045, 0.05, 0.15, cream, 0.38, 0.94, 0.26);
  const deskFlame = new THREE.Mesh(
    new THREE.ConeGeometry(0.025, 0.07, 6),
    new THREE.MeshBasicMaterial({
      color: '#ffd998',
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    })
  );
  deskFlame.position.set(0.38, 1.07, 0.26);
  desk.add(deskFlame);
  const deskLight = new THREE.PointLight('#ffc67b', 0.5, 3.5, 2);
  deskLight.position.set(0.38, 1.2, 0.26);
  desk.add(deskLight);
  for (let i = 0; i < 3; i++) {
    addCylinder(desk, 0.045, 0.045, 0.65, paper, -0.75 + i * 0.1, 0.87, -0.28, {
      rz: Math.PI / 2,
      ry: 0.1 * i,
      segments: 8,
    });
  }
  addTorus(desk, 0.16, 0.015, brass, 0.12, 0.93, -0.3, { rx: Math.PI / 2, tubularSegments: 24 });
  addCylinder(desk, 0.012, 0.012, 0.2, brass, 0.12, 1.0, -0.3, { rz: 0.5 });

  // Telescope.
  const scope = new THREE.Group();
  scope.position.set(0.3, 0, -1.35);
  scope.rotation.y = -0.06;
  scene.add(scope);
  const scopePivot = new THREE.Group();
  scopePivot.position.y = 1.25;
  scope.add(scopePivot);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * TAU + 0.5;
    connect(
      scopePivot,
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(Math.cos(a) * 0.55, -1.24, Math.sin(a) * 0.55),
      0.024,
      darkWood,
      5
    );
  }
  addTorus(scopePivot, 0.12, 0.025, brass, 0, 0, 0, { rx: Math.PI / 2 });
  const tube = new THREE.Group();
  tube.rotation.x = -1.05;
  tube.rotation.z = 0.02;
  scopePivot.add(tube);
  addCylinder(tube, 0.08, 0.11, 0.95, brass, 0, 0.38, 0, { segments: 18 });
  addCylinder(tube, 0.12, 0.13, 0.22, copper, 0, 0.85, 0, { segments: 18 });
  addTorus(tube, 0.12, 0.02, iron, 0, 0.74, 0, { rx: Math.PI / 2 });
  addSphere(tube, 0.1, new THREE.MeshStandardMaterial({
    color: '#9fbfe0',
    roughness: 0.2,
    metalness: 0.1,
    transparent: true,
    opacity: 0.6,
    emissive: new THREE.Color('#4b6c9c'),
    emissiveIntensity: 0.4,
  }), 0, 0.0, 0, { sy: 0.25 });
  const scopeHotspot = addHotspot(scope, {
    id: 'telescope',
    x: 0,
    y: 1.5,
    z: 0,
    radius: 0.55,
    title: 'The brass telescope',
    subtitle: 'Pointed at a particular patch of nothing.',
    label: 'Peer outside',
  });

  // Orrery.
  const orrery = new THREE.Group();
  orrery.position.set(-1.95, 0, 1.0);
  scene.add(orrery);
  addCylinder(orrery, 0.35, 0.42, 0.1, darkWood, 0, 0.05, 0, { segments: 20 });
  addCylinder(orrery, 0.12, 0.16, 0.72, darkWood, 0, 0.44, 0, { segments: 14 });
  addCylinder(orrery, 0.25, 0.75, 0.16, brass, 0, 0.88, 0, { segments: 20 });
  const orreryTop = new THREE.Group();
  orreryTop.position.y = 1.05;
  orrery.add(orreryTop);
  const sun = addSphere(orreryTop, 0.12, new THREE.MeshStandardMaterial({
    color: '#ffd78c',
    emissive: new THREE.Color('#ffae4f'),
    emissiveIntensity: 1.4,
    roughness: 0.4,
  }), 0, 0.28, 0);
  const orbits = [];
  const orbitSpecs = [
    { radius: 0.34, speed: 0.7, size: 0.042, color: '#7fa9d1', tilt: 0.06 },
    { radius: 0.48, speed: 0.42, size: 0.055, color: '#c28c70', tilt: -0.08 },
    { radius: 0.64, speed: 0.25, size: 0.038, color: '#9c85c2', tilt: 0.12 },
  ];
  for (const spec of orbitSpecs) {
    const orbit = new THREE.Group();
    orbit.rotation.x = spec.tilt;
    orreryTop.add(orbit);
    addTorus(orbit, spec.radius, 0.005, brass, 0, 0.28, 0, { rx: Math.PI / 2, tubularSegments: 40 });
    const pivot = new THREE.Group();
    orbit.add(pivot);
    const arm = addCylinder(pivot, 0.008, 0.008, spec.radius, brass, spec.radius / 2, 0.28, 0, {
      rz: Math.PI / 2,
      segments: 4,
    });
    arm.rotation.z = Math.PI / 2;
    addSphere(pivot, spec.size, mat(spec.color, { roughness: 0.5, metalness: 0.2 }), spec.radius, 0.28, 0);
    orbits.push({ pivot, speed: spec.speed });
  }
  addTorus(orreryTop, 0.72, 0.015, brass, 0, 0.28, 0, { rx: Math.PI / 2 + 0.16, tubularSegments: 40 });
  const orreryLight = new THREE.PointLight('#ffb964', 0.5, 3, 2);
  orreryLight.position.set(0, 1.42, 0);
  orrery.add(orreryLight);
  const orreryHotspot = addHotspot(orrery, {
    id: 'orrery',
    x: 0,
    y: 1.25,
    z: 0,
    radius: 0.55,
    title: 'The little orrery',
    subtitle: 'The planets are not to scale. Nobody minds.',
    label: 'Spin the orrery',
  });

  // Bookshelf on the left wall.
  const shelf = new THREE.Group();
  shelf.position.set(-2.86, 0, 0.85);
  shelf.rotation.y = Math.PI / 2;
  scene.add(shelf);
  addBox(shelf, 1.35, 2.45, 0.4, darkWood, 0, 1.22, -0.02);
  addBox(shelf, 1.2, 2.25, 0.36, mat('#2b211a', { roughness: 1 }), 0, 1.2, 0);
  for (let i = 0; i < 4; i++) {
    addBox(shelf, 1.2, 0.055, 0.4, wood, 0, 0.32 + i * 0.55, 0);
  }
  const bookPalette = ['#7e4d42', '#4d6560', '#a27d4d', '#5b5e7b', '#8a6a4d', '#4f6b52'];
  for (let shelfIndex = 0; shelfIndex < 4; shelfIndex++) {
    let x = -0.5;
    while (x < 0.5) {
      const w = 0.045 + Math.random() * 0.05;
      const h = 0.2 + Math.random() * 0.18;
      const depth = 0.18 + Math.random() * 0.06;
      addBox(
        shelf,
        w,
        h,
        depth,
        mat(bookPalette[Math.floor(Math.random() * bookPalette.length)], { roughness: 0.9 }),
        x + w / 2,
        0.38 + shelfIndex * 0.55 + h / 2,
        0.02,
        { rz: Math.random() > 0.85 ? 0.12 : 0 }
      );
      x += w + 0.012;
      if (Math.random() > 0.86) {
        x += 0.12;
      }
    }
  }
  for (let i = 0; i < 3; i++) {
    addCylinder(shelf, 0.05, 0.055, 0.18, brass, -0.3 + i * 0.24, 2.3, 0.03, { segments: 10 });
    addSphere(shelf, 0.038, new THREE.MeshBasicMaterial({ color: '#b4d7ff', toneMapped: false }), -0.3 + i * 0.24, 2.32, 0.03);
  }
  addSphere(shelf, 0.09, mat('#b58bce', { roughness: 0.3, transparent: true, opacity: 0.85, emissive: new THREE.Color('#665080'), emissiveIntensity: 0.5 }), 0.34, 2.34, 0.02);
  addTorus(shelf, 0.11, 0.012, brass, 0.34, 2.34, 0, { rx: Math.PI / 2 });

  // Ladder to the trapdoor.
  const ladder = new THREE.Group();
  ladder.position.set(2.45, 1.55, 0.4);
  ladder.rotation.z = -0.24;
  ladder.rotation.y = -0.15;
  scene.add(ladder);
  for (const side of [-1, 1]) {
    addBox(ladder, 0.07, 3.1, 0.07, darkWood, side * 0.28, 0, 0);
  }
  for (let i = 0; i < 8; i++) {
    addBox(ladder, 0.62, 0.05, 0.06, wood, 0, -1.25 + i * 0.36, 0);
  }

  // Potbelly stove.
  const stove = new THREE.Group();
  stove.position.set(2.18, 0, -1.35);
  scene.add(stove);
  addCylinder(stove, 0.42, 0.5, 0.16, iron, 0, 0.08, 0, { segments: 18 });
  addSphere(stove, 0.42, iron, 0, 0.5, 0, { sy: 1.2 });
  addCylinder(stove, 0.14, 0.18, 0.12, iron, 0, 0.92, 0);
  addCylinder(stove, 0.12, 0.12, 1.45, iron, 0, 1.7, 0);
  addBox(stove, 0.28, 0.24, 0.02, mat('#201d19', { roughness: 0.8 }), 0, 0.46, 0.4);
  addBox(stove, 0.22, 0.18, 0.02, mat('#ffb45e', { emissive: new THREE.Color('#ff9a45'), emissiveIntensity: 1.2, roughness: 0.4 }), 0, 0.45, 0.42);
  addTorus(stove, 0.38, 0.02, iron, 0, 0.94, 0, { rx: Math.PI / 2 });
  const stoveFire = createFlame(stove, {
    x: 0,
    y: 0.3,
    z: 0.25,
    scale: 0.35,
    intensity: 0.8,
  });
  const stoveHotspot = addHotspot(stove, {
    id: 'stove',
    x: 0,
    y: 0.55,
    z: 0.35,
    radius: 0.45,
    title: 'The little iron stove',
    subtitle: 'Warm as a held hand.',
    label: 'Warm your hands',
  });

  // Armchair and side table.
  const chair = new THREE.Group();
  chair.position.set(1.55, 0, 1.3);
  chair.rotation.y = -0.7;
  scene.add(chair);
  const chairMat = mat('#ffffff', {
    map: woolTexture('#5b6e6e', '#425252'),
    roughness: 1,
  });
  const chairLight = mat('#ffffff', {
    map: woolTexture('#71837f', '#566865'),
    roughness: 1,
  });
  addBox(chair, 0.95, 0.24, 0.85, chairMat, 0, 0.34, 0);
  addBox(chair, 0.82, 0.12, 0.72, chairLight, 0, 0.49, 0.02);
  addBox(chair, 0.95, 0.85, 0.22, chairMat, 0, 0.78, -0.37, { rx: -0.13 });
  addBox(chair, 0.95, 0.1, 0.2, chairLight, 0, 0.8, -0.24, { rx: -0.13 });
  for (const side of [-1, 1]) {
    addBox(chair, 0.18, 0.4, 0.82, chairMat, side * 0.5, 0.55, 0.02);
    addBox(chair, 0.19, 0.08, 0.78, chairLight, side * 0.5, 0.76, 0.02);
    addBox(chair, 0.08, 0.2, 0.08, darkWood, side * 0.37, 0.1, 0.28);
    addBox(chair, 0.08, 0.2, 0.08, darkWood, side * 0.37, 0.1, -0.28);
  }
  addBox(chair, 1.15, 0.04, 0.9, mat('#ffffff', {
    map: woolTexture('#b39361', '#8c7045'),
    roughness: 1,
  }), -0.05, 0.56, 0.13, { ry: 0.14 });
  addTorus(chair, 0.09, 0.012, brass, 0.23, 0.72, 0.31, { rx: 0 });
  const sideTable = new THREE.Group();
  sideTable.position.set(2.35, 0, 0.45);
  scene.add(sideTable);
  addCylinder(sideTable, 0.28, 0.28, 0.06, wood, 0, 0.55, 0, { segments: 16 });
  addCylinder(sideTable, 0.045, 0.065, 0.52, darkWood, 0, 0.27, 0);
  addCylinder(sideTable, 0.2, 0.24, 0.04, darkWood, 0, 0.03, 0, { segments: 16 });
  addCylinder(sideTable, 0.06, 0.05, 0.09, cream, -0.05, 0.62, 0);
  addTorus(sideTable, 0.04, 0.01, cream, 0.02, 0.65, 0, { rx: 0 });

  // Hanging star lanterns.
  const lanterns = [];
  const lanternPositions = [
    [-1.3, 2.62, 0.55],
    [1.15, 2.82, -0.55],
    [0.05, 2.42, 1.35],
  ];
  for (let i = 0; i < lanternPositions.length; i++) {
    const [x, y, z] = lanternPositions[i];
    const group = new THREE.Group();
    group.position.set(x, y, z);
    scene.add(group);
    addCylinder(group, 0.008, 0.008, 0.82, iron, 0, 0.48, 0);
    addTorus(group, 0.12, 0.012, brass, 0, 0, 0, { rx: Math.PI / 2, tubularSegments: 18 });
    addTorus(group, 0.12, 0.012, brass, 0, 0, 0, { rx: 0, ry: Math.PI / 2, tubularSegments: 18 });
    const glow = addSphere(group, 0.09, new THREE.MeshBasicMaterial({ color: '#ffe3aa', toneMapped: false }), 0, 0, 0);
    const halo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glyphTexture('✦'),
        color: '#ffd99a',
        transparent: true,
        opacity: 0.6,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        toneMapped: false,
      })
    );
    halo.scale.setScalar(0.55);
    group.add(halo);
    const light = new THREE.PointLight('#ffcf8c', 0.4, 3.5, 2);
    light.position.y = -0.05;
    group.add(light);
    lanterns.push({ group, halo, light, baseY: y, phase: i * 2.1, sway: 0.05 + i * 0.015 });
  }

  // Floor clutter: books, rolled charts, a little rug, a brass globe.
  for (let i = 0; i < 4; i++) {
    addBox(scene, 0.3, 0.05 + i * 0.02, 0.4, paper, 2.2, 0.03 + i * 0.02, 1.9, {
      ry: 0.4 + i * 0.2,
    });
  }
  addCylinder(scene, 0.04, 0.04, 0.7, paper, -2.35, 0.05, 2.1, { rz: Math.PI / 2, ry: 0.4, segments: 8 });
  addCylinder(scene, 0.035, 0.035, 0.55, paper, -2.1, 0.05, 2.2, { rz: Math.PI / 2, ry: -0.3, segments: 8 });
  const globe = new THREE.Group();
  globe.position.set(2.55, 0, 2.15);
  scene.add(globe);
  addCylinder(globe, 0.16, 0.2, 0.05, darkWood, 0, 0.03, 0, { segments: 14 });
  addCylinder(globe, 0.02, 0.025, 0.22, brass, 0, 0.16, 0);
  addSphere(globe, 0.18, mat('#7c9379', { roughness: 0.7 }), 0, 0.38, 0);
  addTorus(globe, 0.21, 0.012, brass, 0, 0.38, 0, { rx: 0.4, rz: 0.3 });
  addSphere(globe, 0.05, mat('#597a70', { roughness: 0.8 }), 0.06, 0.44, 0.12, { sx: 1.4, sy: 0.7, sz: 1.1 });

  // A small framed painting of the island.
  const painting = new THREE.Group();
  painting.position.set(2.72, 2.2, -0.3);
  painting.rotation.y = -Math.PI / 2;
  scene.add(painting);
  addBox(painting, 0.62, 0.48, 0.05, darkWood, 0, 0, 0);
  const paintingPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(0.53, 0.39),
    new THREE.MeshStandardMaterial({ map: paintingTexture(), roughness: 0.9 })
  );
  paintingPlane.position.z = 0.03;
  painting.add(paintingPlane);

  // Little plant on the desk.
  const deskPlant = new THREE.Group();
  deskPlant.position.set(0.72, 0.86, 0.05);
  desk.add(deskPlant);
  addCylinder(deskPlant, 0.07, 0.08, 0.12, mat('#9b654b', { roughness: 0.9 }), 0, 0.06, 0, { segments: 10 });
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU;
    addSphere(deskPlant, 0.055, mat('#66836b', { roughness: 1 }), Math.cos(a) * 0.05, 0.15 + (i % 2) * 0.04, Math.sin(a) * 0.05, {
      sx: 1.3,
      sy: 0.4,
      sz: 0.7,
      castShadow: false,
    }).rotation.z = 0.5;
  }

  const lights = createRoomLights(scene, {
    warm: '#ffc27e',
    intensity: 1.85,
    windowColor: '#8fb0e0',
    windowIntensity: 1.0,
  });
  lights.windowLight.position.set(0, 2.4, -2.1);
  lights.windowLight.color.set('#9bbcff');

  // Animation state.
  let starBlend = 0;
  let starTarget = 0;
  let orrerySpeed = 1;
  let pageTimer = -1;
  let time = 0;
  const actions = [
    { id: 'telescope', label: 'Peer outside' },
    { id: 'orrery', label: 'Spin the orrery' },
    { id: 'book', label: 'Turn the page' },
    { id: 'stove', label: 'Warm your hands' },
  ];

  const hints = {
    telescope: 'The glass fills with stars. They are closer than they look.',
    orrery: 'The little planets hurry through their private centuries.',
    book: 'The page turns itself. It has been waiting to show you that constellation.',
    stove: 'Warmth climbs your sleeves and settles in your chest.',
    lantern: 'The lantern holds a little piece of captured evening.',
    chair: 'The blanket smells of cedar and cold air.',
  };

  function trigger(id) {
    if (id === 'telescope') {
      starTarget = starTarget > 0.5 ? 0 : 1;
    } else if (id === 'orrery') {
      orrerySpeed = orrerySpeed > 1.5 ? 1 : 4;
    } else if (id === 'book') {
      pageTimer = 0;
    } else if (id === 'stove') {
      stoveFire.update(time, 2.4);
      stoveLightPulse = 2.2;
    }
    return hints[id] || 'The tower keeps its small, starry quiet.';
  }

  let stoveLightPulse = 0;
  const baseMain = lights.main.intensity;
  const baseWindow = lights.windowLight.intensity;

  function update(dt, elapsed) {
    time = elapsed;
    starBlend += (starTarget - starBlend) * Math.min(1, dt * 2.2);
    vista.setOpacity(starBlend * 0.95);
    vistaGlow.material.opacity = starBlend * 0.55;
    vista.group.rotation.z = Math.sin(elapsed * 0.04) * 0.03 + elapsed * 0.006;
    vista.points.rotation.z = elapsed * 0.01;
    for (const line of vista.lines.children) {
      line.rotation.z = elapsed * 0.004;
    }
    lights.main.intensity = baseMain * (1 - starBlend * 0.6) + Math.sin(elapsed * 1.3) * 0.025;
    lights.windowLight.intensity = baseWindow + starBlend * 0.9;
    lights.windowLight.color.setRGB(
      0.56 - starBlend * 0.2,
      0.69 + starBlend * 0.02,
      1.0
    );

    for (const orbit of orbits) {
      orbit.pivot.rotation.y += dt * orbit.speed * orrerySpeed;
    }
    orreryTop.rotation.y += dt * 0.08 * orrerySpeed;
    sun.scale.setScalar(1 + Math.sin(elapsed * 2.2) * 0.06);
    orreryLight.intensity = 0.42 + Math.sin(elapsed * 2.2) * 0.08;

    if (pageTimer >= 0) {
      pageTimer += dt;
      const t = clamp(pageTimer / 1.3, 0, 1);
      flippingPage.visible = true;
      flipPivot.rotation.y = -easeOutCubic(t) * Math.PI;
      flipPivot.position.y = 0.052 + Math.sin(t * Math.PI) * 0.12;
      if (t >= 1) {
        pageTimer = -1;
        flippingPage.visible = false;
        flipPivot.rotation.y = 0;
        flipPivot.position.y = 0.052;
      }
    }

    for (const lantern of lanterns) {
      lantern.group.position.y = lantern.baseY + Math.sin(elapsed * 0.55 + lantern.phase) * 0.05;
      lantern.group.rotation.z = Math.sin(elapsed * 0.5 + lantern.phase) * lantern.sway;
      lantern.halo.material.opacity = 0.42 + Math.sin(elapsed * 2.1 + lantern.phase) * 0.12;
      lantern.light.intensity = 0.34 + Math.sin(elapsed * 1.7 + lantern.phase) * 0.08;
    }

    stoveFire.update(elapsed, 0.9 + stoveLightPulse * 0.4);
    stoveLightPulse = Math.max(0, stoveLightPulse - dt * 0.9);
    deskFlame.scale.set(1, 0.9 + Math.sin(elapsed * 9.3) * 0.1, 1);
    deskLight.intensity = 0.42 + Math.sin(elapsed * 7.1) * 0.06;
    ceilingStars.group.rotation.z = elapsed * 0.002;
    telescopeBob(elapsed);
  }

  function telescopeBob(elapsed) {
    scope.rotation.y = -0.06 + Math.sin(elapsed * 0.3) * 0.008;
  }

  return {
    scene,
    camera: {
      radius: 6.5,
      theta: -0.05,
      phi: 1.3,
      target: new THREE.Vector3(0, 1.25, -0.1),
    },
    hotspots: [scopeHotspot, orreryHotspot, bookHotspot, stoveHotspot],
    actions,
    trigger,
    update,
    hint: 'A tower full of small heavens. The telescope is pointed at the dark.',
    kicker: 'Fern Tower · inside',
    dispose() {},
  };
}
