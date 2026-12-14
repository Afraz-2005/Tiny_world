import { TAU, clamp, smoothstep } from '../utils/math.js';

// The island's "map". Everything else (terrain, village, relics, paths)
// reads from these coordinates so the world stays coherent.

export const ISLAND = {
  radius: 9.4,
  seed: 20261207,
  topY: 0.12,
  bottomY: -8.2,
};

export const POND = {
  x: 3.9,
  z: 2.3,
  waterY: 0.62,
  radius: 2.08, // water surface radius
  bankRadius: 3.05,
};

export const STREAM = {
  // A proper little river: the water surface spans ~1.5 units, bordered by a
  // muddy, pebbly bank before the meadow grass starts.
  width: 1.44,
  shore: 1.08,
  banks: 1.72,
  startY: POND.waterY - 0.012,
  endY: 0.43,
};

export const WATERFALL_DIR = { x: 0.814, z: 0.581 };
export const WATERFALL_EXIT_RADIUS = 9.52;
export const WATERFALL_TOP = {
  x: WATERFALL_DIR.x * WATERFALL_EXIT_RADIUS,
  z: WATERFALL_DIR.z * WATERFALL_EXIT_RADIUS,
  y: 0.43,
};
// The stream does not stop dead at the brink: it rolls over a rounded sill
// before it lets go. These describe that spillway so the stream and the fall
// can share the same end point and the same tangent.
export const CREST_OUT = 0.24;
export const CREST_ANGLE = 0.95;
export const CREST_DROP = CREST_OUT * Math.tan(CREST_ANGLE / 2);

export const VILLAGE = {
  x: -2.35,
  z: 1.7,
  radius: 3.15,
  height: 1.03,
};

export const HOUSES = [
  {
    id: 'hazel',
    name: 'Hazel Cottage',
    subtitle: 'a warm little burrow',
    x: -4.25,
    z: 2.35,
    rotation: 0.42,
    type: 'cottage',
  },
  {
    id: 'round',
    name: 'The Round House',
    subtitle: 'soup always on the stove',
    x: -1.5,
    z: 3.8,
    rotation: 0.12,
    type: 'round',
  },
  {
    id: 'tower',
    name: 'Fern Tower',
    subtitle: 'where the stars come to read',
    x: -0.7,
    z: 0.75,
    rotation: -0.32,
    type: 'tower',
  },
];

export const OLD_OAK = { x: -3.55, z: -1.65, scale: 1.85 };
export const GROVE = { x: -6.15, z: -1.15 };
export const WELL = { x: -3.15, z: 4.4 };
export const WINDMILL = { x: -1.35, z: -4.15 };
export const DOCK_ANGLE = Math.atan2(POND.z - VILLAGE.z, POND.x - VILLAGE.x);

export const FLOATING_ROCK_RELIC = {
  x: 9.5,
  z: 4.4,
  y: 6.3,
  orbit: 0.085,
};

export const SPAWN = {
  camera: { x: 17.8, y: 9.6, z: 21.8 },
  target: { x: 0.1, y: 0.2, z: 0 },
  intro: { x: 24.5, y: 16.5, z: 29.5 },
};

export const PATHS = {
  main: [
    { x: -4.0, z: 3.25 },
    { x: -2.85, z: 3.95 },
    { x: -1.35, z: 4.3 },
    { x: 0.15, z: 3.7 },
    { x: 1.55, z: 3.15 },
    { x: 2.85, z: 2.85 },
  ],
  tower: [
    { x: -2.35, z: 3.75 },
    { x: -1.9, z: 2.55 },
    { x: -1.3, z: 1.75 },
    { x: -1.0, z: 1.25 },
  ],
};

// A smooth curve running from the pond's outlet to the waterfall lip. The
// river starts at the bank, not on top of the lake, and the last control lands
// exactly where the fall lets go.
const streamControls = [
  { x: POND.x + 0.837 * 2.0, z: POND.z + 0.55 * 2.0 },
  { x: 6.05, z: 3.78 },
  // The final controls sit directly upstream of the brink along WATERFALL_DIR,
  // so the river rolls over the sill in exactly the direction the sheet falls.
  { x: WATERFALL_TOP.x - WATERFALL_DIR.x * 1.35, z: WATERFALL_TOP.z - WATERFALL_DIR.z * 1.35 },
  { x: WATERFALL_TOP.x - WATERFALL_DIR.x * 0.75, z: WATERFALL_TOP.z - WATERFALL_DIR.z * 0.75 },
  { x: WATERFALL_TOP.x, z: WATERFALL_TOP.z },
];

export const STREAM_SAMPLES = 64;
export const STREAM_POINTS = (() => {
  // Catmull-Rom needs a handle beyond each end. Duplicate the end points so
  // the sampled curve spans every control point instead of only the middle.
  const padded = [
    streamControls[0],
    ...streamControls,
    streamControls[streamControls.length - 1],
  ];
  const segments = padded.length - 3;
  const pts = [];
  for (let i = 0; i <= STREAM_SAMPLES; i++) {
    const t = i / STREAM_SAMPLES;
    const raw = t * segments;
    const seg = Math.min(Math.floor(raw), segments - 1);
    const f = raw - seg;
    const p0 = padded[seg];
    const p1 = padded[seg + 1];
    const p2 = padded[seg + 2];
    const p3 = padded[seg + 3];
    const f2 = f * f;
    const f3 = f2 * f;
    const x = 0.5 * (2 * p1.x + (-p0.x + p2.x) * f + (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * f2 + (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * f3);
    const z = 0.5 * (2 * p1.z + (-p0.z + p2.z) * f + (2 * p0.z - 5 * p1.z + 4 * p2.z - p3.z) * f2 + (-p0.z + 3 * p1.z - 3 * p2.z + p3.z) * f3);
    pts.push({ x, z, t });
  }
  return pts;
})();

export function streamHeight(t) {
  return STREAM.startY + (STREAM.endY - STREAM.startY) * smoothstep(0, 1, t);
}

// Width of the water surface at a point along the stream. The mouth flares
// where it leaves the pond and the channel necks a little at the brink, so
// every system (bed carve, banks, stones, water mesh) uses the same number.
export function streamWidth(t) {
  const clamped = clamp(t, 0, 1);
  // The outlet narrows a touch as it leaves the pond, then settles to its
  // full width. No flared apron spilling over the lake.
  const mouth = 0.9 + 0.1 * smoothstep(0, 0.1, clamped);
  return STREAM.width * mouth * (0.95 + 0.05 * Math.sin(clamped * Math.PI * 2) + 0.035 * Math.sin(clamped * 29 + 1.2));
}

export function closestStreamPoint(x, z) {
  let best = { dist: Infinity, t: 0, x: 0, z: 0 };
  for (let i = 0; i < STREAM_POINTS.length - 1; i++) {
    const a = STREAM_POINTS[i];
    const b = STREAM_POINTS[i + 1];
    const vx = b.x - a.x;
    const vz = b.z - a.z;
    const len2 = vx * vx + vz * vz || 1;
    const tSeg = clamp(((x - a.x) * vx + (z - a.z) * vz) / len2, 0, 1);
    const cx = a.x + vx * tSeg;
    const cz = a.z + vz * tSeg;
    const dist = Math.hypot(x - cx, z - cz);
    if (dist < best.dist) {
      best = { dist, t: a.t + (b.t - a.t) * tSeg, x: cx, z: cz };
    }
  }
  return best;
}

export function pondDistance(x, z) {
  return Math.hypot(x - POND.x, z - POND.z);
}

export function isWater(x, z) {
  const stream = closestStreamPoint(x, z);
  return pondDistance(x, z) < POND.radius + 0.08 || stream.dist < streamWidth(stream.t) * 0.55;
}

export function isVillageLawn(x, z, margin = 0) {
  return Math.hypot(x - VILLAGE.x, z - VILLAGE.z) < VILLAGE.radius + margin;
}

export function angleToWaterfall() {
  return Math.atan2(WATERFALL_TOP.z, WATERFALL_TOP.x);
}

export function pathPoint(t) {
  // Simple polyline sample used for stepping stones.
  const path = PATHS.main;
  const totalSegments = path.length - 1;
  const scaled = clamp(t, 0, 1) * totalSegments;
  const idx = Math.min(Math.floor(scaled), totalSegments - 1);
  const local = scaled - idx;
  const a = path[idx];
  const b = path[idx + 1];
  return { x: a.x + (b.x - a.x) * local, z: a.z + (b.z - a.z) * local };
}

export const WEATHERS = {
  sunny: { label: 'Sunny', blurb: 'Clear skies and a soft breeze.' },
  rainy: { label: 'Rainy', blurb: 'A gentle rain settles in.' },
  snowy: { label: 'Snowy', blurb: 'Quiet snow drifts over the hills.' },
  stormy: { label: 'Stormy', blurb: 'Thunder rolls across the island.' },
};

export const windPhase = (time) => Math.sin(time * 0.7) * 0.5 + Math.sin(time * 1.7 + 2.1) * 0.5;

export const TAU_CONST = TAU;
