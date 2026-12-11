import * as THREE from 'three';
import {
  floorTexture,
  wallTexture,
  stoneWallTexture,
  rugTexture,
} from '../interiorAssets.js';
import {
  mat,
  addBox,
  addCylinder,
  addSphere,
  addTorus,
  addHotspot,
  createFlame,
  createSteam,
  createGlyphField,
  createRoomLights,
  glyphTexture,
} from '../props.js';
import { clamp, TAU } from '../../utils/math.js';
import { painterlyWoodTexture } from '../../utils/brushTextures.js';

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

export function buildRoundHouse(context = {}) {
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2('#2a2118', 0.03);

  const wood = mat('#d9c4a7', {
    map: painterlyWoodTexture('#7d5638', '#523522'),
    bumpMap: painterlyWoodTexture('#7d5638', '#523522'),
    bumpScale: 0.018,
    roughness: 0.9,
  });
  const darkWood = mat('#e2d3bd', {
    map: painterlyWoodTexture('#4b3320', '#2b1a0e'),
    bumpMap: painterlyWoodTexture('#4b3320', '#2b1a0e'),
    bumpScale: 0.018,
    roughness: 0.94,
  });
  const floorMat = mat('#ffffff', {
    map: floorTexture(),
    bumpMap: floorTexture(),
    bumpScale: 0.012,
    roughness: 0.88,
  });
  const plaster = mat('#ffffff', { map: wallTexture(), roughness: 0.97 });
  const stone = mat('#ffffff', { map: stoneWallTexture(), roughness: 0.97 });
  const iron = mat('#393733', { roughness: 0.48, metalness: 0.6 });
  const brass = mat('#c39c56', { roughness: 0.35, metalness: 0.65 });
  const copper = mat('#b56e45', { roughness: 0.4, metalness: 0.5 });
  const cream = mat('#efe0c3', { roughness: 0.9 });
  const terracotta = mat('#a85c42', { roughness: 0.92 });
  const leafMat = mat('#5c7d4f', { roughness: 0.95 });
  const leafLight = mat('#789b5d', { roughness: 0.95 });

  const arc = Math.PI * 2 - 1.3;
  const thetaStart = 0.65;

  // Floor and circular walls.
  const floor = new THREE.Mesh(new THREE.CircleGeometry(3.5, 64), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);
  const floorRim = new THREE.Mesh(new THREE.RingGeometry(3.35, 3.52, 64), darkWood);
  floorRim.rotation.x = -Math.PI / 2;
  floorRim.position.y = 0.01;
  scene.add(floorRim);

  const lowerWall = new THREE.Mesh(
    new THREE.CylinderGeometry(3.48, 3.52, 1.15, 40, 1, true, thetaStart, arc),
    mat('#ffffff', { map: stoneWallTexture(), roughness: 0.98, side: THREE.DoubleSide })
  );
  lowerWall.position.y = 0.575;
  lowerWall.receiveShadow = true;
  lowerWall.castShadow = true;
  scene.add(lowerWall);
  const upperMat = mat('#ffffff', { map: wallTexture(), roughness: 0.98, side: THREE.DoubleSide });
  const windowGap = 0.215;
  const upperWallLeft = new THREE.Mesh(
    new THREE.CylinderGeometry(3.44, 3.46, 1.95, 40, 1, true, thetaStart, Math.PI - windowGap - thetaStart),
    upperMat
  );
  upperWallLeft.position.y = 2.125;
  upperWallLeft.receiveShadow = true;
  scene.add(upperWallLeft);
  const upperWallRight = new THREE.Mesh(
    new THREE.CylinderGeometry(3.44, 3.46, 1.95, 40, 1, true, Math.PI + windowGap, thetaStart + arc - Math.PI - windowGap),
    upperMat
  );
  upperWallRight.position.y = 2.125;
  upperWallRight.receiveShadow = true;
  scene.add(upperWallRight);
  const windowSillBottom = 1.37;
  const windowSillTop = 2.79;
  const upperWallUnder = new THREE.Mesh(
    new THREE.CylinderGeometry(3.44, 3.46, windowSillBottom - 1.15, 40, 1, true, Math.PI - windowGap, windowGap * 2),
    upperMat
  );
  upperWallUnder.position.y = (1.15 + windowSillBottom) / 2;
  upperWallUnder.receiveShadow = true;
  scene.add(upperWallUnder);
  const upperWallOver = new THREE.Mesh(
    new THREE.CylinderGeometry(3.44, 3.46, 3.1 - windowSillTop, 40, 1, true, Math.PI - windowGap, windowGap * 2),
    upperMat
  );
  upperWallOver.position.y = (windowSillTop + 3.1) / 2;
  upperWallOver.receiveShadow = true;
  scene.add(upperWallOver);
  {
    // The cut is rectangular so the curved wall stays simple; this plate
    // fills its corners around the circular opening.
    const plate = new THREE.Shape();
    const half = 0.72;
    plate.moveTo(-half, -half);
    plate.lineTo(half, -half);
    plate.lineTo(half, half);
    plate.lineTo(-half, half);
    plate.closePath();
    const hole = new THREE.Path();
    hole.absarc(0, 0, 0.7, 0, Math.PI * 2, true);
    plate.holes.push(hole);
    const plateGeo = new THREE.ExtrudeGeometry(plate, { depth: 0.02, bevelEnabled: false, curveSegments: 24 });
    const filler = new THREE.Mesh(plateGeo, upperMat);
    filler.position.set(0, 2.08, -3.44);
    filler.receiveShadow = true;
    scene.add(filler);
  }
  const band = new THREE.Mesh(
    new THREE.CylinderGeometry(3.5, 3.5, 0.14, 40, 1, true, thetaStart, arc),
    wood
  );
  band.position.y = 1.16;
  scene.add(band);
  const cornice = new THREE.Mesh(
    new THREE.CylinderGeometry(3.52, 3.52, 0.12, 40, 1, true, thetaStart, arc),
    darkWood
  );
  cornice.position.y = 3.06;
  scene.add(cornice);

  // Conical thatch ceiling seen from within.
  const ceiling = new THREE.Mesh(
    new THREE.ConeGeometry(3.8, 1.7, 32, 1, true),
    mat('#7d5c3b', { side: THREE.BackSide, roughness: 1 })
  );
  ceiling.position.y = 3.1 + 0.85;
  ceiling.receiveShadow = true;
  scene.add(ceiling);
  const rafters = new THREE.Group();
  scene.add(rafters);
  for (let i = 0; i < 10; i++) {
    const a = thetaStart + 0.2 + (i / 9) * (arc - 0.4);
    const end = new THREE.Vector3(Math.sin(a) * 3.38, 3.08, Math.cos(a) * 3.38);
    connect(rafters, new THREE.Vector3(0, 4.48, 0), end, 0.045, darkWood, 5);
  }
  addTorus(rafters, 3.32, 0.05, darkWood, 0, 3.06, 0, {
    rx: Math.PI / 2,
    arc: arc - 0.2,
    rz: thetaStart + 0.1,
    tubularSegments: 40,
  });

  // Front timber arch framing the open side.
  for (const side of [-1, 1]) {
    addCylinder(scene, 0.1, 0.13, 3.15, darkWood, side * 2.72, 1.57, 2.35);
  }
  addBox(scene, 5.8, 0.2, 0.22, darkWood, 0, 3.12, 2.35);
  for (const side of [-1, 1]) {
    const brace = addBox(scene, 0.07, 0.07, 1.0, darkWood, side * 2.3, 2.93, 2.05, {
      rx: -0.55,
      ry: side * 0.65,
    });
  }

  // Back window.
  const windowGroup = new THREE.Group();
  windowGroup.position.set(0, 2.08, -3.33);
  scene.add(windowGroup);
  addTorus(windowGroup, 0.62, 0.075, darkWood, 0, 0, 0, { tubularSegments: 32 });
  const glassMaterial = new THREE.MeshStandardMaterial({
    color: '#eaf4ff',
    transparent: true,
    opacity: 0.1,
    roughness: 0.06,
    metalness: 0.05,
    emissive: new THREE.Color('#a9c4ff'),
    emissiveIntensity: 0.03,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const glass = new THREE.Mesh(new THREE.CircleGeometry(0.55, 36), glassMaterial);
  glass.position.z = 0.012;
  windowGroup.add(glass);
  addBox(windowGroup, 0.045, 1.05, 0.035, darkWood, 0, 0, 0.04);
  addBox(windowGroup, 1.05, 0.045, 0.035, darkWood, 0, 0, 0.04);
  addBox(windowGroup, 1.5, 0.09, 0.3, wood, 0, -0.68, 0.02);
  for (let i = 0; i < 3; i++) {
    addCylinder(windowGroup, 0.05, 0.055, 0.11, mat(['#9c6345', '#789a66', '#c79d58'][i], { roughness: 1 }), -0.34 + i * 0.3, -0.59, 0.06);
  }
  const windowHotspot = addHotspot(windowGroup, {
    id: 'window',
    x: 0,
    y: 0,
    z: 0.15,
    radius: 0.66,
    title: 'The round window',
    subtitle: 'The pond flashes between the leaves.',
    label: 'Look at the pond',
  });

  // Woven rug.
  const rug = new THREE.Mesh(
    new THREE.CircleGeometry(1.9, 48),
    new THREE.MeshStandardMaterial({
      map: rugTexture('#4f7062'),
      bumpMap: rugTexture('#4f7062'),
      bumpScale: 0.014,
      roughness: 1,
      side: THREE.DoubleSide,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    })
  );
  rug.rotation.x = -Math.PI / 2;
  rug.scale.set(1.2, 1, 1);
  rug.position.set(0.2, 0.018, 0.1);
  rug.receiveShadow = true;
  scene.add(rug);

  // Central hearth and cauldron.
  const hearth = new THREE.Group();
  hearth.position.set(0.15, 0, -0.25);
  scene.add(hearth);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU;
    const stoneBlock = addSphere(hearth, 0.19, mat(i % 2 ? '#7c7a72' : '#969287', { roughness: 1 }), Math.cos(a) * 0.9, 0.1, Math.sin(a) * 0.9, {
      sx: 1.35,
      sy: 0.62,
      sz: 1.0,
    });
    stoneBlock.rotation.y = a;
  }
  addCylinder(hearth, 0.82, 0.9, 0.12, mat('#5a5750', { roughness: 1 }), 0, 0.07, 0, { segments: 24 });
  for (let i = 0; i < 4; i++) {
    const log = addCylinder(hearth, 0.06, 0.075, 0.85, wood, 0, 0.18 + i * 0.04, 0, {
      rx: Math.PI / 2,
      rz: Math.PI / 2 + i * 0.5,
      segments: 6,
    });
  }
  const fire = createFlame(hearth, {
    x: 0,
    y: 0.12,
    z: 0,
    scale: 1.15,
    intensity: 2.3,
  });

  const pot = new THREE.Group();
  pot.position.set(0.15, 0.95, -0.25);
  scene.add(pot);
  const potBody = new THREE.Mesh(
    new THREE.SphereGeometry(0.52, 24, 16, 0, TAU, 0, Math.PI * 0.62),
    mat('#35322e', { roughness: 0.55, metalness: 0.55, side: THREE.DoubleSide })
  );
  potBody.scale.y = 0.78;
  potBody.castShadow = true;
  pot.add(potBody);
  addTorus(pot, 0.475, 0.045, iron, 0, 0.29, 0, { rx: Math.PI / 2, tubularSegments: 32 });
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * TAU + 0.5;
    connect(
      scene,
      new THREE.Vector3(0.15 + Math.cos(a) * 0.42, 1.15, -0.25 + Math.sin(a) * 0.42),
      new THREE.Vector3(0.15 + Math.cos(a) * 0.68, 0.16, -0.25 + Math.sin(a) * 0.68),
      0.022,
      iron,
      5
    );
  }
  const soupMaterial = new THREE.MeshStandardMaterial({
    color: '#b68650',
    roughness: 0.55,
    emissive: new THREE.Color('#6e4b24'),
    emissiveIntensity: 0.35,
  });
  const soup = new THREE.Mesh(new THREE.CircleGeometry(0.43, 24), soupMaterial);
  soup.rotation.x = -Math.PI / 2;
  soup.position.y = 0.285;
  pot.add(soup);
  const bubbles = [];
  for (let i = 0; i < 11; i++) {
    const a = Math.random() * TAU;
    const r = Math.sqrt(Math.random()) * 0.32;
    const bubble = addSphere(pot, 0.035 + Math.random() * 0.03, mat('#e4d3a8', { roughness: 0.4 }), Math.cos(a) * r, 0.29, Math.sin(a) * r, {
      castShadow: false,
    });
    bubble.userData = {
      phase: Math.random(),
      speed: 0.18 + Math.random() * 0.18,
      x: Math.cos(a) * r,
      z: Math.sin(a) * r,
      size: 0.7 + Math.random() * 0.6,
    };
    bubbles.push(bubble);
  }
  for (let i = 0; i < 8; i++) {
    const a = Math.random() * TAU;
    const r = Math.random() * 0.28;
    addSphere(pot, 0.024, mat(i % 2 ? '#8f9a5e' : '#d79251', { roughness: 1 }), Math.cos(a) * r, 0.3, Math.sin(a) * r, {
      sy: 0.35,
      castShadow: false,
    });
  }
  const ladlePivot = new THREE.Group();
  ladlePivot.position.set(0, 0.25, 0);
  pot.add(ladlePivot);
  const ladle = new THREE.Group();
  ladlePivot.add(ladle);
  addCylinder(ladle, 0.018, 0.018, 1.0, darkWood, 0.28, 0.38, 0, { rz: -0.55 });
  addSphere(ladle, 0.09, iron, 0.52, 0.12, 0, { sy: 0.45 });
  const cauldronSteam = createSteam(pot, {
    x: 0,
    y: 0.32,
    z: 0,
    count: 12,
    color: '#f4ecdc',
    size: 0.35,
    rise: 1.35,
    speed: 0.2,
    opacity: 0.24,
  });
  const cauldronHotspot = addHotspot(pot, {
    id: 'cauldron',
    x: 0,
    y: 0.3,
    z: 0,
    radius: 0.56,
    title: 'The soup pot',
    subtitle: 'Something root-and-honey is simmering.',
    label: 'Stir the soup',
  });

  // Hanging chandelier.
  const chandelier = new THREE.Group();
  chandelier.position.set(0.15, 3.05, -0.15);
  scene.add(chandelier);
  addCylinder(chandelier, 0.014, 0.014, 0.9, iron, 0, 0.45, 0);
  addTorus(chandelier, 0.48, 0.03, iron, 0, -0.02, 0, { rx: Math.PI / 2, tubularSegments: 24 });
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU;
    addCylinder(chandelier, 0.028, 0.033, 0.14, cream, Math.cos(a) * 0.46, 0.06, Math.sin(a) * 0.46);
    const flame = new THREE.Mesh(
      new THREE.ConeGeometry(0.022, 0.07, 6),
      new THREE.MeshBasicMaterial({
        color: '#ffdda0',
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      })
    );
    flame.position.set(Math.cos(a) * 0.46, 0.17, Math.sin(a) * 0.46);
    chandelier.add(flame);
  }
  const chandelierLight = new THREE.PointLight('#ffbc73', 0.8, 6, 2);
  chandelierLight.position.set(0.15, 2.75, -0.15);
  scene.add(chandelierLight);

  // Prep table.
  const prep = new THREE.Group();
  prep.position.set(-2.05, 0, 0.5);
  prep.rotation.y = 0.38;
  scene.add(prep);
  addBox(prep, 2.0, 0.09, 1.0, wood, 0, 0.86, 0);
  for (const [x, z] of [[-0.85, -0.38], [0.85, -0.38], [-0.85, 0.38], [0.85, 0.38]]) {
    addBox(prep, 0.07, 0.82, 0.07, darkWood, x, 0.43, z);
  }
  addBox(prep, 1.5, 0.035, 0.4, darkWood, 0.02, 0.92, 0.02, { ry: 0.03 });
  for (let i = 0; i < 3; i++) {
    addCylinder(prep, 0.035, 0.045, 0.18, mat('#e08a4e', { roughness: 0.9 }), -0.45 + i * 0.11, 0.96, 0.08, {
      rz: Math.PI / 2,
      segments: 7,
    });
  }
  addSphere(prep, 0.12, mat('#8ba25e', { roughness: 0.95 }), 0.05, 1.02, 0.02, { sy: 0.75 });
  addSphere(prep, 0.07, mat('#b44f3f', { roughness: 0.9 }), 0.33, 0.99, 0.12);
  addBox(prep, 0.32, 0.02, 0.1, mat('#b8b2a2', { roughness: 0.6, metalness: 0.3 }), -0.2, 0.945, -0.25);
  addBox(prep, 0.2, 0.02, 0.05, darkWood, -0.2, 0.955, -0.36);
  const bowl = addCylinder(prep, 0.2, 0.13, 0.12, cream, 0.48, 0.985, -0.08, { segments: 20 });
  addTorus(prep, 0.15, 0.018, cream, 0.48, 1.02, -0.08, { rx: Math.PI / 2 });
  addCylinder(prep, 0.16, 0.16, 0.02, mat('#a48347', { roughness: 1 }), 0.48, 0.94, -0.08);
  // Stool at the table.
  addCylinder(prep, 0.24, 0.27, 0.09, darkWood, -0.3, 0.49, 0.85, { segments: 12 });
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * TAU + 0.3;
    addBox(prep, 0.05, 0.46, 0.05, darkWood, -0.3 + Math.cos(a) * 0.16, 0.24, 0.85 + Math.sin(a) * 0.16);
  }

  // Gramophone and side table.
  const music = new THREE.Group();
  music.position.set(2.15, 0, 0.85);
  music.rotation.y = -0.55;
  scene.add(music);
  addBox(music, 1.0, 0.7, 0.62, darkWood, 0, 0.6, 0);
  addBox(music, 1.06, 0.06, 0.68, wood, 0, 0.98, 0);
  for (const [x, z] of [[-0.38, -0.2], [0.38, -0.2], [-0.38, 0.2], [0.38, 0.2]]) {
    addBox(music, 0.06, 0.25, 0.06, darkWood, x, 0.14, z);
  }
  const record = addCylinder(music, 0.28, 0.28, 0.03, mat('#2f2b27', { roughness: 0.3, metalness: 0.15 }), 0, 1.03, 0, { segments: 24 });
  addCylinder(record, 0.055, 0.055, 0.035, mat('#a66c46', { roughness: 0.6 }), 0, 1.02, 0, { segments: 16 });
  const needleArm = addCylinder(music, 0.012, 0.012, 0.4, brass, 0.12, 1.12, -0.12, { rz: 1.1, rx: 0.4 });
  const horn = new THREE.Group();
  horn.position.set(-0.1, 1.22, 0.12);
  horn.rotation.set(0.25, 0.35, -0.15);
  music.add(horn);
  const hornCone = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.065, 0.55, 16, 1, true),
    mat('#bd8c45', { roughness: 0.35, metalness: 0.7, side: THREE.DoubleSide })
  );
  hornCone.rotation.z = -0.8;
  hornCone.position.set(-0.12, 0.18, 0);
  horn.add(hornCone);
  addTorus(horn, 0.32, 0.02, brass, -0.3, 0.45, 0, { rx: Math.PI / 2, rz: 0.1, ry: 0.3 });
  addCylinder(horn, 0.03, 0.05, 0.22, brass, -0.02, 0.02, 0, { rz: 0.5 });
  const crank = addCylinder(music, 0.014, 0.014, 0.18, brass, 0.52, 0.82, 0, { rz: Math.PI / 2 });
  crank.rotation.z = Math.PI / 2;
  const notes = createGlyphField(music, {
    glyphs: ['♪', '♫', '♩'],
    color: '#ffdda0',
    count: 9,
    origin: new THREE.Vector3(-0.3, 1.5, 0.1),
    rise: 1.9,
    radius: 0.75,
    speed: 0.32,
    size: 0.22,
  });
  const musicHotspot = addHotspot(music, {
    id: 'gramophone',
    x: 0,
    y: 1.1,
    z: 0.1,
    radius: 0.55,
    title: 'The gramophone',
    subtitle: 'A record of rain and faraway fiddles.',
    label: 'Wind the gramophone',
  });

  // Fern in the corner.
  const fern = new THREE.Group();
  fern.position.set(-2.55, 0, -1.85);
  scene.add(fern);
  addCylinder(fern, 0.3, 0.22, 0.46, terracotta, 0, 0.23, 0, { segments: 16 });
  addTorus(fern, 0.3, 0.035, terracotta, 0, 0.45, 0, { rx: Math.PI / 2 });
  const fronds = new THREE.Group();
  fronds.position.y = 0.43;
  fern.add(fronds);
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * TAU;
    const frond = addSphere(fronds, 0.09, i % 2 ? leafMat : leafLight, Math.cos(a) * 0.24, 0.28 + Math.random() * 0.14, Math.sin(a) * 0.24, {
      sx: 1.5,
      sy: 0.18,
      sz: 0.9,
    });
    frond.rotation.y = -a;
    frond.rotation.z = 0.5;
  }
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU + 0.4;
    const stem = connect(fronds, new THREE.Vector3(0, 0.02, 0), new THREE.Vector3(Math.cos(a) * 0.55, 0.65 + (i % 3) * 0.08, Math.sin(a) * 0.55), 0.012, leafMat, 4);
    for (let j = 0; j < 4; j++) {
      const t = 0.35 + j * 0.15;
      addSphere(
        fronds,
        0.06,
        j % 2 ? leafMat : leafLight,
        Math.cos(a) * 0.55 * t,
        0.02 + (0.65 + (i % 3) * 0.08) * t,
        Math.sin(a) * 0.55 * t,
        { sx: 1.6, sy: 0.25, sz: 0.55, castShadow: false }
      ).rotation.y = -a;
    }
  }
  const blossom = new THREE.Group();
  blossom.position.y = 0.62;
  fronds.add(blossom);
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * TAU;
    const flower = new THREE.Group();
    flower.position.set(Math.cos(a) * 0.2, 0.15 + Math.sin(i * 2.2) * 0.2, Math.sin(a) * 0.2);
    blossom.add(flower);
    for (let p = 0; p < 5; p++) {
      const pa = (p / 5) * TAU;
      addSphere(flower, 0.035, mat('#e5a1b0', { roughness: 0.9 }), Math.cos(pa) * 0.035, 0, Math.sin(pa) * 0.035, {
        sx: 1,
        sy: 0.35,
        sz: 1,
        castShadow: false,
      });
    }
    addSphere(flower, 0.02, mat('#f3d884', { roughness: 0.8 }), 0, 0.005, 0, { castShadow: false });
  }
  blossom.scale.setScalar(0.01);
  const fernHotspot = addHotspot(fern, {
    id: 'fern',
    x: 0,
    y: 0.9,
    z: 0,
    radius: 0.55,
    title: 'The potted fern',
    subtitle: 'It has been waiting for a drink.',
    label: 'Water the fern',
  });

  // Hanging herbs.
  const herbs = new THREE.Group();
  herbs.position.set(-1.7, 2.78, -0.25);
  scene.add(herbs);
  addCylinder(herbs, 0.012, 0.012, 0.45, darkWood, 0, 0.22, 0);
  const herbBundle = new THREE.Group();
  herbBundle.position.y = -0.02;
  herbs.add(herbBundle);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * TAU;
    const stem = connect(herbBundle, new THREE.Vector3(0, 0, 0), new THREE.Vector3(Math.cos(a) * 0.1, -0.28 - (i % 2) * 0.1, Math.sin(a) * 0.1), 0.008, leafMat, 4);
    for (let j = 0; j < 4; j++) {
      const leaf = addSphere(herbBundle, 0.035, j % 2 ? leafMat : leafLight, Math.cos(a) * (0.06 + j * 0.02), -0.1 - j * 0.06, Math.sin(a) * (0.06 + j * 0.02), {
        sx: 1.4,
        sy: 0.25,
        sz: 0.55,
        castShadow: false,
      });
      leaf.rotation.y = -a;
    }
  }
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * TAU + 0.5;
    addSphere(herbBundle, 0.028, mat('#b4614a', { roughness: 0.8 }), Math.cos(a) * 0.05, -0.3, Math.sin(a) * 0.05, { castShadow: false });
  }
  const herbsHotspot = addHotspot(herbs, {
    id: 'herbs',
    x: 0,
    y: -0.14,
    z: 0,
    radius: 0.34,
    title: 'Bundles of thyme',
    subtitle: 'A little dusty, very fragrant.',
    label: 'Breathe in the herbs',
  });

  // Sideboard beneath the window.
  const sideboard = new THREE.Group();
  sideboard.position.set(0, 0, -2.9);
  scene.add(sideboard);
  addBox(sideboard, 1.9, 0.78, 0.5, wood, 0, 0.39, 0);
  addBox(sideboard, 1.98, 0.07, 0.56, darkWood, 0, 0.8, 0);
  for (const x of [-0.55, 0.55]) {
    addBox(sideboard, 0.6, 0.5, 0.03, darkWood, x, 0.41, 0.27);
    addSphere(sideboard, 0.025, brass, x, 0.41, 0.3);
  }
  for (let i = 0; i < 4; i++) {
    const jar = addCylinder(
      sideboard,
      0.07 + (i % 2) * 0.02,
      0.08 + (i % 2) * 0.02,
      0.18 + (i % 3) * 0.03,
      mat(['#c5aa77', '#8c9a76', '#b98f6b', '#aeb5a4'][i], { roughness: 0.8 }),
      -0.62 + i * 0.34,
      0.92,
      0.02,
      { segments: 12 }
    );
    addCylinder(sideboard, 0.06, 0.06, 0.02, cream, -0.62 + i * 0.34, 1.01 + (i % 3) * 0.015, 0.02, { segments: 10 });
  }
  for (let i = 0; i < 2; i++) {
    addSphere(sideboard, 0.1, mat('#cf9a4f', { roughness: 0.95 }), 0.75, 0.91 + i * 0.13, 0.02, { sy: 0.75 });
  }

  // Copper pans on the wall and a braid of garlic.
  for (let i = 0; i < 3; i++) {
    const a = 2.35 + i * 0.33;
    const pan = new THREE.Group();
    pan.position.set(Math.sin(a) * 3.3, 2.2 + i * 0.22, Math.cos(a) * 3.3);
    pan.rotation.y = -a;
    scene.add(pan);
    const disc = addCylinder(pan, 0.2, 0.2, 0.045, copper, 0, 0, 0, { rx: Math.PI / 2 });
    addTorus(pan, 0.2, 0.02, brass, 0, 0, 0.02);
    addCylinder(pan, 0.018, 0.018, 0.2, iron, 0, 0.27, 0);
  }
  const garlic = new THREE.Group();
  garlic.position.set(-2.2, 2.42, -2.2);
  garlic.rotation.y = 0.8;
  scene.add(garlic);
  for (let i = 0; i < 6; i++) {
    addSphere(garlic, 0.055, cream, Math.sin(i * 1.9) * 0.07, -i * 0.11, Math.cos(i * 1.9) * 0.04, { sy: 1.15 });
  }
  addCylinder(garlic, 0.006, 0.006, 0.5, leafMat, 0, 0.3, 0);

  // Baskets, gourds and a stool.
  const basket = new THREE.Group();
  basket.position.set(2.75, 0, 2.0);
  scene.add(basket);
  addCylinder(basket, 0.33, 0.24, 0.4, mat('#b18a57', { roughness: 1 }), 0, 0.2, 0, { segments: 14 });
  addTorus(basket, 0.31, 0.025, mat('#8a673d', { roughness: 1 }), 0, 0.4, 0, { rx: Math.PI / 2 });
  addTorus(basket, 0.2, 0.02, mat('#8a673d', { roughness: 1 }), 0, 0.55, 0, { rx: 0, ry: 0, rz: 0 });
  for (let i = 0; i < 4; i++) {
    addSphere(basket, 0.07, mat(['#b36a3d', '#d69c4e', '#8e9a57'][i % 3], { roughness: 1 }), -0.1 + i * 0.07, 0.42, 0.02, { sy: 0.8 });
  }
  for (let i = 0; i < 2; i++) {
    addSphere(scene, 0.17, mat(i ? '#d18c3e' : '#b76839', { roughness: 0.95 }), -2.9 + i * 0.4, 0.17, 1.95, { sy: 0.7 });
    addCylinder(scene, 0.025, 0.025, 0.09, leafMat, -2.9 + i * 0.4, 0.31, 1.95);
  }
  addCylinder(scene, 0.26, 0.29, 0.42, darkWood, 1.5, 0.21, 1.75, { segments: 12 });

  // Dried pepper string and small warm garland.
  for (let i = 0; i < 7; i++) {
    addSphere(scene, 0.035, mat('#b84d37', { roughness: 0.9 }), -2.6 + Math.sin(i) * 0.1, 2.7 - i * 0.13, -2.3, { sy: 1.4 });
  }
  for (let i = 0; i < 12; i++) {
    const a = thetaStart + 0.35 + (i / 11) * (arc - 0.7);
    const x = Math.sin(a) * 3.32;
    const z = Math.cos(a) * 3.32;
    const dot = new THREE.Mesh(
      new THREE.SphereGeometry(0.026, 5, 4),
      new THREE.MeshBasicMaterial({ color: '#ffd69a', toneMapped: false })
    );
    dot.position.set(x, 2.9, z);
    scene.add(dot);
  }

  const lights = createRoomLights(scene, {
    warm: '#ffbc74',
    intensity: 2.15,
    windowColor: '#ffd39a',
    windowIntensity: 0.85,
  });
  lights.windowLight.position.set(0, 2.1, -2.6);

  // Animation state.
  let stirTimer = 0;
  let playing = false;
  let bloom = 0;
  let sniffTimer = 0;
  let time = 0;

  const actions = [
    { id: 'cauldron', label: 'Stir the soup' },
    { id: 'gramophone', label: 'Wind the gramophone' },
    { id: 'fern', label: 'Water the fern' },
    { id: 'herbs', label: 'Breathe the herbs' },
  ];

  const hints = {
    cauldron: 'The ladle turns. The soup answers with a bubble and a sigh.',
    gramophone: 'The record crackles; a small orchestra of rain begins.',
    fern: 'The fern unfurls tiny pink stars, one by one.',
    herbs: 'Thyme, rosemary, and something sweeter. Your shoulders drop.',
    window: 'Beyond the glass, the pond is all little silver coins.',
  };

  function trigger(id) {
    if (id === 'cauldron') {
      stirTimer = 4.2;
      for (const bubble of bubbles) bubble.userData.phase = Math.random();
    } else if (id === 'gramophone') {
      playing = !playing;
    } else if (id === 'fern') {
      bloom = 1;
    } else if (id === 'herbs') {
      sniffTimer = 3.2;
    }
    return hints[id] || 'The round house settles around you like a held breath.';
  }

  const rootLightIntensity = lights.main.intensity;

  function update(dt, elapsed) {
    time = elapsed;
    stirTimer = Math.max(0, stirTimer - dt);
    sniffTimer = Math.max(0, sniffTimer - dt);
    fire.update(elapsed, stirTimer > 0 ? 1.25 : 1);
    chandelierLight.intensity = 0.78 + Math.sin(elapsed * 1.4) * 0.06;
    lights.main.intensity = rootLightIntensity + Math.sin(elapsed * 1.1) * 0.04;

    for (const bubble of bubbles) {
      const d = bubble.userData;
      d.phase += dt * d.speed * (stirTimer > 0 ? 2.4 : 1);
      if (d.phase > 1) d.phase -= 1;
      const t = d.phase;
      const pop = Math.sin(Math.PI * t);
      bubble.position.set(d.x, 0.29 + t * 0.035, d.z);
      bubble.scale.setScalar(Math.max(0.001, pop) * d.size);
    }
    cauldronSteam.update(elapsed, stirTimer > 0 ? 1.5 : 0.8);
    const targetLadle = stirTimer > 0 ? Math.sin(elapsed * 5.2) * 0.5 + elapsed * 0.9 : Math.sin(elapsed * 0.5) * 0.08;
    ladlePivot.rotation.y += (targetLadle - ladlePivot.rotation.y) * Math.min(1, dt * 6);
    ladle.rotation.x = stirTimer > 0 ? Math.sin(elapsed * 4) * 0.16 : 0;
    soupMaterial.emissiveIntensity = 0.3 + Math.sin(elapsed * 1.2) * 0.08 + (stirTimer > 0 ? 0.12 : 0);

    record.rotation.y += dt * (playing ? 3.4 : 0.15);
    notes.update(elapsed, playing ? 1 : 0.0);
    music.rotation.z = playing ? Math.sin(elapsed * 0.8) * 0.003 : 0;

    bloom = Math.max(0, bloom - dt * 0.06);
    const bloomTarget = bloom > 0.02 ? 1 : 0.01;
    blossom.scale.setScalar(blossom.scale.x + (bloomTarget - blossom.scale.x) * Math.min(1, dt * 2.2));
    fronds.rotation.z = Math.sin(elapsed * 0.9) * 0.012;
    herbs.rotation.z = Math.sin(elapsed * 1.1) * (0.02 + (sniffTimer > 0 ? 0.06 : 0));
    herbBundle.rotation.x = Math.sin(elapsed * 1.4 + 0.6) * 0.025;

    chandelier.rotation.y = Math.sin(elapsed * 0.25) * 0.03;
    windowGroup.rotation.z = Math.sin(elapsed * 0.6) * 0.002;
  }

  return {
    scene,
    camera: {
      radius: 6.6,
      theta: 0.04,
      phi: 1.3,
      target: new THREE.Vector3(0.1, 1.15, -0.2),
    },
    hotspots: [cauldronHotspot, musicHotspot, fernHotspot, herbsHotspot, windowHotspot],
    actions,
    trigger,
    update,
    hint: 'Soup nudges the lid. The gramophone is quiet. The fern could use a drink.',
    kicker: 'The Round House · inside',
    dispose() {},
  };
}
