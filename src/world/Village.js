import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { batchStaticGroup } from '../utils/batchStatic.js';
import {
  HOUSES,
  PATHS,
  POND,
  VILLAGE,
  WELL,
  WINDMILL,
  WATERFALL_TOP,
  OLD_OAK,
  ISLAND,
  TAU_CONST,
  closestStreamPoint,
} from './Layout.js';
import { terrainHeight } from './heightfield.js';
import { mulberry32, clamp, lerp, smoothstep, TAU } from '../utils/math.js';
import { addSnowShader } from '../utils/shaders.js';
import { glowTexture, softDotTexture } from '../utils/textures.js';
import {
  painterlyWoodTexture,
  painterlyIronTexture,
  plasterTexture,
  stoneTexture,
  thatchTexture,
  shingleTexture,
  windowGlassTexture,
  lampGlassTexture,
  snowBrushTexture,
} from '../utils/brushTextures.js';

const WOOD = '#725030';
const DARK_WOOD = '#4b3320';
const STONE = '#8b8372';
const PLASTER = '#efe4cb';

// A settled drift is rounded on top but pressed flat where it meets the
// shingles. Noise on the sphere gives it a soft, cloud-like silhouette rather
// than the clean ball shape of a plain primitive.
function makeSnowLumpGeometry(seed) {
  const geo = new THREE.SphereGeometry(1, 14, 9);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const n =
      Math.sin(v.x * 4.3 + seed * 1.7) * Math.cos(v.z * 5.1 - seed * 0.9) * 0.55 +
      Math.sin(v.y * 6.4 + seed * 3.1) * 0.3 +
      Math.sin((v.x + v.z) * 8.7 + seed) * 0.15;
    const swell = 1 + n * 0.17;
    v.x *= swell;
    v.z *= swell;
    v.y *= 1 + n * 0.1;
    // Flatten the base and let the lower rim slump outward; snow does not
    // balance on the roof like a marble.
    if (v.y < -0.18) {
      const t = Math.min(1, (-0.18 - v.y) / 0.82);
      v.y = -0.18 - t * 0.06;
      v.x *= 1 + t * 0.08;
      v.z *= 1 + t * 0.08;
    }
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

const SNOW_UP = new THREE.Vector3(0, 1, 0);
const SNOW_AXIS_Z = new THREE.Vector3(0, 0, 1);

// Exact roof surface under a drift. Snow is laid on this analytic surface and
// tilted to its normal, so a lump can never hover over a slope or an eave.
function roofSurfacePoint(spec, x, z) {
  if (spec.kind === 'gable') {
    const half = Math.max(0.05, spec.halfWidth);
    const px = clamp(x, -half, half);
    const slope = spec.height / half;
    const y = spec.baseY + spec.height * (1 - Math.abs(px) / half);
    const inv = 1 / Math.hypot(slope, 1);
    const side = px < -1e-5 ? -1 : 1;
    return { x: px, y, z, nx: side * slope * inv, ny: inv, nz: 0 };
  }
  const radius = Math.max(0.05, spec.radius);
  const r = Math.min(Math.hypot(x, z), radius);
  const a = Math.atan2(z, x);
  const slope = spec.height / radius;
  const inv = 1 / Math.hypot(slope, 1);
  const y = spec.baseY + spec.height * (1 - r / radius);
  return {
    x: Math.cos(a) * r,
    y,
    z: Math.sin(a) * r,
    nx: Math.cos(a) * slope * inv,
    ny: inv,
    nz: Math.sin(a) * slope * inv,
  };
}

function roundedRectShape(w, h, r) {
  const x = -w / 2;
  const y = -h / 2;
  const shape = new THREE.Shape();
  shape.moveTo(x + r, y);
  shape.lineTo(x + w - r, y);
  shape.quadraticCurveTo(x + w, y, x + w, y + r);
  shape.lineTo(x + w, y + h - r);
  shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  shape.lineTo(x + r, y + h);
  shape.quadraticCurveTo(x, y + h, x, y + h - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);
  return shape;
}

// A stone surround with a real opening, so the glass can sit down inside it
// instead of being a glowing plate stuck onto the wall.
function windowSurroundGeometry(outerW, outerH, innerW, innerH) {
  const shape = roundedRectShape(outerW, outerH, 0.045);
  const hole = new THREE.Path();
  hole.moveTo(-innerW / 2, -innerH / 2);
  hole.lineTo(-innerW / 2, innerH / 2);
  hole.lineTo(innerW / 2, innerH / 2);
  hole.lineTo(innerW / 2, -innerH / 2);
  hole.closePath();
  shape.holes.push(hole);
  return new THREE.ExtrudeGeometry(shape, {
    depth: 0.05,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.01,
    bevelSegments: 2,
    curveSegments: 6,
  });
}

function connectRod(parent, a, b, radius, material, segments = 5) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, len, segments), material);
  rod.position.copy(a).add(b).multiplyScalar(0.5);
  rod.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  parent.add(rod);
  return rod;
}

const HOUSE_TYPES = ['cottage', 'round', 'tower'];
const HOUSE_NAMES = {
  cottage: ['Bramble Cottage', 'Clover Nook', 'Acorn Rest', 'Mossy Hollow', 'Pip’s Cottage'],
  round: ['The Dumpling House', 'Hearth Circle', 'Roundabout', 'Button House', 'Soup Lodge'],
  tower: ['Lark Tower', 'Fern Spire', 'The Tall Cupboard', 'Watchful Tower', 'Mosslight Tower'],
};
const HOUSE_SUBTITLES = {
  cottage: ['a crooked little home', 'smoke curling from the chimney', 'warm windows and a low door'],
  round: ['soup always on the stove', 'a house with no corners', 'round walls, round welcome'],
  tower: ['a room with a long view', 'stairs that creak kindly', 'high windows full of sky'],
};

function distanceToPolyline(x, z, points) {
  let best = Infinity;
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i];
    const b = points[i + 1];
    const vx = b.x - a.x;
    const vz = b.z - a.z;
    const len2 = vx * vx + vz * vz || 1;
    const t = clamp(((x - a.x) * vx + (z - a.z) * vz) / len2, 0, 1);
    const cx = a.x + vx * t;
    const cz = a.z + vz * t;
    best = Math.min(best, Math.hypot(x - cx, z - cz));
  }
  return best;
}

function shadowify(obj, cast = true, receive = true) {
  obj.castShadow = cast;
  obj.receiveShadow = receive;
  return obj;
}

export class Village {
  constructor({ lowPower = false } = {}) {
    this.group = new THREE.Group();
    this.group.name = 'village';
    this.lowPower = lowPower;
    this.houses = [];
    this.housesById = {};
    this.interactiveMeshes = [];
    this.lanternSprites = [];
    this.roofSnowUniforms = [];
    this.snowCaps = [];
    this.random = mulberry32(4102);
    this.smokePuffs = [];
    this.hoveredHouse = null;
    this.addedHouseCount = 0;
    this.houseSerial = 0;
    this.houseCap = lowPower ? 4 : 7;
    this.houseTypeCursor = 0;
    this.buildMaterials();
    this.buildPaths();
    this.buildHouses();
    this.buildHouseGhosts();
    this.buildDock();
    this.buildWell();
    this.buildWindmill();
    this.buildPathLanterns();
    this.buildFencesAndGarden();
    this.buildProps();
    this.buildNightLights();
    // Hundreds of tiny window frames, nails and fence slats share a handful of
    // materials. Merging each static group into one draw call per material is
    // the single biggest CPU win in the village and costs no visual fidelity.
    // Houses are batched on their own so they can still be removed as a unit.
    const houseGroups = new Set(this.houses.map((house) => house.group));
    for (const child of this.group.children) {
      if (child.isGroup && !houseGroups.has(child)) batchStaticGroup(child);
    }
  }

  buildMaterials() {
    this.plasterMat = new THREE.MeshStandardMaterial({
      map: plasterTexture(PLASTER),
      bumpMap: plasterTexture(PLASTER),
      bumpScale: 0.012,
      color: '#ffffff',
      roughness: 0.95,
    });
    this.plasterWarmMat = new THREE.MeshStandardMaterial({
      map: plasterTexture('#e8d6b4'),
      bumpMap: plasterTexture('#e8d6b4'),
      bumpScale: 0.012,
      color: '#ffffff',
      roughness: 0.95,
    });
    this.woodMat = new THREE.MeshStandardMaterial({
      map: painterlyWoodTexture('#7d5638', '#523522'),
      bumpMap: painterlyWoodTexture('#7d5638', '#523522'),
      bumpScale: 0.018,
      color: '#f0e0c8',
      roughness: 0.9,
    });
    this.darkWoodMat = new THREE.MeshStandardMaterial({
      map: painterlyWoodTexture('#4b3320', '#2b1a0e'),
      bumpMap: painterlyWoodTexture('#4b3320', '#2b1a0e'),
      bumpScale: 0.018,
      color: '#e2d3bd',
      roughness: 0.92,
    });
    this.stoneMat = new THREE.MeshStandardMaterial({
      map: stoneTexture(STONE),
      bumpMap: stoneTexture(STONE),
      bumpScale: 0.028,
      color: '#ffffff',
      roughness: 1,
      flatShading: true,
    });
    this.stoneDarkMat = new THREE.MeshStandardMaterial({
      map: stoneTexture('#6e675a'),
      bumpMap: stoneTexture('#6e675a'),
      bumpScale: 0.028,
      color: '#d8d2c4',
      roughness: 1,
      flatShading: true,
    });
    this.ironMat = new THREE.MeshStandardMaterial({
      map: painterlyIronTexture(),
      bumpMap: painterlyIronTexture(),
      bumpScale: 0.012,
      color: '#cfc6b8',
      roughness: 0.62,
      metalness: 0.42,
    });
    this.brassMat = new THREE.MeshStandardMaterial({ color: '#b48c45', roughness: 0.4, metalness: 0.55 });
    this.thatchMat = new THREE.MeshStandardMaterial({
      map: thatchTexture(),
      bumpMap: thatchTexture(),
      bumpScale: 0.035,
      color: '#ffffff',
      roughness: 1,
    });
    this.greenMat = new THREE.MeshStandardMaterial({ color: '#617f45', roughness: 1 });
    this.waterDarkMat = new THREE.MeshStandardMaterial({
      color: '#244b51',
      roughness: 0.25,
      metalness: 0.1,
      transparent: true,
      opacity: 0.9,
    });

    this.windowMat = new THREE.MeshStandardMaterial({
      color: '#f5cd8d',
      emissive: new THREE.Color('#ffb45a'),
      emissiveIntensity: 0.15,
      roughness: 0.35,
      metalness: 0.05,
    });
    const glassTex = windowGlassTexture('day');
    this.windowGlassMat = new THREE.MeshStandardMaterial({
      map: glassTex,
      emissiveMap: glassTex,
      emissive: new THREE.Color('#fff3dc'),
      emissiveIntensity: 0.5,
      color: '#ffffff',
      roughness: 0.3,
      metalness: 0.05,
      side: THREE.DoubleSide,
    });
    this.windowRevealMat = new THREE.MeshStandardMaterial({
      color: '#3a3024',
      roughness: 1,
      metalness: 0,
    });
    this.lampMat = new THREE.MeshStandardMaterial({
      color: '#ffe2a0',
      emissive: new THREE.Color('#ffb44e'),
      emissiveIntensity: 0.1,
      roughness: 0.35,
    });
    const lampTex = lampGlassTexture();
    this.lampGlassMat = new THREE.MeshStandardMaterial({
      map: lampTex,
      emissiveMap: lampTex,
      emissive: new THREE.Color('#ffb45a'),
      emissiveIntensity: 0.2,
      color: '#f6ead2',
      roughness: 0.18,
      metalness: 0.12,
      transparent: true,
      opacity: 0.82,
      side: THREE.DoubleSide,
      depthWrite: false,
    });

    const glow = glowTexture();
    this.windowGlowMat = new THREE.SpriteMaterial({
      map: glow,
      color: '#ffc271',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.lanternGlowMat = new THREE.SpriteMaterial({
      map: glow,
      color: '#ffb25a',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    this.roofCottage = new THREE.MeshStandardMaterial({
      map: shingleTexture(),
      bumpMap: shingleTexture(),
      bumpScale: 0.022,
      color: '#ffffff',
      roughness: 0.92,
    });
    this.roofTower = new THREE.MeshStandardMaterial({
      map: shingleTexture('#416f6a', '#2b4a47'),
      bumpMap: shingleTexture('#416f6a', '#2b4a47'),
      bumpScale: 0.022,
      color: '#ffffff',
      roughness: 0.85,
    });
    this.roofRound = this.thatchMat;
    this.roofSnowUniforms.push(addSnowShader(this.roofCottage), addSnowShader(this.roofTower), addSnowShader(this.roofRound));

    const snowTex = snowBrushTexture();
    // The brush grain is deliberately fine, so the map tiles a little across
    // each drift and the bump is strong enough to read under low raking sun.
    snowTex.repeat.set(1.8, 1.8);
    this.snowMat = new THREE.MeshStandardMaterial({
      map: snowTex,
      bumpMap: snowTex,
      bumpScale: 0.18,
      color: '#f7fbfe',
      roughness: 0.94,
      metalness: 0,
      emissive: new THREE.Color('#93aec2'),
      emissiveIntensity: 0.04,
    });
    this.snowLumpGeos = [makeSnowLumpGeometry(3), makeSnowLumpGeometry(11)];
  }

  addRoofSnow(group, spec, lumps) {
    const snowGroup = new THREE.Group();
    const parts = [];
    const snowGeoCount = this.snowLumpGeos.length;

    // A drift is seated with its flattened base pressed a few millimetres into
    // the roof. The lift is re-applied every frame as the drift grows, so even
    // the first flake touches the shingles instead of hanging in the air.
    const addPart = (x, z, sx, sy, sz, { spin = 0, tilt = 0, droop = null } = {}) => {
      const surface = roofSurfacePoint(spec, x, z);
      const normal = new THREE.Vector3(surface.nx, surface.ny, surface.nz);
      const mesh = new THREE.Mesh(this.snowLumpGeos[parts.length % snowGeoCount], this.snowMat);
      const quaternion = new THREE.Quaternion().setFromUnitVectors(SNOW_UP, normal);
      if (spin) quaternion.multiply(new THREE.Quaternion().setFromAxisAngle(SNOW_UP, spin));
      mesh.quaternion.copy(quaternion);
      if (tilt) {
        // World-space tilt lets an eave lip curl down the fascia instead of
        // following the roof normal out into empty air.
        mesh.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(SNOW_AXIS_Z, tilt));
      }
      const baseScale = new THREE.Vector3(sx, sy, sz);
      mesh.scale.copy(baseScale);
      const anchor = new THREE.Vector3(surface.x, surface.y, surface.z);
      const lift = sy * 0.17;
      const droopVec = droop ? new THREE.Vector3(droop[0], droop[1], droop[2]) : null;
      mesh.position.copy(anchor).addScaledVector(normal, lift);
      if (droopVec) mesh.position.add(droopVec);
      mesh.castShadow = false;
      mesh.receiveShadow = true;
      snowGroup.add(mesh);
      parts.push({
        mesh,
        baseScale,
        anchor,
        normal,
        lift,
        droop: droopVec,
        phase: parts.length * 1.7,
      });
    };

    const addDrip = (edgeX, edgeZ, sx, sy, sz, tilt, dirX, dirZ) => {
      const surface = roofSurfacePoint(spec, edgeX, edgeZ);
      const normal = new THREE.Vector3(surface.nx, surface.ny, surface.nz);
      const mesh = new THREE.Mesh(this.snowLumpGeos[parts.length % snowGeoCount], this.snowMat);
      const quaternion = new THREE.Quaternion().setFromUnitVectors(SNOW_UP, normal);
      quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(SNOW_AXIS_Z, tilt));
      mesh.quaternion.copy(quaternion);
      const baseScale = new THREE.Vector3(sx, sy, sz);
      mesh.scale.copy(baseScale);
      const anchor = new THREE.Vector3(surface.x, surface.y, surface.z);
      const lift = sy * 0.1;
      // The lip's inner half is buried in the roof; the outer half curls down
      // over the fascia, which is what makes the edge read as thick snow.
      const droopVec = new THREE.Vector3(dirX * sx * 0.24, -sy * 0.46, dirZ * sz * 0.3);
      mesh.position.copy(anchor).addScaledVector(normal, lift).add(droopVec);
      mesh.castShadow = false;
      mesh.receiveShadow = true;
      snowGroup.add(mesh);
      parts.push({
        mesh,
        baseScale,
        anchor,
        normal,
        lift,
        droop: droopVec,
        phase: parts.length * 1.7,
      });
    };

    lumps.forEach((lump, index) => {
      const spin = index * 0.73 + 0.2;
      const gable = spec.kind === 'gable';

      // A rounded drift cannot lie flat across a ridge, so split ridge and
      // apex drifts into conforming pieces that overlap at the crest.
      if (gable && Math.abs(lump.x) < lump.sx * 0.74) {
        const offset = Math.max(0.07, lump.sx * 0.4);
        addPart(lump.x - offset, lump.z - 0.018, lump.sx * 0.64, lump.sy, lump.sz, { spin });
        addPart(lump.x + offset, lump.z + 0.022, lump.sx * 0.66, lump.sy * 0.98, lump.sz, { spin: spin + 1.2 });
        return;
      }
      if (!gable) {
        const radial = Math.hypot(lump.x, lump.z);
        if (radial < Math.max(lump.sx, lump.sz) * 0.8) {
          for (let k = 0; k < 4; k++) {
            const angle = spin + (k / 4) * TAU;
            const radius = Math.max(0.05, Math.min(lump.sx, lump.sz) * 0.46);
            addPart(
              Math.cos(angle) * radius,
              Math.sin(angle) * radius,
              lump.sx * 0.66,
              lump.sy,
              lump.sz * 0.66,
              { spin: angle + 0.6 }
            );
          }
          return;
        }
      }

      addPart(lump.x, lump.z, lump.sx, lump.sy, lump.sz, { spin });

      if (gable) {
        const half = spec.halfWidth;
        const side = lump.x < 0 ? -1 : 1;
        const edgeDist = half - Math.abs(lump.x);
        if (Math.abs(lump.x) > half * 0.45 && edgeDist < lump.sx * 1.45) {
          // One shoulder drift carries the snow down the last stretch of roof.
          const spillX = side * Math.min(half * 0.93, Math.abs(lump.x) + lump.sx * 0.58);
          if (Math.abs(spillX) > Math.abs(lump.x) + 0.03) {
            addPart(spillX, lump.z + lump.sz * 0.16, lump.sx * 0.55, lump.sy * 0.9, lump.sz * 0.62, {
              spin: spin + 0.8,
            });
          }
          const lipSx = lump.sx * 0.5;
          const lipSy = lump.sy * 0.92;
          const lipSz = lump.sz * 0.62;
          addDrip(
            side * half * 0.995,
            lump.z + lump.sz * 0.04,
            lipSx,
            lipSy,
            lipSz,
            -side * 0.55,
            side,
            0
          );
        }
      } else {
        const radius = spec.radius;
        const angle = Math.atan2(lump.z, lump.x);
        const radial = Math.hypot(lump.x, lump.z);
        const edgeDist = radius - radial;
        if (radial > radius * 0.42 && edgeDist < Math.max(lump.sx, lump.sz) * 1.5) {
          const spillR = Math.min(radius * 0.93, radial + Math.max(lump.sx, lump.sz) * 0.55);
          if (spillR > radial + 0.03) {
            addPart(
              Math.cos(angle) * spillR,
              Math.sin(angle) * spillR,
              lump.sx * 0.55,
              lump.sy * 0.9,
              lump.sz * 0.55,
              { spin: spin + 0.9 }
            );
          }
          addDrip(
            Math.cos(angle) * radius * 0.995,
            Math.sin(angle) * radius * 0.995,
            lump.sx * 0.5,
            lump.sy * 0.9,
            lump.sz * 0.5,
            0,
            Math.cos(angle),
            Math.sin(angle)
          );
        }
      }
    });

    snowGroup.userData.parts = parts;
    // Snow drifts grow every frame, so their meshes must stay separate.
    snowGroup.userData.noBatch = true;
    snowGroup.visible = false;
    group.add(snowGroup);
    this.snowCaps.push(snowGroup);
    return snowGroup;
  }

  addBox(parent, w, h, d, material, x, y, z, rotY = 0, rotZ = 0) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
    mesh.position.set(x, y, z);
    mesh.rotation.y = rotY;
    mesh.rotation.z = rotZ;
    shadowify(mesh);
    parent.add(mesh);
    return mesh;
  }

  addWindow(parent, x, y, z, rotY, w = 0.24, h = 0.26, scale = 1) {
    const group = new THREE.Group();
    group.position.set(x, y, z);
    group.rotation.y = rotY;

    // Recess: a dark shadowed box sunk into the wall, then a stone surround
    // built around the opening. The glass sits behind the frame, so the wall
    // no longer looks like a sticker.
    const recess = new THREE.Mesh(
      new THREE.BoxGeometry(w + 0.08, h + 0.08, 0.055),
      this.windowRevealMat
    );
    recess.position.z = -0.055;
    group.add(recess);

    const surround = new THREE.Mesh(
      windowSurroundGeometry(w + 0.15, h + 0.15, w + 0.015, h + 0.015),
      this.stoneMat
    );
    surround.position.z = -0.028;
    shadowify(surround, false, true);
    group.add(surround);

    // Inner timber liner catches light at the reveal edge.
    const liner = new THREE.Mesh(
      windowSurroundGeometry(w + 0.045, h + 0.045, w - 0.008, h - 0.008),
      this.darkWoodMat
    );
    liner.position.z = 0.012;
    group.add(liner);

    const pane = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      this.windowGlassMat
    );
    pane.position.z = 0.006;
    group.add(pane);

    // Mullions sit over the glass, thick enough to read at a distance.
    const barV = new THREE.Mesh(new THREE.BoxGeometry(0.02, h, 0.022), this.darkWoodMat);
    barV.position.z = 0.035;
    group.add(barV);
    const barH = new THREE.Mesh(new THREE.BoxGeometry(w, 0.02, 0.022), this.darkWoodMat);
    barH.position.z = 0.035;
    group.add(barH);

    // Weathered sill and a small lintel.
    const sill = new THREE.Mesh(new THREE.BoxGeometry(w + 0.24, 0.035, 0.11), this.stoneDarkMat);
    sill.position.set(0, -(h + 0.15) / 2 - 0.03, 0.045);
    sill.rotation.x = 0.16;
    shadowify(sill, true, true);
    group.add(sill);
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(w + 0.2, 0.038, 0.085), this.stoneDarkMat);
    lintel.position.set(0, (h + 0.15) / 2 + 0.024, 0.03);
    group.add(lintel);

    // A little planted box under the low, broad cottage windows.
    if (w >= 0.22 && y < 0.95) {
      const box = new THREE.Mesh(new THREE.BoxGeometry(w + 0.07, 0.06, 0.075), this.woodMat);
      box.position.set(0, -(h + 0.15) / 2 - 0.08, 0.075);
      shadowify(box, true, true);
      group.add(box);
      const leafMat = new THREE.MeshStandardMaterial({ color: '#557a43', roughness: 1, flatShading: true });
      const bloomMat = new THREE.MeshStandardMaterial({ color: '#d8876f', roughness: 0.9, flatShading: true });
      for (let i = 0; i < 9; i++) {
        const t = (i + 0.5) / 9;
        const leaf = new THREE.Mesh(new THREE.IcosahedronGeometry(0.007 + (i % 3) * 0.0018, 0), leafMat);
        leaf.scale.set(1.3, 0.65, 0.8);
        leaf.position.set((t - 0.5) * (w + 0.02), -(h + 0.15) / 2 - 0.047 + (i % 2) * 0.005, 0.078);
        leaf.rotation.z = (i % 2 ? 1 : -1) * 0.5;
        group.add(leaf);
        if (i % 3 === 0) {
          const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.0016, 0.002, 0.03, 3), leafMat);
          stem.position.set((t - 0.5) * (w + 0.02) + 0.006, -(h + 0.15) / 2 - 0.034, 0.086);
          group.add(stem);
          const bloom = new THREE.Mesh(new THREE.IcosahedronGeometry(0.0045, 0), bloomMat);
          bloom.position.set((t - 0.5) * (w + 0.02) + 0.006, -(h + 0.15) / 2 - 0.018, 0.09);
          group.add(bloom);
        }
      }
    }

    const halo = new THREE.Sprite(this.windowGlowMat);
    halo.position.set(0, 0, 0.14);
    halo.scale.setScalar(w * 3.2 * scale);
    group.add(halo);
    parent.add(group);
    return group;
  }

  addRoundWindow(parent, angle, radius, y, size = 0.15) {
    const group = new THREE.Group();
    group.position.set(Math.sin(angle) * radius, y, Math.cos(angle) * radius);
    group.rotation.y = angle;

    // A tube-lined reveal gives the round window real thickness.
    const reveal = new THREE.Mesh(
      new THREE.CylinderGeometry(size + 0.012, size + 0.012, 0.075, 22, 1, true),
      this.windowRevealMat
    );
    reveal.rotation.x = Math.PI / 2;
    reveal.position.z = -0.02;
    group.add(reveal);

    const pane = new THREE.Mesh(new THREE.CircleGeometry(size, 24), this.windowGlassMat);
    pane.position.z = 0.004;
    group.add(pane);

    // Stone ring, with a darker inner bead.
    const frame = new THREE.Mesh(new THREE.TorusGeometry(size + 0.032, 0.038, 7, 26), this.stoneMat);
    frame.position.z = 0.012;
    shadowify(frame, true, true);
    group.add(frame);
    const bead = new THREE.Mesh(new THREE.TorusGeometry(size + 0.004, 0.012, 5, 24), this.darkWoodMat);
    bead.position.z = 0.04;
    group.add(bead);

    const crossH = new THREE.Mesh(new THREE.BoxGeometry(size * 2, 0.016, 0.022), this.darkWoodMat);
    crossH.position.z = 0.032;
    group.add(crossH);
    const crossV = new THREE.Mesh(new THREE.BoxGeometry(0.016, size * 2, 0.022), this.darkWoodMat);
    crossV.position.z = 0.032;
    group.add(crossV);

    // A crescent stone sill catches the light under the round light.
    const sill = new THREE.Mesh(
      new THREE.CylinderGeometry(size * 0.92, size * 1.02, 0.038, 16, 1, false, Math.PI * 0.08, Math.PI * 0.84),
      this.stoneDarkMat
    );
    sill.position.set(0, -size - 0.035, 0.05);
    sill.rotation.x = 0.12;
    shadowify(sill, true, true);
    group.add(sill);

    const halo = new THREE.Sprite(this.windowGlowMat);
    halo.position.z = 0.15;
    halo.scale.setScalar(size * 6);
    group.add(halo);
    parent.add(group);
    return group;
  }

  addArchedDoor(parent, x, y, z, rotY, width = 0.38, height = 0.62) {
    const makeShape = (w, h) => {
      const r = w / 2;
      const s = new THREE.Shape();
      s.moveTo(-r, 0);
      s.lineTo(r, 0);
      s.lineTo(r, h - r);
      s.absarc(0, h - r, r, 0, Math.PI, false);
      s.lineTo(-r, 0);
      return s;
    };
    const group = new THREE.Group();
    group.position.set(x, y, z);
    group.rotation.y = rotY;
    const frameGeo = new THREE.ExtrudeGeometry(makeShape(width + 0.09, height + 0.07), {
      depth: 0.055,
      bevelEnabled: false,
      curveSegments: 8,
    });
    const frame = new THREE.Mesh(frameGeo, this.darkWoodMat);
    frame.position.set(0, -0.02, -0.02);
    shadowify(frame, false, true);
    group.add(frame);
    const doorGeo = new THREE.ExtrudeGeometry(makeShape(width, height), {
      depth: 0.06,
      bevelEnabled: false,
      curveSegments: 8,
    });
    const door = new THREE.Mesh(doorGeo, this.woodMat);
    door.position.z = 0.035;
    group.add(door);
    const plankA = new THREE.Mesh(new THREE.BoxGeometry(width * 0.7, 0.012, 0.012), this.darkWoodMat);
    plankA.position.set(0, height * 0.46, 0.102);
    group.add(plankA);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.021, 8, 6), this.brassMat);
    knob.position.set(width * 0.28, height * 0.42, 0.11);
    group.add(knob);
    // A warm line of light under the door.
    const lightStrip = new THREE.Mesh(
      new THREE.PlaneGeometry(width * 0.8, 0.02),
      new THREE.MeshBasicMaterial({ color: '#ffca7b', transparent: true, opacity: 0.6 })
    );
    lightStrip.position.set(0, 0.012, 0.11);
    group.add(lightStrip);
    parent.add(group);

    const step = new THREE.Mesh(new THREE.CylinderGeometry(width * 0.75, width * 0.85, 0.07, 8), this.stoneMat);
    step.scale.z = 0.7;
    step.position.set(0, -0.04, 0.13);
    step.rotation.y = rotY;
    step.position.applyAxisAngle(new THREE.Vector3(0, 1, 0), 0);
    const worldOffset = new THREE.Vector3(0, 0, 0.14).applyAxisAngle(new THREE.Vector3(0, 1, 0), rotY);
    step.position.set(x + worldOffset.x, y - 0.03, z + worldOffset.z);
    shadowify(step, false, true);
    parent.add(step);
    return group;
  }

  makeLanternFrame(scale = 1, style = 'square') {
    const lantern = new THREE.Group();
    const sides = style === 'hex' ? 6 : 4;
    const r = 0.062;
    const h = 0.135;

    const glass = new THREE.Mesh(
      new THREE.CylinderGeometry(r * 0.96, r * 1.02, h, sides, 1, true),
      this.lampGlassMat
    );
    lantern.add(glass);

    // The little flame inside, so the glass has something to light.
    const core = new THREE.Mesh(new THREE.SphereGeometry(0.022, 6, 5), this.lampMat);
    core.scale.set(0.8, 1.5, 0.8);
    core.position.y = -0.012;
    lantern.add(core);

    const startAngle = style === 'hex' ? 0 : Math.PI / 4;
    for (let i = 0; i < sides; i++) {
      const a = startAngle + (i / sides) * TAU_CONST;
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.0055, 0.0065, h + 0.012, 4), this.ironMat);
      post.position.set(Math.sin(a) * r, 0, Math.cos(a) * r);
      lantern.add(post);
    }

    const rimTop = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.009, r + 0.009, 0.014, sides), this.ironMat);
    rimTop.position.y = h / 2;
    lantern.add(rimTop);
    const rimBottom = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.012, r + 0.012, 0.018, sides), this.ironMat);
    rimBottom.position.y = -h / 2;
    lantern.add(rimBottom);

    // Diagonal glazing bars on the square lanterns.
    if (style !== 'hex') {
      for (let i = 0; i < sides; i++) {
        const a = startAngle + (i / sides) * TAU_CONST;
        const b = startAngle + ((i + 1) / sides) * TAU_CONST;
        const px = Math.sin(a) * r;
        const pz = Math.cos(a) * r;
        const qx = Math.sin(b) * r;
        const qz = Math.cos(b) * r;
        connectRod(
          lantern,
          new THREE.Vector3(px, -h / 2 + 0.012, pz),
          new THREE.Vector3(qx, h / 2 - 0.012, qz),
          0.0026,
          this.ironMat,
          3
        );
        connectRod(
          lantern,
          new THREE.Vector3(px, h / 2 - 0.012, pz),
          new THREE.Vector3(qx, -h / 2 + 0.012, qz),
          0.0026,
          this.ironMat,
          3
        );
      }
    }

    const cap = new THREE.Mesh(new THREE.ConeGeometry(r * 1.45, 0.085, sides), this.ironMat);
    cap.position.y = h / 2 + 0.043;
    cap.rotation.y = style === 'hex' ? 0 : Math.PI / 4;
    lantern.add(cap);

    const finialStem = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.007, 0.035, 4), this.ironMat);
    finialStem.position.y = h / 2 + 0.1;
    lantern.add(finialStem);
    const finial = new THREE.Mesh(new THREE.SphereGeometry(0.013, 6, 4), this.brassMat);
    finial.position.y = h / 2 + 0.12;
    lantern.add(finial);
    const drop = new THREE.Mesh(new THREE.ConeGeometry(0.02, 0.05, 5), this.ironMat);
    drop.position.y = -h / 2 - 0.035;
    drop.rotation.x = Math.PI;
    lantern.add(drop);

    const glow = new THREE.Sprite(this.lanternGlowMat);
    glow.position.y = -0.005;
    glow.scale.setScalar(0.62);
    lantern.add(glow);

    lantern.scale.setScalar(scale);
    return lantern;
  }

  addWallLantern(parent, x, y, z, rotY = 0) {
    const group = new THREE.Group();
    group.position.set(x, y, z);
    group.rotation.y = rotY;

    // Back plate and a hand-forged scroll bracket.
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.042, 0.018, 8), this.ironMat);
    plate.rotation.x = Math.PI / 2;
    plate.position.z = 0.005;
    group.add(plate);
    const boss = new THREE.Mesh(new THREE.SphereGeometry(0.018, 7, 5), this.brassMat);
    boss.position.z = 0.016;
    group.add(boss);

    const armCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(0, 0.055, 0.01),
      new THREE.Vector3(0, 0.235, 0.05),
      new THREE.Vector3(0, 0.19, 0.255)
    );
    const arm = new THREE.Mesh(new THREE.TubeGeometry(armCurve, 14, 0.0085, 5, false), this.ironMat);
    group.add(arm);
    connectRod(
      group,
      new THREE.Vector3(0, 0.005, 0.012),
      new THREE.Vector3(0, 0.125, 0.13),
      0.0055,
      this.ironMat,
      4
    );
    const scroll = new THREE.Mesh(new THREE.TorusGeometry(0.026, 0.0045, 4, 12, Math.PI * 1.45), this.ironMat);
    scroll.position.set(0, 0.17, 0.175);
    scroll.rotation.set(Math.PI / 2, 0.3, 0.6);
    group.add(scroll);

    // Two short chain links hold the lantern below the arm.
    for (const [ly, lz] of [[0.182, 0.255], [0.163, 0.255]]) {
      const link = new THREE.Mesh(new THREE.TorusGeometry(0.011, 0.003, 4, 8), this.ironMat);
      link.position.set(0, ly, lz);
      link.rotation.x = Math.PI / 2;
      group.add(link);
    }

    const lantern = this.makeLanternFrame(0.82, 'square');
    lantern.position.set(0, 0.088, 0.255);
    group.add(lantern);
    parent.add(group);
    return group;
  }

  makeLampPost(height = 1.0, style = 'square') {
    const group = new THREE.Group();

    // Stone footing, then a warm wooden post with iron collars.
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.1, 0.07, 8), this.stoneDarkMat);
    base.position.y = 0.035;
    shadowify(base, true, true);
    group.add(base);
    const base2 = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.075, 0.06, 8), this.stoneMat);
    base2.position.y = 0.095;
    shadowify(base2, true, true);
    group.add(base2);

    const postHeight = Math.max(0.4, height - 0.28);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.04, postHeight, 7), this.woodMat);
    post.position.y = 0.11 + postHeight / 2;
    shadowify(post);
    group.add(post);
    for (const cy of [0.14, 0.11 + postHeight * 0.55, 0.08 + postHeight]) {
      const collar = new THREE.Mesh(new THREE.TorusGeometry(0.031, 0.0075, 4, 12), this.ironMat);
      collar.rotation.x = Math.PI / 2;
      collar.position.y = cy;
      group.add(collar);
    }

    // A gentle shepherd's-crook arm reaching out over the path.
    const top = 0.11 + postHeight;
    const armCurve = new THREE.CubicBezierCurve3(
      new THREE.Vector3(0, top - 0.04, 0),
      new THREE.Vector3(0.02, top + 0.09, 0),
      new THREE.Vector3(0.2, top + 0.1, 0),
      new THREE.Vector3(0.235, top - 0.005, 0)
    );
    const arm = new THREE.Mesh(new THREE.TubeGeometry(armCurve, 16, 0.0085, 5, false), this.ironMat);
    group.add(arm);
    connectRod(
      group,
      new THREE.Vector3(0, top - 0.1, 0),
      new THREE.Vector3(0.13, top + 0.055, 0),
      0.005,
      this.ironMat,
      4
    );
    const scroll = new THREE.Mesh(new THREE.TorusGeometry(0.034, 0.005, 4, 14, Math.PI * 1.6), this.ironMat);
    scroll.position.set(0.09, top + 0.005, 0);
    scroll.rotation.set(0, Math.PI / 2, -0.4);
    group.add(scroll);

    const lantern = this.makeLanternFrame(0.95, style);
    lantern.position.set(0.235, top - 0.105, 0);
    group.add(lantern);
    const link = new THREE.Mesh(new THREE.TorusGeometry(0.011, 0.0032, 4, 8), this.ironMat);
    link.position.set(0.235, top - 0.012, 0);
    group.add(link);

    const capFinial = new THREE.Mesh(new THREE.SphereGeometry(0.018, 6, 5), this.brassMat);
    capFinial.position.y = top + 0.065;
    group.add(capFinial);
    return group;
  }

  addChimney(parent, x, y, z, height = 0.5) {
    const chimney = this.addBox(parent, 0.16, height, 0.16, this.stoneMat, x, y, z);
    const rim = this.addBox(parent, 0.2, 0.05, 0.2, this.stoneDarkMat, x, y + height / 2 + 0.02, z);
    return { chimney, rim, top: new THREE.Vector3(x, y + height / 2 + 0.05, z) };
  }

  addSmoke(houseGroup, localPos) {
    const origin = new THREE.Group();
    origin.position.copy(localPos);
    houseGroup.add(origin);
    const tex = softDotTexture();
    for (let i = 0; i < 5; i++) {
      const mat = new THREE.SpriteMaterial({
        map: tex,
        color: '#dedad0',
        transparent: true,
        opacity: 0,
        depthWrite: false,
      });
      const sprite = new THREE.Sprite(mat);
      const phase = i / 5;
      sprite.userData = { t: phase, speed: 0.13 + this.random() * 0.04, phase: this.random() * TAU };
      sprite.scale.setScalar(0.14);
      origin.add(sprite);
      this.smokePuffs.push(sprite);
    }
  }

  buildCottage(data) {
    const group = new THREE.Group();
    const W = 1.55;
    const D = 1.25;
    const H = 1.02;
    group.position.set(data.x, terrainHeight(data.x, data.z) - 0.02, data.z);
    group.rotation.y = data.rotation;

    this.addBox(group, W + 0.34, 0.18, D + 0.3, this.stoneMat, 0, 0.09, 0);
    this.addBox(group, W, H, D, this.plasterMat, 0, 0.18 + H / 2, 0);

    // Timber framing.
    const timber = this.darkWoodMat;
    for (const side of [-1, 1]) {
      this.addBox(group, 0.07, H, 0.06, timber, side * (W / 2 - 0.02), 0.18 + H / 2, D / 2 + 0.01);
      this.addBox(group, 0.07, H, 0.06, timber, side * (W / 2 - 0.02), 0.18 + H / 2, -D / 2 - 0.01);
      this.addBox(group, 0.06, H, 0.07, timber, W / 2 + 0.01, 0.18 + H / 2, side * (D / 2 - 0.02));
    }
    this.addBox(group, W + 0.02, 0.055, 0.06, timber, 0, 0.22, D / 2 + 0.012);
    this.addBox(group, W + 0.02, 0.055, 0.06, timber, 0, 0.18 + H - 0.03, D / 2 + 0.012);
    this.addBox(group, W + 0.02, 0.045, D + 0.02, timber, 0, 0.18 + H - 0.02, 0);
    // Cross brace over the door.
    this.addBox(group, 0.05, 0.62, 0.05, timber, 0.46, 0.58, D / 2 + 0.03, 0, 0.35);
    this.addBox(group, 0.05, 0.62, 0.05, timber, -0.06, 0.58, D / 2 + 0.03, 0, -0.35);

    // Gabled roof.
    const rw = W + 0.36;
    const rd = D + 0.38;
    const rh = 0.63;
    const shape = new THREE.Shape();
    shape.moveTo(-rw / 2, 0);
    shape.lineTo(rw / 2, 0);
    shape.lineTo(0, rh);
    shape.lineTo(-rw / 2, 0);
    const roofGeo = new THREE.ExtrudeGeometry(shape, { depth: rd, bevelEnabled: false });
    roofGeo.translate(0, 0, -rd / 2);
    const roof = new THREE.Mesh(roofGeo, this.roofCottage);
    roof.position.y = 0.18 + H;
    shadowify(roof);
    group.add(roof);
    this.addBox(group, 0.08, 0.045, rd + 0.02, this.darkWoodMat, 0, 0.18 + H + rh, 0);
    const ridge = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, rd + 0.06, 6), this.stoneDarkMat);
    ridge.rotation.x = Math.PI / 2;
    ridge.position.set(0, 0.18 + H + rh + 0.02, 0);
    group.add(ridge);
    this.addRoofSnow(group, {
      kind: 'gable',
      baseY: 0.18 + H,
      height: rh,
      halfWidth: rw / 2,
      depth: rd,
    }, [
      { x: 0, z: -0.55, sx: 0.33, sy: 0.085, sz: 0.22 },
      { x: 0, z: 0.02, sx: 0.4, sy: 0.095, sz: 0.27 },
      { x: 0, z: 0.58, sx: 0.3, sy: 0.075, sz: 0.2 },
      { x: -0.31, z: 0.18, sx: 0.24, sy: 0.06, sz: 0.2 },
      { x: 0.31, z: -0.34, sx: 0.24, sy: 0.06, sz: 0.2 },
      { x: -0.68, z: 0.5, sx: 0.23, sy: 0.072, sz: 0.18 },
      { x: 0.68, z: -0.2, sx: 0.23, sy: 0.072, sz: 0.18 },
      { x: -0.66, z: -0.52, sx: 0.2, sy: 0.062, sz: 0.16 },
      { x: 0.67, z: 0.58, sx: 0.2, sy: 0.062, sz: 0.16 },
    ]);

    // A little round attic window in the gable.
    const attic = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.025, 5, 18), this.darkWoodMat);
    attic.position.set(0, 0.18 + H + 0.28, rd / 2 + 0.01);
    group.add(attic);
    const atticPane = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.02, 18), this.windowMat);
    atticPane.rotation.x = Math.PI / 2;
    atticPane.position.set(0, 0.18 + H + 0.28, rd / 2);
    group.add(atticPane);
    const atticHalo = new THREE.Sprite(this.windowGlowMat);
    atticHalo.scale.setScalar(0.5);
    atticHalo.position.set(0, 0.18 + H + 0.28, rd / 2 + 0.12);
    group.add(atticHalo);

    // Door and windows.
    this.addArchedDoor(group, 0.22, 0.18, D / 2 + 0.03, 0, 0.37, 0.61);
    this.addWindow(group, -0.48, 0.68, D / 2 + 0.03, 0, 0.26, 0.28);
    this.addWindow(group, W / 2 + 0.02, 0.68, -0.12, Math.PI / 2, 0.24, 0.26);

    // Porch awning.
    const awning = this.addBox(group, 0.72, 0.05, 0.42, this.darkWoodMat, 0.22, 0.88, D / 2 + 0.22);
    awning.rotation.x = -0.36;
    const bracketL = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.36, 4), this.darkWoodMat);
    bracketL.position.set(-0.1, 0.7, D / 2 + 0.18);
    bracketL.rotation.x = 0.5;
    group.add(bracketL);
    const bracketR = bracketL.clone();
    bracketR.position.x = 0.54;
    group.add(bracketR);

    this.addWallLantern(group, -0.16, 0.67, D / 2 + 0.04, 0);
    const chimney = this.addChimney(group, 0.38, 0.18 + H + 0.42, -0.25, 0.5);
    this.addSmoke(group, chimney.top);

    // A barrel and firewood.
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.15, 0.24, 9), this.woodMat);
    barrel.position.set(W / 2 + 0.26, 0.14, 0.4);
    barrel.castShadow = true;
    group.add(barrel);
    for (let i = 0; i < 3; i++) {
      const log = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.35, 5), this.woodMat);
      log.rotation.z = Math.PI / 2;
      log.position.set(-W / 2 - 0.18, 0.04 + i * 0.065, 0.3 + (i % 2) * 0.06);
      log.castShadow = true;
      group.add(log);
    }
    group.traverse((o) => {
      if (o.isMesh) shadowify(o, true, true);
    });
    return { group, smokeOrigins: 1 };
  }

  buildRoundHouse(data) {
    const group = new THREE.Group();
    group.position.set(data.x, terrainHeight(data.x, data.z) - 0.02, data.z);
    group.rotation.y = data.rotation;

    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.84, 0.9, 0.46, 12), this.stoneMat);
    base.position.y = 0.23;
    shadowify(base);
    group.add(base);
    const baseTrim = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.035, 6, 18), this.stoneDarkMat);
    baseTrim.rotation.x = Math.PI / 2;
    baseTrim.position.y = 0.45;
    group.add(baseTrim);

    const wall = new THREE.Mesh(new THREE.CylinderGeometry(0.73, 0.77, 0.72, 12), this.plasterWarmMat);
    wall.position.y = 0.83;
    shadowify(wall);
    group.add(wall);
    const beam = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.025, 5, 20), this.darkWoodMat);
    beam.rotation.x = Math.PI / 2;
    beam.position.y = 1.1;
    group.add(beam);

    // Thatch roof.
    const roof = new THREE.Mesh(new THREE.ConeGeometry(1.08, 0.98, 12, 1), this.roofRound);
    roof.position.y = 1.19 + 0.49;
    shadowify(roof);
    group.add(roof);
    const roofTrim = new THREE.Mesh(new THREE.TorusGeometry(1.02, 0.045, 6, 22), this.darkWoodMat);
    roofTrim.rotation.x = Math.PI / 2;
    roofTrim.position.y = 1.2;
    group.add(roofTrim);
    const finial = new THREE.Mesh(new THREE.SphereGeometry(0.075, 8, 6), this.brassMat);
    finial.position.y = 1.7;
    group.add(finial);
    this.addRoofSnow(group, {
      kind: 'cone',
      baseY: 1.19,
      height: 0.98,
      radius: 1.08,
    }, [
      { x: 0, z: 0, sx: 0.28, sy: 0.18, sz: 0.28 },
      { x: 0.52, z: 0.18, sx: 0.22, sy: 0.14, sz: 0.2 },
      { x: -0.45, z: -0.1, sx: 0.24, sy: 0.15, sz: 0.22 },
      { x: 0.08, z: -0.55, sx: 0.2, sy: 0.13, sz: 0.18 },
      { x: -0.68, z: 0.42, sx: 0.18, sy: 0.07, sz: 0.16 },
      { x: 0.35, z: 0.75, sx: 0.17, sy: 0.066, sz: 0.15 },
      { x: -0.28, z: -0.8, sx: 0.17, sy: 0.066, sz: 0.15 },
      { x: 0.78, z: -0.25, sx: 0.16, sy: 0.062, sz: 0.14 },
    ]);

    // Round door and windows.
    const doorAngle = 0.15;
    const door = this.addArchedDoor(
      group,
      Math.sin(doorAngle) * 0.77,
      0.46,
      Math.cos(doorAngle) * 0.77,
      doorAngle,
      0.4,
      0.62
    );
    door.position.y = 0.46;
    this.addRoundWindow(group, doorAngle - 1.55, 0.74, 0.95, 0.135);
    this.addRoundWindow(group, doorAngle + 1.55, 0.74, 0.98, 0.135);
    this.addRoundWindow(group, doorAngle + 3.0, 0.74, 0.82, 0.11);
    this.addWallLantern(group, -0.43, 0.7, 0.63, 0.35);
    const awning = this.addBox(group, 0.72, 0.05, 0.42, this.darkWoodMat, 0.1, 1.17, 0.81);
    awning.rotation.x = -0.22;

    const chimney = this.addChimney(group, -0.48, 2.0, -0.36, 0.4);
    this.addSmoke(group, chimney.top);

    // A little woodpile and stool.
    const stool = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.17, 0.18, 8), this.woodMat);
    stool.position.set(0.82, 0.09, 0.45);
    stool.castShadow = true;
    group.add(stool);
    group.traverse((o) => {
      if (o.isMesh) shadowify(o, true, true);
    });
    return { group, smokeOrigins: 1 };
  }

  buildTower(data) {
    const group = new THREE.Group();
    group.position.set(data.x, terrainHeight(data.x, data.z) - 0.02, data.z);
    group.rotation.y = data.rotation;

    const foundation = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.74, 0.22, 12), this.stoneMat);
    foundation.position.y = 0.11;
    shadowify(foundation);
    group.add(foundation);

    const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.64, 1.72, 12), this.stoneMat);
    tower.position.y = 1.05;
    shadowify(tower);
    group.add(tower);

    // Stone banding.
    for (let i = 0; i < 4; i++) {
      const band = new THREE.Mesh(new THREE.TorusGeometry(0.6 - i * 0.015, 0.018, 4, 18), this.stoneDarkMat);
      band.rotation.x = Math.PI / 2;
      band.position.y = 0.35 + i * 0.38;
      band.scale.z = 0.9;
      group.add(band);
    }

    const balcony = new THREE.Mesh(new THREE.CylinderGeometry(0.81, 0.81, 0.07, 12), this.woodMat);
    balcony.position.y = 1.52;
    shadowify(balcony);
    group.add(balcony);
    for (let i = 0; i < 11; i++) {
      const a = (i / 11) * TAU_CONST;
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.31, 4), this.darkWoodMat);
      post.position.set(Math.sin(a) * 0.77, 1.72, Math.cos(a) * 0.77);
      group.add(post);
    }
    const rail = new THREE.Mesh(new THREE.TorusGeometry(0.77, 0.018, 4, 28), this.darkWoodMat);
    rail.rotation.x = Math.PI / 2;
    rail.position.y = 1.87;
    group.add(rail);

    const upperWall = new THREE.Mesh(new THREE.CylinderGeometry(0.53, 0.54, 0.36, 12), this.plasterWarmMat);
    upperWall.position.y = 1.92;
    group.add(upperWall);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(0.78, 0.8, 12, 1), this.roofTower);
    roof.position.y = 2.1 + 0.4;
    shadowify(roof);
    group.add(roof);
    const roofRim = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.033, 5, 20), this.ironMat);
    roofRim.rotation.x = Math.PI / 2;
    roofRim.position.y = 2.12;
    group.add(roofRim);
    this.addRoofSnow(group, {
      kind: 'cone',
      baseY: 2.1,
      height: 0.8,
      radius: 0.78,
    }, [
      { x: 0, z: 0, sx: 0.22, sy: 0.15, sz: 0.22 },
      { x: 0.34, z: 0.16, sx: 0.17, sy: 0.11, sz: 0.16 },
      { x: -0.35, z: -0.14, sx: 0.16, sy: 0.1, sz: 0.15 },
      { x: 0.05, z: -0.5, sx: 0.14, sy: 0.08, sz: 0.13 },
      { x: -0.58, z: 0.22, sx: 0.13, sy: 0.055, sz: 0.12 },
      { x: 0.22, z: 0.6, sx: 0.12, sy: 0.052, sz: 0.11 },
      { x: 0.45, z: -0.48, sx: 0.12, sy: 0.05, sz: 0.11 },
      { x: -0.3, z: -0.55, sx: 0.11, sy: 0.05, sz: 0.1 },
    ]);

    // Weather vane.
    const vanePole = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.55, 4), this.ironMat);
    vanePole.position.y = 2.92;
    group.add(vanePole);
    const arrow = new THREE.Group();
    arrow.position.y = 3.14;
    arrow.userData.dynamic = true;
    const arrowBar = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.02, 0.02), this.ironMat);
    arrow.add(arrowBar);
    const arrowTip = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.12, 4), this.ironMat);
    arrowTip.rotation.z = -Math.PI / 2;
    arrowTip.position.x = 0.2;
    arrow.add(arrowTip);
    const arrowTail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.09, 0.01), this.ironMat);
    arrowTail.position.x = -0.16;
    arrow.add(arrowTail);
    group.add(arrow);
    this.vane = arrow;

    // Door and windows.
    this.addArchedDoor(group, 0, 0.2, 0.64, 0, 0.34, 0.55);
    this.addWindow(group, 0, 1.0, 0.61, 0, 0.24, 0.28);
    this.addWindow(group, 0.58, 1.3, 0, Math.PI / 2, 0.18, 0.22);
    this.addWindow(group, 0, 1.92, 0.55, 0, 0.2, 0.2);

    // Ivy on the stone.
    const ivyMat = new THREE.MeshStandardMaterial({ color: '#4c7341', roughness: 0.95, flatShading: true });
    for (let i = 0; i < 12; i++) {
      const a = this.random() * TAU;
      const y = 0.34 + this.random() * 1.0;
      const leaf = new THREE.Mesh(new THREE.IcosahedronGeometry(0.05 + this.random() * 0.035, 0), ivyMat);
      leaf.scale.y = 0.6;
      leaf.position.set(Math.sin(a) * 0.64, y, Math.cos(a) * 0.64);
      leaf.rotation.set(this.random(), this.random(), this.random());
      group.add(leaf);
    }

    // Brass telescope on the balcony.
    const scope = new THREE.Group();
    scope.position.set(0.35, 1.6, 0.46);
    scope.rotation.y = -0.8;
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.05, 0.38, 8), this.brassMat);
    tube.rotation.x = Math.PI / 2.4;
    tube.position.y = 0.2;
    scope.add(tube);
    for (let i = 0; i < 3; i++) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.24, 4), this.darkWoodMat);
      leg.position.set(Math.cos((i / 3) * TAU) * 0.08, 0.1, Math.sin((i / 3) * TAU) * 0.08);
      leg.rotation.z = Math.cos((i / 3) * TAU) * 0.35;
      leg.rotation.x = Math.sin((i / 3) * TAU) * 0.35;
      scope.add(leg);
    }
    group.add(scope);

    const lantern = this.addWallLantern(group, -0.33, 0.66, 0.45, 0.55);
    group.traverse((o) => {
      if (o.isMesh) shadowify(o, true, true);
    });
    return { group, smokeOrigins: 0 };
  }

  createHouse(data) {
    let result;
    if (data.type === 'cottage') result = this.buildCottage(data);
    else if (data.type === 'round') result = this.buildRoundHouse(data);
    else result = this.buildTower(data);
    const group = result.group;
    this.group.add(group);
    batchStaticGroup(group);

    // A soft gold ring that wakes up on hover.
    const haloMat = new THREE.MeshBasicMaterial({
      color: '#ffd99a',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    });
    const halo = new THREE.Mesh(new THREE.RingGeometry(0.78, 1.04, 44), haloMat);
    halo.rotation.x = -Math.PI / 2;
    halo.position.set(data.x, terrainHeight(data.x, data.z) + 0.055, data.z);
    halo.userData.ignoreRay = true;
    this.group.add(halo);

    // An invisible volume makes the whole house easy to click, especially on touch.
    const hit = new THREE.Mesh(
      new THREE.BoxGeometry(2.35, 3.5, 2.35),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false })
    );
    hit.position.y = 1.68;
    hit.userData.houseId = data.id;
    group.add(hit);
    this.interactiveMeshes.push(hit);

    // Sprites should never act as raycast targets.
    group.traverse((obj) => {
      if (obj.isSprite) obj.raycast = () => {};
    });

    const entry = {
      ...data,
      group,
      halo,
      haloMaterial: haloMat,
      hitMesh: hit,
      hover: 0,
    };
    this.houses.push(entry);
    this.housesById[data.id] = entry;
    return entry;
  }

  buildHouses() {
    for (const data of HOUSES) {
      this.createHouse({ ...data, interiorId: data.id, added: false });
    }
  }

  buildHouseGhosts() {
    this.houseGhostMat = new THREE.MeshBasicMaterial({
      color: '#9ce59a',
      transparent: true,
      opacity: 0.3,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    this.houseGhostRingMat = new THREE.MeshBasicMaterial({
      color: '#9ce59a',
      transparent: true,
      opacity: 0.7,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    this.houseGhosts = {};

    const shapes = {
      cottage: [
        { geo: new THREE.BoxGeometry(1.75, 1.05, 1.45), y: 0.56 },
        { geo: new THREE.ConeGeometry(1.32, 0.74, 4), y: 1.45, ry: Math.PI / 4 },
      ],
      round: [
        { geo: new THREE.CylinderGeometry(0.86, 0.92, 1.0, 12), y: 0.52 },
        { geo: new THREE.ConeGeometry(1.1, 0.95, 12), y: 1.5 },
      ],
      tower: [
        { geo: new THREE.CylinderGeometry(0.58, 0.68, 1.7, 10), y: 0.87 },
        { geo: new THREE.ConeGeometry(0.82, 0.72, 10), y: 2.08 },
      ],
    };

    for (const type of HOUSE_TYPES) {
      const group = new THREE.Group();
      for (const shape of shapes[type]) {
        const mesh = new THREE.Mesh(shape.geo, this.houseGhostMat);
        mesh.position.y = shape.y;
        if (shape.ry) mesh.rotation.y = shape.ry;
        group.add(mesh);
      }
      const ring = new THREE.Mesh(new THREE.RingGeometry(1.12, 1.3, 44), this.houseGhostRingMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.035;
      group.add(ring);
      group.visible = false;
      this.group.add(group);
      this.houseGhosts[type] = group;
    }
  }

  getNextHouseType() {
    return HOUSE_TYPES[this.houseTypeCursor % HOUSE_TYPES.length];
  }

  canPlaceHouse(x, z) {
    if (Math.hypot(x, z) > ISLAND.radius - 1.05) return false;

    let lo = terrainHeight(x, z);
    let hi = lo;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * TAU_CONST;
      const h = terrainHeight(x + Math.cos(a) * 0.85, z + Math.sin(a) * 0.85);
      if (h < lo) lo = h;
      if (h > hi) hi = h;
    }
    if (hi - lo > 0.36) return false;

    if (Math.hypot(x - POND.x, z - POND.z) < POND.radius + 1.0) return false;
    if (closestStreamPoint(x, z).dist < 1.5) return false;
    for (const house of this.houses) {
      if (Math.hypot(x - house.x, z - house.z) < 2.15) return false;
    }
    if (Math.hypot(x - WELL.x, z - WELL.z) < 1.7) return false;
    if (Math.hypot(x - WINDMILL.x, z - WINDMILL.z) < 2.5) return false;
    if (Math.hypot(x - OLD_OAK.x, z - OLD_OAK.z) < 1.5) return false;
    if (Math.hypot(x - WATERFALL_TOP.x, z - WATERFALL_TOP.z) < 2.3) return false;
    if (this.dock && Math.hypot(x - this.dock.position.x, z - this.dock.position.z) < 2.1) return false;
    if (distanceToPolyline(x, z, PATHS.main) < 0.7) return false;
    if (distanceToPolyline(x, z, PATHS.tower) < 0.7) return false;
    return true;
  }

  showHouseGhost(type, x, z, valid) {
    this.hideHouseGhost();
    const group = this.houseGhosts[type] || this.houseGhosts.cottage;
    if (!group) return;
    group.visible = true;
    group.position.set(x, terrainHeight(x, z) + 0.005, z);
    const color = valid ? '#a8e6a0' : '#e79a8a';
    this.houseGhostMat.color.set(color);
    this.houseGhostMat.opacity = valid ? 0.3 : 0.2;
    this.houseGhostRingMat.color.set(color);
  }

  hideHouseGhost() {
    if (!this.houseGhosts) return;
    for (const group of Object.values(this.houseGhosts)) group.visible = false;
  }

  addHouse(x, z) {
    if (this.addedHouseCount >= this.houseCap) return { ok: false, reason: 'cap' };
    if (!this.canPlaceHouse(x, z)) return { ok: false, reason: 'invalid' };

    const type = this.getNextHouseType();
    this.houseTypeCursor++;
    const serial = ++this.houseSerial;
    const names = HOUSE_NAMES[type];
    const nameIndex = (serial - 1) % names.length;
    const suffix = serial > names.length ? ` ${Math.floor((serial - 1) / names.length) + 1}` : '';
    const subtitles = HOUSE_SUBTITLES[type];
    const data = {
      id: `added-${type}-${serial}`,
      name: names[nameIndex] + suffix,
      subtitle: subtitles[(serial - 1) % subtitles.length],
      x,
      z,
      rotation: 0,
      type,
      added: true,
      interiorId: type === 'cottage' ? 'hazel' : type === 'round' ? 'round' : 'tower',
    };
    const house = this.createHouse(data);
    this.addedHouseCount++;
    return { ok: true, house };
  }

  removeHouse(id) {
    const house = this.housesById[id];
    if (!house) return null;
    this.group.remove(house.group);
    this.group.remove(house.halo);
    house.halo.geometry.dispose();
    house.haloMaterial.dispose();
    house.group.traverse((obj) => {
      if (obj.isMesh && obj.geometry) obj.geometry.dispose();
    });

    const hi = this.interactiveMeshes.indexOf(house.hitMesh);
    if (hi >= 0) this.interactiveMeshes.splice(hi, 1);
    const index = this.houses.indexOf(house);
    if (index >= 0) this.houses.splice(index, 1);
    delete this.housesById[id];
    if (this.hoveredHouse === id) this.hoveredHouse = null;
    if (house.added) this.addedHouseCount = Math.max(0, this.addedHouseCount - 1);

    this.smokePuffs = this.smokePuffs.filter((sprite) => {
      let node = sprite;
      while (node) {
        if (node === house.group) return false;
        node = node.parent;
      }
      return true;
    });
    return house;
  }

  resetHouses() {
    for (const house of [...this.houses]) this.removeHouse(house.id);
    this.addedHouseCount = 0;
    this.houseSerial = 0;
    this.houseTypeCursor = 0;
    this.buildHouses();
  }

  buildPaths() {
    const stoneGeos = [];
    const addStones = (points) => {
      for (let i = 0; i < points.length - 1; i++) {
        const a = points[i];
        const b = points[i + 1];
        const dx = b.x - a.x;
        const dz = b.z - a.z;
        const len = Math.hypot(dx, dz);
        const steps = Math.max(2, Math.round(len / 0.34));
        for (let s = 0; s < steps; s++) {
          const t = s / steps;
          const x = a.x + dx * t + (this.random() - 0.5) * 0.16;
          const z = a.z + dz * t + (this.random() - 0.5) * 0.16;
          const y = terrainHeight(x, z) + 0.018;
          const geo = new THREE.DodecahedronGeometry(0.14 + this.random() * 0.08, 0);
          geo.scale(1.15, 0.22, 0.85 + this.random() * 0.3);
          geo.rotateY(this.random() * TAU);
          geo.translate(x, y, z);
          const color = new THREE.Color('#a39a88').offsetHSL(0, 0, (this.random() - 0.5) * 0.12);
          const colors = [];
          for (let v = 0; v < geo.attributes.position.count; v++) colors.push(color.r, color.g, color.b);
          geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
          stoneGeos.push(geo);
        }
      }
    };
    addStones(PATHS.main);
    addStones(PATHS.tower);
    if (stoneGeos.length) {
      const merged = mergeGeometries(stoneGeos, false);
      stoneGeos.forEach((g) => g.dispose());
      const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, flatShading: true });
      const mesh = new THREE.Mesh(merged, mat);
      mesh.receiveShadow = true;
      mesh.castShadow = true;
      mesh.name = 'stepping-stones';
      this.group.add(mesh);
    }
  }

  buildDock() {
    const toPond = new THREE.Vector3(POND.x - VILLAGE.x, 0, POND.z - VILLAGE.z).normalize();
    const dock = new THREE.Group();
    const angle = Math.atan2(toPond.x, toPond.z);
    const cx = POND.x - toPond.x * 2.1;
    const cz = POND.z - toPond.z * 2.1;
    dock.position.set(cx, POND.waterY + 0.22, cz);
    dock.rotation.y = angle;
    this.group.add(dock);

    for (let i = 0; i < 9; i++) {
      const plank = this.addBox(dock, 0.95, 0.045, 0.18, i % 2 ? this.woodMat : this.darkWoodMat, 0, 0.02, -0.8 + i * 0.2);
      plank.castShadow = true;
    }
    this.addBox(dock, 1.02, 0.05, 0.08, this.darkWoodMat, 0, 0.05, -0.86);
    for (const z of [-0.8, 0.82]) {
      for (const x of [-0.42, 0.42]) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.8, 6), this.darkWoodMat);
        post.position.set(x, -0.4, z);
        post.castShadow = true;
        dock.add(post);
      }
    }
    const dockLamp = this.makeLampPost(0.82, 'square');
    dockLamp.position.set(0.38, 0.02, 0.82);
    dockLamp.rotation.y = -0.35;
    dock.add(dockLamp);

    // Little rowboat bobbing alongside.
    const boat = new THREE.Group();
    boat.userData.dynamic = true;
    boat.position.set(1.15, -0.2, 0.3);
    boat.rotation.y = 0.2;
    const hull = new THREE.Mesh(new THREE.CapsuleGeometry(0.17, 0.42, 4, 8), this.woodMat);
    hull.rotation.z = Math.PI / 2;
    hull.scale.set(1, 0.62, 0.55);
    hull.castShadow = true;
    boat.add(hull);
    const inside = new THREE.Mesh(new THREE.CircleGeometry(0.22, 12), this.waterDarkMat);
    inside.rotation.x = -Math.PI / 2;
    inside.scale.y = 0.5;
    inside.position.y = 0.08;
    boat.add(inside);
    for (const x of [-0.15, 0.15]) {
      const seat = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.02, 0.24), this.darkWoodMat);
      seat.position.set(x, 0.11, 0);
      boat.add(seat);
    }
    const oar = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.6, 4), this.darkWoodMat);
    oar.position.set(0.12, 0.13, 0.1);
    oar.rotation.z = 0.3;
    oar.rotation.x = 0.2;
    boat.add(oar);
    dock.add(boat);
    this.boat = boat;
    this.dock = dock;
  }

  buildWell() {
    const group = new THREE.Group();
    const x = WELL.x;
    const z = WELL.z;
    group.position.set(x, terrainHeight(x, z) - 0.02, z);
    this.group.add(group);

    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * TAU;
      const brick = new THREE.Mesh(new THREE.BoxGeometry(0.27, 0.34, 0.18), i % 2 ? this.stoneMat : this.stoneDarkMat);
      brick.position.set(Math.cos(a) * 0.46, 0.2, Math.sin(a) * 0.46);
      brick.rotation.y = -a;
      brick.rotation.z = (this.random() - 0.5) * 0.08;
      brick.castShadow = true;
      brick.receiveShadow = true;
      group.add(brick);
    }
    const water = new THREE.Mesh(new THREE.CircleGeometry(0.38, 16), this.waterDarkMat);
    water.rotation.x = -Math.PI / 2;
    water.position.y = 0.26;
    group.add(water);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.06, 6, 18), this.stoneMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.38;
    group.add(rim);

    for (const side of [-1, 1]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 1.0, 6), this.darkWoodMat);
      post.position.set(side * 0.5, 0.75, 0);
      post.castShadow = true;
      group.add(post);
    }
    const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.1, 6), this.woodMat);
    axle.rotation.z = Math.PI / 2;
    axle.position.y = 1.16;
    group.add(axle);
    const roofL = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.045, 0.9), this.roofCottage);
    roofL.position.set(-0.2, 1.38, 0);
    roofL.rotation.z = 0.5;
    group.add(roofL);
    const roofR = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.045, 0.9), this.roofCottage);
    roofR.position.set(0.2, 1.38, 0);
    roofR.rotation.z = -0.5;
    group.add(roofR);
    const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.62, 4), this.darkWoodMat);
    rope.position.set(0, 0.85, 0);
    group.add(rope);
    const bucket = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.065, 0.13, 8), this.woodMat);
    bucket.position.set(0, 0.52, 0);
    group.add(bucket);
    const postLantern = this.addWallLantern(group, 0.62, 0.62, 0.2, 0.3);
    for (let i = 0; i < 3; i++) {
      const mushroom = new THREE.Mesh(new THREE.SphereGeometry(0.035, 5, 4), this.greenMat);
      mushroom.position.set(0.4 + i * 0.06, 0.02, 0.42 - i * 0.08);
      group.add(mushroom);
    }
  }

  buildWindmill() {
    const group = new THREE.Group();
    const y = terrainHeight(WINDMILL.x, WINDMILL.z);
    group.position.set(WINDMILL.x, y - 0.02, WINDMILL.z);
    group.rotation.y = 0.6;
    this.group.add(group);

    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.56, 1.3, 10), this.stoneMat);
    base.position.y = 0.65;
    shadowify(base);
    group.add(base);
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.42, 0.8, 10), this.plasterWarmMat);
    body.position.y = 1.65;
    shadowify(body);
    group.add(body);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.48, 0.55, 10), this.roofTower);
    cap.position.y = 2.3;
    shadowify(cap);
    group.add(cap);
    const door = this.addArchedDoor(group, 0, 0.1, 0.55, 0, 0.28, 0.52);
    const window = this.addWindow(group, 0, 1.7, 0.34, 0, 0.2, 0.2);
    this.addWallLantern(group, -0.33, 0.75, 0.35, 0.4);

    const hub = new THREE.Group();
    hub.position.set(0, 2.05, 0.48);
    hub.userData.dynamic = true;
    group.add(hub);
    const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.2, 6), this.ironMat);
    axle.rotation.x = Math.PI / 2;
    hub.add(axle);
    for (let i = 0; i < 4; i++) {
      const blade = new THREE.Group();
      blade.rotation.z = (i / 4) * TAU;
      const spar = new THREE.Mesh(new THREE.BoxGeometry(0.045, 1.05, 0.035), this.darkWoodMat);
      spar.position.y = 0.55;
      blade.add(spar);
      const sail = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.82, 0.012), this.plasterMat);
      sail.position.set(0.18, 0.58, 0.01);
      shadowify(sail, true, false);
      blade.add(sail);
      hub.add(blade);
    }
    this.windmillBlades = hub;
    this.windmillWindAdd = 0;
  }

  makeLantern(x, z, height = 1.0) {
    const group = this.makeLampPost(height, this.random() > 0.5 ? 'hex' : 'square');
    group.position.set(x, terrainHeight(x, z), z);
    group.rotation.y = (this.random() - 0.5) * 0.7;
    this.group.add(group);
    return group;
  }

  buildPathLanterns() {
    const spots = [
      [0.05, 2.95],
      [-2.5, 4.55],
      [1.7, 3.7],
      [1.15, 4.45],
    ];
    for (const [x, z] of spots) {
      this.makeLantern(x, z, 0.95 + this.random() * 0.2);
    }
  }

  buildFencesAndGarden() {
    const addFence = (x1, z1, x2, z2) => {
      const dx = x2 - x1;
      const dz = z2 - z1;
      const len = Math.hypot(dx, dz);
      const count = Math.max(2, Math.round(len / 0.38));
      for (let i = 0; i <= count; i++) {
        const t = i / count;
        const x = x1 + dx * t;
        const z = z1 + dz * t;
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.34, 0.04), this.woodMat);
        post.position.set(x, terrainHeight(x, z) + 0.17, z);
        post.rotation.y = Math.atan2(dx, dz);
        post.castShadow = true;
        this.group.add(post);
        if (i < count) {
          const rail = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.035, len / count), this.woodMat);
          rail.position.set(x + dx / count / 2, terrainHeight(x, z) + 0.22, z + dz / count / 2);
          rail.rotation.y = Math.atan2(dx, dz);
          rail.rotation.x = Math.atan2(terrainHeight(x2, z2) - terrainHeight(x1, z1), len);
          rail.castShadow = true;
          this.group.add(rail);
        }
      }
    };
    // A little kitchen garden tucked behind the path, east of the village.
    addFence(0.0, 4.45, 1.0, 4.45);
    addFence(1.0, 4.45, 1.0, 5.18);
    addFence(0.0, 4.45, 0.0, 5.18);
    addFence(0.0, 5.18, 1.0, 5.18);
    const rows = 3;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < 4; c++) {
        const x = 0.22 + c * 0.18;
        const z = 4.62 + r * 0.16;
        const veg = new THREE.Mesh(new THREE.IcosahedronGeometry(0.055, 0), this.greenMat);
        veg.position.set(x, terrainHeight(x, z) + 0.05, z);
        veg.scale.set(1, 0.8, 1);
        this.group.add(veg);
      }
    }
    for (let i = 0; i < 3; i++) {
      const sunflower = new THREE.Group();
      const sx = 1.15;
      const sz = 4.6 + i * 0.22;
      sunflower.position.set(sx, terrainHeight(sx, sz), sz);
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.016, 0.55, 4), this.greenMat);
      stem.position.y = 0.275;
      sunflower.add(stem);
      const head = new THREE.Mesh(
        new THREE.SphereGeometry(0.075, 7, 5),
        new THREE.MeshStandardMaterial({ color: '#e8b845', roughness: 0.9 })
      );
      head.scale.z = 0.35;
      head.position.y = 0.58;
      sunflower.add(head);
      this.group.add(sunflower);
    }
  }

  buildProps() {
    // Bench by the well.
    const bench = new THREE.Group();
    const bx = -4.3;
    const bz = 4.2;
    bench.position.set(bx, terrainHeight(bx, bz), bz);
    bench.rotation.y = 0.35;
    const seat = this.addBox(bench, 0.75, 0.05, 0.25, this.woodMat, 0, 0.25, 0);
    const back = this.addBox(bench, 0.75, 0.22, 0.035, this.woodMat, 0, 0.42, -0.11);
    for (const x of [-0.3, 0.3]) {
      this.addBox(bench, 0.04, 0.25, 0.2, this.darkWoodMat, x, 0.12, 0);
    }
    this.group.add(bench);

    // Barrels and crates outside the round house.
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.19, 0.32, 10), this.woodMat);
    barrel.position.set(-0.55, terrainHeight(-0.55, 4.55) + 0.16, 4.55);
    barrel.castShadow = true;
    this.group.add(barrel);
    const crate = this.addBox(
      this.group,
      0.24,
      0.22,
      0.24,
      this.woodMat,
      0.05,
      terrainHeight(0.05, 4.75) + 0.11,
      4.75,
      0.4
    );

    // Signpost near the pond path.
    const sign = new THREE.Group();
    const sx = 2.05;
    const sz = 1.45;
    sign.position.set(sx, terrainHeight(sx, sz), sz);
    sign.rotation.y = -0.55;
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.038, 0.65, 5), this.darkWoodMat);
    post.position.y = 0.32;
    sign.add(post);
    const board = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.16, 0.03), this.woodMat);
    board.position.set(0.12, 0.57, 0);
    sign.add(board);
    const arrow = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.11, 3), this.darkWoodMat);
    arrow.rotation.z = -Math.PI / 2;
    arrow.position.set(0.32, 0.57, 0.021);
    sign.add(arrow);
    this.group.add(sign);

    // Tiny birdhouse on a post.
    const birdhouse = new THREE.Group();
    const bhx = 3.85;
    const bhz = -1.25;
    birdhouse.position.set(bhx, terrainHeight(bhx, bhz), bhz);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.04, 0.9, 5), this.darkWoodMat);
    pole.position.y = 0.45;
    birdhouse.add(pole);
    const house = this.addBox(birdhouse, 0.22, 0.2, 0.2, this.woodMat, 0, 0.98, 0);
    const hole = new THREE.Mesh(new THREE.CircleGeometry(0.04, 10), this.darkWoodMat);
    hole.position.set(0, 1.0, 0.101);
    birdhouse.add(hole);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(0.19, 0.14, 4), this.roofCottage);
    roof.position.y = 1.16;
    roof.rotation.y = Math.PI / 4;
    birdhouse.add(roof);
    this.group.add(birdhouse);

    // A log pile near the tower.
    for (let i = 0; i < 5; i++) {
      const log = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.38, 5), this.woodMat);
      log.rotation.z = Math.PI / 2;
      log.position.set(-1.55, terrainHeight(-1.55, 1.4) + 0.06 + (i % 2) * 0.08, 1.35 + Math.floor(i / 2) * 0.1);
      log.castShadow = true;
      this.group.add(log);
    }
  }

  buildNightLights() {
    this.villageLight = new THREE.PointLight('#ffb96a', 0, 9, 2);
    this.villageLight.position.set(VILLAGE.x, 2.2, VILLAGE.z + 1.8);
    this.group.add(this.villageLight);
    this.dockLight = new THREE.PointLight('#ffc37a', 0, 4.2, 2);
    this.dockLight.position.set(this.dock.position.x, this.dock.position.y + 1.1, this.dock.position.z);
    this.group.add(this.dockLight);
  }

  setHoveredHouse(id) {
    if (this.hoveredHouse === id) return;
    this.hoveredHouse = id;
  }

  update(dt, time, { wind = 1, night = 0, snow = 0 } = {}) {
    for (const house of this.houses) {
      const target = this.hoveredHouse === house.id ? 1 : 0;
      house.hover += (target - house.hover) * Math.min(1, dt * 9);
      house.haloMaterial.opacity = house.hover * (0.28 + Math.sin(time * 3) * 0.06);
      house.halo.scale.setScalar(1 + house.hover * 0.04 + Math.sin(time * 2 + house.hover) * 0.005);
    }

    this.windowMat.emissiveIntensity = 0.12 + night * 2.4;
    this.windowGlassMat.emissiveIntensity = 0.42 + night * 1.5;
    this.windowGlassMat.emissive.setRGB(1 - night * 0.02, 0.94 - night * 0.16, 0.84 - night * 0.33);
    this.windowGlassMat.color.setRGB(1 - night * 0.34, 1 - night * 0.3, 1 - night * 0.2);
    this.lampMat.emissiveIntensity = 0.1 + night * 2.6;
    this.lampGlassMat.emissiveIntensity = 0.18 + night * 2.1;
    this.windowGlowMat.opacity = night * 0.44;
    this.lanternGlowMat.opacity = night * 0.5;
    this.villageLight.intensity = night * 4.2;
    this.dockLight.intensity = night * 1.8;
    for (const uniform of this.roofSnowUniforms) uniform.value = snow;
    const snowGrow = clamp((snow - 0.02) / 0.55, 0, 1);
    for (const cap of this.snowCaps) {
      cap.visible = snowGrow > 0.02;
      if (!cap.visible) continue;
      // Grow each drift from its own bed instead of scaling the whole cap
      // toward the house centre. The anchor is the analytic roof surface, so
      // the base stays in contact with the shingles at every size.
      for (const part of cap.userData.parts || []) {
        const s = 0.32 + snowGrow * 0.68;
        part.mesh.scale.set(
          part.baseScale.x * s,
          part.baseScale.y * s,
          part.baseScale.z * s
        );
        part.mesh.position.copy(part.anchor).addScaledVector(part.normal, part.lift * s);
        if (part.droop) part.mesh.position.addScaledVector(part.droop, s);
      }
    }

    for (const puff of this.smokePuffs) {
      const p = puff.userData;
      p.t += dt * p.speed;
      if (p.t > 1) p.t -= 1;
      const t = p.t;
      puff.position.set(
        Math.sin(time * 0.6 + p.phase) * 0.1 + t * t * wind * 0.22,
        t * 1.05,
        Math.cos(time * 0.5 + p.phase) * 0.06
      );
      puff.scale.setScalar(0.12 + t * 0.42);
      const fade = Math.sin(Math.PI * clamp(t * 1.4, 0, 1));
      puff.material.opacity = fade * 0.3;
      puff.material.rotation = t * 0.5 + p.phase;
    }

    if (this.windmillBlades) {
      this.windmillBlades.rotation.z += dt * (0.5 + wind * 0.75);
    }
    if (this.vane) {
      this.vane.rotation.y = Math.sin(time * 0.15) * 0.8 + 0.4;
    }
    if (this.boat) {
      this.boat.position.y = -0.2 + Math.sin(time * 0.9) * 0.018;
      this.boat.rotation.z = Math.sin(time * 0.8 + 1) * 0.025;
      this.boat.rotation.x = Math.cos(time * 0.7) * 0.014;
    }
  }

  getHouse(id) {
    return this.housesById[id];
  }

  dispose() {
    this.group.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) {
        if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
        else obj.material.dispose();
      }
    });
  }
}
