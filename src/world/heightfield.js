import {
  gaussian,
  createNoise2D,
  fbm,
  clamp,
  lerp,
  smoothstep,
} from '../utils/math.js';
import {
  ISLAND,
  POND,
  STREAM,
  WATERFALL_TOP,
  VILLAGE,
  closestStreamPoint,
  pondDistance,
  streamHeight,
} from './Layout.js';

const noiseA = createNoise2D(ISLAND.seed);
const noiseB = createNoise2D(ISLAND.seed + 91);
const noiseC = createNoise2D(ISLAND.seed + 411);

function rawBase(x, z) {
  let h = 0.62;
  // The big forested hill to the north-west.
  h += 1.5 * gaussian(x, z, -3.4, -3.7, 2.35);
  // A smaller shoulder behind the village.
  h += 0.52 * gaussian(x, z, 4.55, -4.05, 1.75);
  // A soft western knoll for the grove.
  h += 0.36 * gaussian(x, z, -6.1, 1.15, 1.6);
  // Broad, gentle undulation.
  h += 0.27 * fbm(noiseA, x * 0.31 + 4.2, z * 0.31 - 2.1, 4);
  h += 0.09 * fbm(noiseB, x * 1.12, z * 1.12, 2);
  return h;
}

/**
 * Analytic island height. Shared by the mesh, props, paths and planting.
 */
export function terrainHeight(x, z) {
  let h = rawBase(x, z);
  const pd = pondDistance(x, z);

  // Level a generous lawn beneath the village.
  const villageBlend = gaussian(x, z, VILLAGE.x, VILLAGE.z, 2.9);
  const lawn = VILLAGE.height + 0.045 * fbm(noiseB, x * 0.9, z * 0.9, 2);
  h = lerp(h, lawn, smoothstep(0.0, 1.0, villageBlend) * 0.9);

  // Gently settle the land around the pond.
  const pondFlat = 1 - smoothstep(2.4, 4.4, pd);
  h = lerp(h, 0.85, pondFlat * 0.72);

  // The island edge rolls down towards the rim, except at the waterfall notch.
  const r = Math.hypot(x, z) / ISLAND.radius;
  const notch = gaussian(x, z, WATERFALL_TOP.x, WATERFALL_TOP.z, 1.45);
  const rim = smoothstep(0.855, 0.995, r);
  h = lerp(h, 0.18 + 0.025 * fbm(noiseC, x * 1.7, z * 1.7, 2), rim * (1 - notch * 0.86) * 0.96);

  // Carve the pond bowl.
  if (pd < 3.1) {
    const bowl = 0.1 + 0.54 * smoothstep(0.3, 2.15, pd);
    const carve = 1 - smoothstep(1.85, 3.1, pd);
    h = lerp(h, bowl, carve * 0.97);
  }

  // Carve the little river to the cliff edge.
  const stream = closestStreamPoint(x, z);
  if (stream.dist < STREAM.banks) {
    const waterY = streamHeight(stream.t);
    const bed = waterY - 0.24;
    const bankBlend = 1 - smoothstep(STREAM.width * 0.5, STREAM.banks, stream.dist);
    h = lerp(h, bed + 0.015, bankBlend * 0.98);
    if (stream.dist < STREAM.width * 0.6) {
      h = Math.min(h, bed);
    }
  }

  // Keep a crisp, slightly irregular shoreline.
  if (pd < 2.35) {
    const ripple = 0.025 * noiseC(x * 2.2 + 8, z * 2.2 - 3);
    h = Math.min(h, 0.1 + 0.54 * smoothstep(0.3, 2.15, pd) + ripple * smoothstep(1.1, 2.2, pd));
  }

  // Underwater floor stays below the water surface.
  if (pd < POND.radius + 0.2) {
    h = Math.min(h, POND.waterY - 0.05);
  }

  return Math.max(h, -0.4);
}

export function terrainNormal(x, z, eps = 0.08) {
  const hL = terrainHeight(x - eps, z);
  const hR = terrainHeight(x + eps, z);
  const hD = terrainHeight(x, z - eps);
  const hU = terrainHeight(x, z + eps);
  const nx = hL - hR;
  const nz = hD - hU;
  const ny = 2 * eps;
  const len = Math.hypot(nx, ny, nz) || 1;
  return { x: nx / len, y: ny / len, z: nz / len };
}

export function slopeAt(x, z) {
  return terrainNormal(x, z).y;
}

export function streamWaterAt(x, z) {
  const s = closestStreamPoint(x, z);
  return { y: streamHeight(s.t), dist: s.dist, t: s.t };
}

export function isInsideIsland(x, z, margin = 0) {
  return Math.hypot(x, z) < ISLAND.radius - margin;
}

export function lakeDepthAt(x, z) {
  return POND.waterY - terrainHeight(x, z);
}

// Used by the shoreline colour pass.
export function shorelineFactor(x, z) {
  const pd = pondDistance(x, z);
  const s = closestStreamPoint(x, z);
  return clamp(
    Math.max(
      1 - smoothstep(POND.radius - 0.35, POND.radius + 0.75, pd),
      1 - smoothstep(STREAM.width * 0.5, STREAM.banks, s.dist)
    ),
    0,
    1
  );
}
