import * as THREE from 'three';
import {
  floorTexture,
  wallTexture,
  stoneWallTexture,
  rugTexture,
  quiltTexture,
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
  createSteam,
  createCat,
  createRoomLights,
  glyphTexture,
} from '../props.js';
import {
  painterlyWoodTexture,
  clothTexture,
  woolTexture,
} from '../../utils/brushTextures.js';

export function buildHazelCottage(context = {}) {
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2('#261d17', 0.026);

  const wood = mat('#d9c4a7', {
    map: painterlyWoodTexture('#7d5638', '#523522'),
    bumpMap: painterlyWoodTexture('#7d5638', '#523522'),
    bumpScale: 0.02,
    roughness: 0.9,
  });
  const darkWood = mat('#e2d3bd', {
    map: painterlyWoodTexture('#4b3320', '#2b1a0e'),
    bumpMap: painterlyWoodTexture('#4b3320', '#2b1a0e'),
    bumpScale: 0.02,
    roughness: 0.92,
  });
  const floorMat = mat('#ffffff', {
    map: floorTexture(),
    bumpMap: floorTexture(),
    bumpScale: 0.012,
    roughness: 0.86,
  });
  const plaster = mat('#ffffff', { map: wallTexture(), roughness: 0.97 });
  const ceilingMat = mat('#d7bf99', { roughness: 0.98 });
  const stone = mat('#d8cec0', { map: stoneWallTexture(), roughness: 0.95 });
  const trim = mat('#8a6a45', { roughness: 0.9 });
  const iron = mat('#3b3833', { roughness: 0.5, metalness: 0.55 });
  const brass = mat('#bd9552', { roughness: 0.36, metalness: 0.6 });
  const copper = mat('#b56e42', { roughness: 0.4, metalness: 0.5 });
  const cream = mat('#efe2c9', { roughness: 0.9 });
  const linen = mat('#ffffff', {
    map: clothTexture('#f1e6d0', '#d8c9ad'),
    roughness: 1,
  });

  // Room shell.
  const floor = addBox(scene, 7.2, 0.24, 6.2, floorMat, 0, -0.12, 0, { receiveShadow: true });
  floor.receiveShadow = true;
  addBox(scene, 7.2, 3.3, 0.25, plaster, 0, 1.65, -3.1);
  addBox(scene, 0.25, 3.3, 6.2, plaster, -3.6, 1.65, 0);
  // The right-hand wall is built around a true opening. The arch frame rings
  // this hole, so the glass in it is looking at the world rather than at wall.
  const winZ = -0.55;
  const winHalfW = 0.705;
  const winHalfH = 0.98;
  const z0 = winZ - winHalfW;
  const z1 = winZ + winHalfW;
  addBox(scene, 0.25, 3.3, z0 + 3.1, plaster, 3.6, 1.65, (-3.1 + z0) / 2);
  addBox(scene, 0.25, 3.3, 3.1 - z1, plaster, 3.6, 1.65, (3.1 + z1) / 2);
  addBox(scene, 0.25, 0.97, winHalfW * 2, plaster, 3.6, 0.485, winZ);
  addBox(scene, 0.25, 0.37, winHalfW * 2, plaster, 3.6, 3.115, winZ);
  {
    // The rectangular opening has square shoulders above the arch. This outer
    // plate fills those corners while leaving the arch itself clear.
    const plate = new THREE.Shape();
    plate.moveTo(-winHalfW, -winHalfH);
    plate.lineTo(winHalfW, -winHalfH);
    plate.lineTo(winHalfW, winHalfH);
    plate.lineTo(-winHalfW, winHalfH);
    plate.closePath();
    const archW = winHalfW * 2;
    const archH = winHalfH * 2;
    const r = archW / 2;
    const hole = new THREE.Path();
    hole.moveTo(-r, -archH / 2);
    hole.lineTo(r, -archH / 2);
    hole.lineTo(r, archH / 2 - r);
    hole.absarc(0, archH / 2 - r, r, 0, Math.PI, false);
    hole.lineTo(-r, -archH / 2);
    plate.holes.push(hole);
    const plateGeo = new THREE.ExtrudeGeometry(plate, { depth: 0.02, bevelEnabled: false, curveSegments: 20 });
    const cornerFill = new THREE.Mesh(plateGeo, plaster);
    cornerFill.rotation.y = -Math.PI / 2;
    cornerFill.position.set(3.7, 1.95, winZ);
    cornerFill.receiveShadow = true;
    scene.add(cornerFill);
  }
  addBox(scene, 7.2, 0.18, 6.2, ceilingMat, 0, 3.4, 0);

  // Timber beams.
  for (const x of [-3.55, -1.9, 0.1, 2.0, 3.55]) {
    addBox(scene, 0.16, 3.26, 0.18, darkWood, x, 1.63, -2.96);
  }
  addBox(scene, 7.1, 0.2, 0.22, darkWood, 0, 2.62, -2.96);
  addBox(scene, 7.1, 0.16, 0.22, darkWood, 0, 0.16, -2.94);
  for (const z of [-2.4, -0.65, 1.15, 2.75]) {
    addBox(scene, 0.15, 3.28, 0.16, darkWood, -3.47, 1.64, z);
    // Leave the window bay clear of the right-hand post.
    if (z < z0 || z > z1) addBox(scene, 0.15, 3.28, 0.16, darkWood, 3.47, 1.64, z);
  }
  addBox(scene, 0.2, 0.22, 6.0, darkWood, -3.46, 2.65, 0);
  addBox(scene, 0.2, 0.22, z0 + 3.0, darkWood, 3.46, 2.65, (-3.0 + z0) / 2);
  addBox(scene, 0.2, 0.22, 3.0 - z1, darkWood, 3.46, 2.65, (3.0 + z1) / 2);
  for (const z of [-1.55, 0.4, 2.2]) {
    addBox(scene, 7.02, 0.17, 0.2, darkWood, 0, 3.24, z);
  }
  addBox(scene, 0.18, 0.16, 5.8, darkWood, 0, 3.16, 0);
  addBox(scene, 7.02, 0.08, 0.08, trim, 0, 0.05, -2.98);

  // Fireplace.
  const fireplace = new THREE.Group();
  scene.add(fireplace);
  addBox(fireplace, 2.4, 0.18, 0.95, stone, -1.45, 0.09, -2.55);
  addBox(fireplace, 0.42, 1.32, 0.6, stone, -2.44, 0.75, -2.72);
  addBox(fireplace, 0.42, 1.32, 0.6, stone, -0.46, 0.75, -2.72);
  addBox(fireplace, 2.4, 0.38, 0.62, stone, -1.45, 1.48, -2.72);
  addBox(fireplace, 2.1, 1.7, 0.52, stone, -1.45, 2.53, -2.8);
  addBox(fireplace, 1.18, 0.92, 0.16, mat('#171310', { roughness: 1 }), -1.45, 0.5, -2.96);
  addBox(fireplace, 1.86, 0.1, 0.68, darkWood, -1.45, 1.7, -2.6);
  addBox(fireplace, 0.1, 1.1, 0.7, darkWood, -2.2, 0.55, -2.6);
  addBox(fireplace, 0.1, 1.1, 0.7, darkWood, -0.7, 0.55, -2.6);
  for (let i = 0; i < 5; i++) {
    const log = addCylinder(
      fireplace,
      0.07,
      0.08 + Math.random() * 0.02,
      0.65,
      wood,
      -1.45 + (Math.random() - 0.5) * 0.2,
      0.2 + i * 0.045,
      -2.42 + (i % 2) * 0.08,
      { rx: Math.PI / 2, rz: Math.PI / 2, segments: 7 }
    );
    log.rotation.z = Math.PI / 2;
  }
  for (let i = 0; i < 5; i++) {
    addBox(fireplace, 0.02, 0.44, 0.02, iron, -1.8 + i * 0.17, 0.38, -2.32);
  }
  const fire = createFlame(fireplace, {
    x: -1.45,
    y: 0.16,
    z: -2.45,
    scale: 1.35,
    intensity: 2.5,
  });

  // Hanging kettle.
  const kettleArm = addBox(fireplace, 0.08, 0.08, 1.1, iron, -1.45, 1.68, -2.55, { rz: 0 });
  const chain = addCylinder(fireplace, 0.012, 0.012, 0.44, iron, -1.45, 1.44, -2.15);
  const kettle = new THREE.Group();
  kettle.position.set(-1.45, 1.13, -2.15);
  fireplace.add(kettle);
  const kettleBody = addSphere(kettle, 0.23, copper, 0, 0, 0, { sy: 0.88, sz: 1.05 });
  addCylinder(kettle, 0.21, 0.23, 0.06, copper, 0, 0.1, 0, { segments: 18 });
  addCylinder(kettle, 0.05, 0.06, 0.1, copper, 0, 0.16, 0);
  const spout = addCylinder(kettle, 0.035, 0.055, 0.32, copper, 0.24, 0.06, 0, {
    rz: -0.9,
    segments: 8,
  });
  spout.rotation.z = -1.05;
  const handle = addTorus(kettle, 0.2, 0.018, iron, 0, 0.23, 0, {
    rx: Math.PI / 2,
    rz: 0,
    tubularSegments: 20,
  });
  const lidKnob = addSphere(kettle, 0.035, brass, 0, 0.23, 0);
  const kettleSteam = createSteam(kettle, {
    x: 0.28,
    y: 0.1,
    z: 0.02,
    count: 9,
    size: 0.27,
    rise: 1.1,
    speed: 0.28,
    opacity: 0.2,
    color: '#f2ebdf',
  });
  const kettleHotspot = addHotspot(kettle, {
    id: 'kettle',
    x: 0,
    y: 0.03,
    z: 0,
    radius: 0.33,
    title: 'The copper kettle',
    subtitle: 'Still warm from this morning.',
    label: 'Put the kettle on',
  });

  // Mantel objects.
  addCylinder(fireplace, 0.055, 0.06, 0.13, brass, -2.05, 1.8, -2.56);
  addCylinder(fireplace, 0.05, 0.055, 0.22, mat('#6d8b79', { roughness: 0.85 }), -1.92, 1.85, -2.55);
  const mantleCandle = new THREE.Group();
  mantleCandle.position.set(-2.45, 1.76, -2.5);
  fireplace.add(mantleCandle);
  addCylinder(mantleCandle, 0.045, 0.05, 0.17, cream, 0, 0.085, 0);
  const mantleFlame = new THREE.Mesh(
    new THREE.ConeGeometry(0.025, 0.075, 6),
    new THREE.MeshBasicMaterial({
      color: '#ffd88f',
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    })
  );
  mantleFlame.position.y = 0.21;
  mantleCandle.add(mantleFlame);
  const mantleLight = new THREE.PointLight('#ffb562', 0.4, 3, 2);
  mantleLight.position.set(-2.45, 2.05, -2.45);
  fireplace.add(mantleLight);
  for (let i = 0; i < 3; i++) {
    addSphere(fireplace, 0.05, mat(['#8c5d3d', '#6e4a34', '#b07949'][i], { roughness: 1 }), -1.05 + i * 0.12, 1.8, -2.55);
  }

  // Little clock above the fire.
  const clock = new THREE.Group();
  clock.position.set(-1.45, 2.16, -3.02);
  fireplace.add(clock);
  const clockFace = addCylinder(clock, 0.2, 0.2, 0.055, cream, 0, 0, 0, { rx: Math.PI / 2, segments: 24 });
  addTorus(clock, 0.2, 0.025, darkWood, 0, 0, 0.02, { rx: 0, ry: 0, rz: 0 });
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    addBox(clock, 0.012, 0.035, 0.012, darkWood, Math.cos(a) * 0.15, Math.sin(a) * 0.15, 0.045, { rz: -a });
  }
  const handH = addBox(clock, 0.018, 0.1, 0.012, darkWood, 0, 0.03, 0.055, { rz: 0.5 });
  const handM = addBox(clock, 0.014, 0.14, 0.012, darkWood, 0, 0.05, 0.058, { rz: 0 });

  // Window on the right wall.
  const windowGroup = new THREE.Group();
  windowGroup.position.set(3.46, 1.95, -0.55);
  windowGroup.rotation.y = -Math.PI / 2;
  scene.add(windowGroup);
  const glassMaterial = new THREE.MeshStandardMaterial({
    color: '#e9f6f1',
    transparent: true,
    opacity: 0.11,
    roughness: 0.08,
    metalness: 0.04,
    emissive: new THREE.Color('#cfe7e3'),
    emissiveIntensity: 0.03,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const windowBuild = makeWindow({
    width: 1.25,
    height: 1.8,
    glassMaterial,
    frameMaterial: darkWood,
    depth: 0.1,
  });
  windowGroup.add(windowBuild.group);
  const curtainMat = mat('#ffffff', {
    map: clothTexture('#c58c62', '#9a6848'),
    roughness: 1,
    side: THREE.DoubleSide,
  });
  for (const side of [-1, 1]) {
    const curtain = addBox(windowGroup, 0.34, 2.15, 0.08, curtainMat, side * 0.73, 0.02, 0.16);
    curtain.rotation.z = side * 0.05;
    const tie = addTorus(windowGroup, 0.05, 0.018, brass, side * 0.76, -0.12, 0.2, {
      rx: Math.PI / 2,
    });
  }
  addCylinder(windowGroup, 0.022, 0.022, 1.75, darkWood, 0, 1.08, 0.13, { rz: Math.PI / 2 });
  addCylinder(windowGroup, 0.07, 0.1, 0.17, mat('#b46c4f', { roughness: 0.9 }), 0.45, -0.98, 0.06);
  const windowPlant = new THREE.Group();
  windowPlant.position.set(0.45, -0.9, 0.1);
  windowGroup.add(windowPlant);
  for (let i = 0; i < 5; i++) {
    const leaf = addSphere(windowPlant, 0.08, mat('#57784f', { roughness: 0.95 }), Math.cos(i * 2.2) * 0.06, 0.08 + i * 0.015, Math.sin(i * 2.2) * 0.06, {
      sx: 1.4,
      sy: 0.55,
      sz: 0.8,
    });
    leaf.rotation.z = 0.4;
  }
  const windowHotspot = addHotspot(windowGroup, {
    id: 'window',
    x: 0,
    y: 0,
    z: 0.2,
    radius: 0.75,
    title: 'The little window',
    subtitle: 'The island keeps drifting by.',
    label: 'Look outside',
  });

  // Bed against the left wall.
  const bed = new THREE.Group();
  bed.position.set(-2.35, 0, -1.18);
  scene.add(bed);
  addBox(bed, 2.0, 0.22, 1.5, darkWood, 0, 0.3, 0);
  addBox(bed, 0.14, 1.05, 1.62, darkWood, -1.04, 0.6, 0);
  addBox(bed, 1.78, 0.27, 1.32, linen, 0, 0.51, 0);
  const quilt = addBox(bed, 1.5, 0.08, 1.35, mat('#ffffff', {
    map: quiltTexture(),
    bumpMap: quiltTexture(),
    bumpScale: 0.012,
    roughness: 1,
  }), 0.13, 0.68, 0);
  addBox(bed, 0.2, 0.16, 1.24, linen, -0.77, 0.68, 0);
  for (const z of [-0.32, 0.32]) {
    addBox(bed, 0.48, 0.15, 0.5, linen, -0.53, 0.78, z, { ry: 0.02 });
  }
  addBox(bed, 2.06, 0.09, 1.58, darkWood, 0, 0.19, 0);
  const bedBlanket = addBox(bed, 0.75, 0.05, 1.44, mat('#ffffff', {
    map: woolTexture('#ba6c58', '#94513f'),
    roughness: 1,
  }), 0.62, 0.72, 0);
  addTorus(bed, 0.11, 0.015, darkWood, -1.04, 1.1, 0, { rx: 0, ry: Math.PI / 2, rz: 0, tubularSegments: 18 });
  // A dreamcatcher above the bed.
  const dream = new THREE.Group();
  dream.position.set(-3.28, 2.35, -0.4);
  scene.add(dream);
  addTorus(dream, 0.21, 0.014, darkWood, 0, 0, 0, { ry: Math.PI / 2, rx: 0 });
  addTorus(dream, 0.13, 0.008, brass, 0, 0, 0, { ry: Math.PI / 2, rx: 0 });
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2;
    const feather = addBox(dream, 0.02, 0.17, 0.02, cream, Math.cos(a) * 0.17, Math.sin(a) * 0.17 - 0.07, 0.02, {
      rz: a + 0.2,
    });
  }
  const bedHotspot = addHotspot(bed, {
    id: 'bed',
    x: 0,
    y: 0.75,
    z: 0,
    radius: 0.8,
    title: 'A quilted nest',
    subtitle: 'Smells of lavender and woodsmoke.',
    label: 'Rest a moment',
  });

  // Oval rug.
  const rug = new THREE.Mesh(
    new THREE.CircleGeometry(1, 48),
    new THREE.MeshStandardMaterial({
      map: rugTexture(),
      bumpMap: rugTexture(),
      bumpScale: 0.014,
      roughness: 1,
      side: THREE.DoubleSide,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    })
  );
  rug.rotation.x = -Math.PI / 2;
  rug.scale.set(2.0, 1.32, 1);
  rug.position.set(0.55, 0.015, 0.1);
  rug.receiveShadow = true;
  scene.add(rug);

  // Armchair and cat.
  const chair = new THREE.Group();
  chair.position.set(0.5, 0, -1.42);
  chair.rotation.y = 0.62;
  scene.add(chair);
  const chairFabric = mat('#ffffff', {
    map: woolTexture('#8b5541', '#6e4030'),
    roughness: 1,
  });
  const chairLight = mat('#ffffff', {
    map: woolTexture('#b3735a', '#8f5743'),
    roughness: 1,
  });
  addBox(chair, 0.95, 0.24, 0.85, chairFabric, 0, 0.35, 0);
  addBox(chair, 0.82, 0.12, 0.72, chairLight, 0, 0.5, 0.02);
  addBox(chair, 0.95, 0.85, 0.22, chairFabric, 0, 0.8, -0.37, { rx: -0.13 });
  addBox(chair, 0.92, 0.13, 0.2, chairLight, 0, 0.78, -0.24, { rx: -0.13 });
  for (const side of [-1, 1]) {
    addBox(chair, 0.18, 0.42, 0.82, chairFabric, side * 0.5, 0.55, 0.02);
    addBox(chair, 0.19, 0.08, 0.76, chairLight, side * 0.5, 0.77, 0.02);
    addBox(chair, 0.08, 0.2, 0.08, darkWood, side * 0.37, 0.1, 0.28);
    addBox(chair, 0.08, 0.2, 0.08, darkWood, side * 0.37, 0.1, -0.28);
  }
  addBox(chair, 1.2, 0.05, 0.95, mat('#6e8b78', { roughness: 1 }), -0.04, 0.57, 0.16, { ry: 0.15 });
  const cat = createCat(chair);
  cat.group.position.set(-0.04, 0.56, 0.15);
  cat.group.rotation.y = -0.5;
  cat.group.scale.setScalar(0.92);
  const catHotspot = addHotspot(chair, {
    id: 'cat',
    x: -0.02,
    y: 0.78,
    z: 0.15,
    radius: 0.36,
    title: 'Marmalade',
    subtitle: 'A cat with nowhere to be.',
    label: 'Pet the cat',
  });

  // Table and chairs.
  const table = new THREE.Group();
  table.position.set(1.55, 0, 0.9);
  scene.add(table);
  addCylinder(table, 0.68, 0.68, 0.07, wood, 0, 0.79, 0, { segments: 24 });
  addCylinder(table, 0.09, 0.12, 0.72, darkWood, 0, 0.4, 0);
  addCylinder(table, 0.38, 0.44, 0.05, darkWood, 0, 0.045, 0, { segments: 16 });
  addCylinder(table, 0.5, 0.5, 0.012, cream, 0, 0.833, 0, { segments: 24 });
  // Teapot and cups.
  const teapot = new THREE.Group();
  teapot.position.set(1.32, 0.89, 0.82);
  scene.add(teapot);
  addSphere(teapot, 0.12, mat('#7f9b90', { roughness: 0.5 }), 0, 0.06, 0, { sy: 0.78 });
  addCylinder(teapot, 0.04, 0.05, 0.09, mat('#7f9b90', { roughness: 0.5 }), 0.1, 0.09, 0, { rz: -0.7 });
  addTorus(teapot, 0.06, 0.012, mat('#7f9b90', { roughness: 0.5 }), -0.11, 0.08, 0, { rx: 0, rz: 0 });
  const cupA = new THREE.Group();
  cupA.position.set(1.82, 0.87, 1.13);
  scene.add(cupA);
  addCylinder(cupA, 0.05, 0.042, 0.09, cream, 0, 0.045, 0, { segments: 12 });
  addTorus(cupA, 0.032, 0.009, cream, 0.055, 0.05, 0, { rz: 0, rx: 0 });
  const cupB = cupA.clone();
  cupB.position.set(1.45, 0.87, 1.28);
  scene.add(cupB);
  addBox(table, 0.3, 0.025, 0.2, cream, -0.2, 0.86, 0.28, { ry: 0.3 });
  addSphere(table, 0.05, mat('#a87845', { roughness: 1 }), -0.2, 0.9, 0.28, { sy: 0.7 });

  // Candle on the table.
  const candle = new THREE.Group();
  candle.position.set(1.55, 0.86, 0.86);
  scene.add(candle);
  addCylinder(candle, 0.04, 0.045, 0.16, cream, 0, 0.08, 0);
  const candleFlame = new THREE.Mesh(
    new THREE.ConeGeometry(0.022, 0.065, 7),
    new THREE.MeshBasicMaterial({
      color: '#ffd68f',
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    })
  );
  candleFlame.position.y = 0.19;
  candle.add(candleFlame);
  const candleLight = new THREE.PointLight('#ffbb66', 0.5, 3, 2);
  candleLight.position.y = 0.22;
  candle.add(candleLight);
  const candleHotspot = addHotspot(candle, {
    id: 'candle',
    x: 0,
    y: 0.15,
    z: 0,
    radius: 0.25,
    title: 'A squat candle',
    subtitle: 'It has burned for years without shortening.',
    label: 'Touch the flame',
  });

  // Stools.
  for (const [x, z, ry] of [[0.62, 1.35, 0.4], [2.2, 1.55, -0.3]]) {
    const stool = new THREE.Group();
    stool.position.set(x, 0, z);
    stool.rotation.y = ry;
    scene.add(stool);
    addCylinder(stool, 0.2, 0.22, 0.06, chairLight, 0, 0.46, 0, { segments: 14 });
    for (const [dx, dz] of [[-0.13, 0.13], [0.13, 0.13], [-0.13, -0.13], [0.13, -0.13]]) {
      addBox(stool, 0.035, 0.46, 0.035, darkWood, dx, 0.23, dz);
    }
  }

  // Hanging copper lamp above the table.
  const lampChain = addCylinder(scene, 0.012, 0.012, 0.62, iron, 1.55, 2.96, 0.9);
  const lamp = new THREE.Group();
  lamp.position.set(1.55, 2.56, 0.9);
  scene.add(lamp);
  addTorus(lamp, 0.2, 0.02, iron, 0, 0, 0, { rx: Math.PI / 2, rz: 0 });
  addSphere(lamp, 0.13, mat('#ffdc9d', { emissive: new THREE.Color('#ffae57'), emissiveIntensity: 1.5, roughness: 0.4 }), 0, -0.14, 0);
  addCylinder(lamp, 0.02, 0.1, 0.13, copper, 0, 0.03, 0);
  const lampLight = new THREE.PointLight('#ffbe74', 1.1, 5.5, 2);
  lampLight.position.set(1.55, 2.35, 0.9);
  scene.add(lampLight);
  addBox(scene, 0.6, 0.07, 0.6, wood, 1.55, 2.72, 0.9);

  // Shelf, books and jars.
  const shelf = new THREE.Group();
  shelf.position.set(1.55, 0, -2.92);
  scene.add(shelf);
  addBox(shelf, 2.6, 0.08, 0.32, wood, 0, 1.62, 0);
  addBox(shelf, 2.6, 0.08, 0.32, wood, 0, 2.25, 0);
  for (const x of [-1.15, 0.1, 1.15]) {
    addBox(shelf, 0.07, 0.5, 0.25, darkWood, x, 1.86, 0);
  }
  const bookColors = ['#8c5a4a', '#5f7d6a', '#b28b4f', '#6b6b8c', '#a8743f', '#7d5b70'];
  for (let i = 0; i < 10; i++) {
    const h = 0.22 + Math.random() * 0.12;
    const book = addBox(
      shelf,
      0.07 + Math.random() * 0.035,
      h,
      0.2,
      mat(bookColors[i % bookColors.length], { roughness: 0.9 }),
      -1.1 + i * 0.115,
      1.66 + h / 2,
      0.02,
      { rz: i === 5 ? -0.12 : 0 }
    );
  }
  for (let i = 0; i < 3; i++) {
    const jar = new THREE.Group();
    jar.position.set(-0.2 + i * 0.38, 2.3, 0.01);
    shelf.add(jar);
    addCylinder(jar, 0.08, 0.085, 0.19, mat('#a8c4b0', { roughness: 0.15, transparent: true, opacity: 0.45 }), 0, 0.095, 0, { segments: 14 });
    addCylinder(jar, 0.09, 0.09, 0.035, brass, 0, 0.21, 0);
    addSphere(jar, 0.055, mat(['#cf9b5e', '#8fa86c', '#a4b68b'][i], { roughness: 1 }), 0, 0.07, 0, { sy: 0.75 });
  }
  addCylinder(shelf, 0.08, 0.1, 0.14, mat('#9a6b4e', { roughness: 0.9 }), 0.85, 1.72, 0.02);
  for (let i = 0; i < 4; i++) {
    addSphere(
      shelf,
      0.09,
      mat('#5f7c50', { roughness: 0.95 }),
      0.85 + Math.cos(i * 2.1) * 0.08,
      1.9 + i * 0.035,
      0.02 + Math.sin(i * 2.1) * 0.06,
      { sx: 1.3, sy: 0.4, sz: 0.8 }
    );
  }
  // Small painting above the shelf.
  const painting = new THREE.Group();
  painting.position.set(2.35, 2.72, -3.0);
  scene.add(painting);
  addBox(painting, 0.82, 0.62, 0.06, darkWood, 0, 0, 0);
  const paintingPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(0.72, 0.52),
    new THREE.MeshStandardMaterial({ map: paintingTexture(), roughness: 0.85 })
  );
  paintingPlane.position.z = 0.035;
  painting.add(paintingPlane);
  const paintingHotspot = addHotspot(painting, {
    id: 'painting',
    x: 0,
    y: 0,
    z: 0.1,
    radius: 0.38,
    title: 'A small painting',
    subtitle: 'The island, from a little farther away.',
    label: 'Study the painting',
  });

  // Foreground: boots, basket and a doormat.
  addCylinder(scene, 0.22, 0.18, 0.24, mat('#b99a6e', { roughness: 1 }), 2.75, 0.12, 2.35, { segments: 12 });
  addTorus(scene, 0.18, 0.022, darkWood, 2.75, 0.24, 2.35, { rx: Math.PI / 2 });
  for (const [x, z, ry] of [[-2.5, 2.3, 0.25], [-2.2, 2.36, -0.1]]) {
    const boot = new THREE.Group();
    boot.position.set(x, 0, z);
    boot.rotation.y = ry;
    scene.add(boot);
    addBox(boot, 0.15, 0.34, 0.17, darkWood, 0, 0.17, 0);
    addBox(boot, 0.15, 0.12, 0.34, darkWood, 0, 0.06, 0.09);
    addTorus(boot, 0.07, 0.015, mat('#8a6a45', { roughness: 1 }), 0, 0.33, 0, { rx: Math.PI / 2 });
  }
  const mat0 = addBox(scene, 1.1, 0.025, 0.6, mat('#a9885f', { roughness: 1 }), 0.35, 0.015, 2.72);

  // Garland and tiny warm lights along the ceiling.
  const leafMat = mat('#5f7a4e', { roughness: 0.95 });
  const berryMat = mat('#b85d44', { roughness: 0.8 });
  for (let i = 0; i < 30; i++) {
    const x = -3.1 + (i / 29) * 6.2;
    const z = -1.55 + Math.sin(i * 0.9) * 0.28;
    const leaf = addSphere(scene, 0.055, leafMat, x, 3.1 + Math.sin(i * 1.7) * 0.04, z, {
      sx: 1.7,
      sy: 0.4,
      sz: 0.7,
      castShadow: false,
    });
    leaf.rotation.z = Math.sin(i) * 0.8;
    if (i % 4 === 0) addSphere(scene, 0.025, berryMat, x, 3.07, z, { castShadow: false });
  }
  for (let i = 0; i < 8; i++) {
    const x = -2.8 + i * 0.8;
    const glow = new THREE.Mesh(
      new THREE.SphereGeometry(0.026, 6, 5),
      new THREE.MeshBasicMaterial({ color: '#ffd69a', toneMapped: false })
    );
    glow.position.set(x, 2.99, -1.25 + Math.sin(i * 2.1) * 0.2);
    scene.add(glow);
  }

  const lights = createRoomLights(scene, {
    warm: '#ffbd7c',
    intensity: 2.35,
    windowColor: '#ffd7a0',
    windowIntensity: 0.8,
  });
  lights.windowLight.position.set(2.7, 2.1, -0.4);

  // State and animation.
  let fireBoost = 1;
  let stokeTimer = 0;
  let kettleTimer = 0;
  let kettleWhistle = 0;
  let windowNight = false;
  let windowPulse = 0;
  let candleOn = true;
  let candleFlicker = 1;
  let time = 0;

  const actions = [
    { id: 'kettle', label: 'Put the kettle on' },
    { id: 'fire', label: 'Stoke the fire' },
    { id: 'cat', label: 'Pet the cat' },
    { id: 'window', label: 'Look outside' },
  ];

  const hints = {
    kettle: 'The kettle begins to murmur, then sing.',
    fire: 'The fire leans up the chimney and settles, content.',
    cat: 'Marmalade stretches, purrs, and pretends not to notice you.',
    window: 'The window holds a small, moving piece of the sky.',
    bed: 'The quilt is warm. The pillow smells of summer.',
    candle: 'The flame bends toward you, as if listening.',
    painting: 'The island in the painting has one more tree than it should.',
  };

  function trigger(id) {
    if (id === 'kettle') {
      kettleTimer = 4.6;
      kettleWhistle = 0;
      fireBoost = Math.max(fireBoost, 1.15);
    } else if (id === 'fire') {
      stokeTimer = 4.2;
      fireBoost = 1.65;
    } else if (id === 'cat') {
      cat.trigger();
    } else if (id === 'window') {
      windowNight = !windowNight;
      windowPulse = 1;
      lights.windowLight.color.set(windowNight ? '#a9c5ff' : '#ffd7a0');
    } else if (id === 'candle') {
      candleOn = !candleOn;
      candleFlame.visible = candleOn;
      candleLight.intensity = candleOn ? 0.5 : 0;
    }
    return hints[id] || 'The cottage breathes quietly around you.';
  }

  function update(dt, elapsed) {
    time = elapsed;
    stokeTimer = Math.max(0, stokeTimer - dt);
    fireBoost += ((stokeTimer > 0 ? 1.55 : 1) - fireBoost) * Math.min(1, dt * 2.4);
    fire.update(elapsed, fireBoost);
    const flameFlicker = 0.85 + Math.sin(elapsed * 11) * 0.1 + Math.sin(elapsed * 23.1) * 0.05;
    mantleFlame.scale.set(0.9, flameFlicker, 0.9);
    mantleLight.intensity = candleOn ? 0.4 * flameFlicker : 0.1;
    candleFlame.scale.set(1, 0.85 + Math.sin(elapsed * 12.3) * 0.12, 1);
    candleFlame.visible = candleOn;
    candleFlicker = candleOn ? 0.85 + Math.sin(elapsed * 13.7) * 0.12 : 0;
    candleLight.intensity = candleFlicker * 0.55;
    lampLight.intensity = 1.05 + Math.sin(elapsed * 1.7) * 0.07;

    kettleTimer = Math.max(0, kettleTimer - dt);
    const steamIntensity = kettleTimer > 0 ? 1.1 : 0.35;
    kettleSteam.update(elapsed, steamIntensity);
    const bob = kettleTimer > 0 ? Math.sin(elapsed * 9) * 0.012 : Math.sin(elapsed * 1.1) * 0.005;
    kettle.position.y = 1.13 + bob;
    kettle.rotation.z = kettleTimer > 0 ? Math.sin(elapsed * 15) * 0.025 : 0;
    if (kettleTimer > 0) {
      kettleWhistle = Math.min(1, kettleWhistle + dt * 1.5);
    } else {
      kettleWhistle = Math.max(0, kettleWhistle - dt);
    }
    cat.update(elapsed, dt);
    // Curtains sway in a draught.
    windowGroup.children.forEach((child, index) => {
      if (child.isMesh && child.geometry.type === 'BoxGeometry' && child.material === curtainMat) {
        child.rotation.x = Math.sin(elapsed * 0.7 + index) * 0.02;
      }
    });
    windowPulse = Math.max(0, windowPulse - dt * 0.55);
    lights.windowLight.intensity = 0.8 + windowPulse * 1.4 + Math.sin(elapsed * 1.3) * 0.05;
    mainLightFlicker(elapsed);
  }

  let lightBase = lights.main.intensity;
  function mainLightFlicker(elapsed) {
    lights.main.intensity = lightBase + Math.sin(elapsed * 1.9) * 0.06;
  }

  return {
    scene,
    camera: {
      radius: 6.3,
      theta: 0.06,
      phi: 1.31,
      target: new THREE.Vector3(0, 1.2, -0.1),
    },
    hotspots: [kettleHotspot, catHotspot, windowHotspot, bedHotspot, candleHotspot, paintingHotspot],
    allHotspots: scene.children,
    actions,
    trigger,
    update,
    hint: 'The cottage smells of tea and woodsmoke. Click the kettle, the fire, the window — or the cat.',
    kicker: 'Hazel Cottage · inside',
    dispose() {},
  };
}
