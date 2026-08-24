/**
 * Seeded pseudo-random number generator (Mulberry32 algorithm).
 */
export function createSeededRandom(seed: number) {
  let s = seed;
  return function () {
    s |= 0;
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function seededRandomRange(rng: () => number, min: number, max: number): number {
  return min + rng() * (max - min);
}

export interface HybridPhotoItem {
  id: number;
  // --- 1. Scattered Landscape Layout (State A: Initial View) ---
  landX: number; // percentage (5% to 95%)
  landY: number; // percentage (5% to 95%)
  landRotation: number; // degrees (-12 to +12)
  zIndex: number;

  // --- 2. 3D Globe Earth Layout (State B: Unzoom View) ---
  unitX: number; // -1 to 1
  unitY: number; // -1 to 1
  unitZ: number; // -1 to 1
  globeRotY: number; // degrees
  globeRotX: number; // degrees
}

/**
 * Generates hybrid layout data containing both:
 * 1. Dense scattered 2D photo landscape (Initial state when opening website).
 * 2. 3D Globe Earth spherical layout (Unzoomed state).
 */
export function generateHybridLayout<T extends { id: number; rotation?: number; size?: string }>(
  items: T[],
  seed = 42
): (T & HybridPhotoItem)[] {
  const rng = createSeededRandom(seed);
  const total = items.length;

  if (total === 0) return [];

  // Grid for dense scattered landscape
  const cols = Math.ceil(Math.sqrt(total * 1.2));
  const rows = Math.ceil(total / cols);

  const cellW = 84 / cols;
  const cellH = 84 / rows;

  // Create randomized grid position permutation
  const gridPositions = Array.from({ length: total }, (_, i) => i);
  for (let i = gridPositions.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [gridPositions[i], gridPositions[j]] = [gridPositions[j], gridPositions[i]];
  }

  // Fibonacci Sphere math for 3D Globe Earth
  const phi = (1 + Math.sqrt(5)) / 2;
  const goldenAngle = 2 * Math.PI * (1 - 1 / phi);

  return items.map((item, index) => {
    // --- 1. SCATTERED LANDSCAPE COORDINATES ---
    const posIdx = gridPositions[index];
    const col = posIdx % cols;
    const row = Math.floor(posIdx / cols);

    const jitterX = seededRandomRange(rng, -cellW * 0.35, cellW * 0.35);
    const jitterY = seededRandomRange(rng, -cellH * 0.35, cellH * 0.35);

    const landX = Math.min(Math.max(8 + col * cellW + cellW / 2 + jitterX, 4), 93);
    const landY = Math.min(Math.max(8 + row * cellH + cellH / 2 + jitterY, 4), 93);

    const landRotation = item.rotation ?? Math.round(seededRandomRange(rng, -12, 12));
    const zIndex = Math.floor(seededRandomRange(rng, 1, 30));

    // --- 2. 3D GLOBE EARTH COORDINATES ---
    const unitY = 1 - (index / Math.max(total - 1, 1)) * 2;
    const radiusAtY = Math.sqrt(1 - unitY * unitY);
    const theta = index * goldenAngle;

    const unitX = Math.cos(theta) * radiusAtY;
    const unitZ = Math.sin(theta) * radiusAtY;

    const globeRotY = (theta * 180) / Math.PI;
    const globeRotX = (Math.asin(unitY) * 180) / Math.PI;

    return {
      ...item,
      landX,
      landY,
      landRotation,
      zIndex,
      unitX,
      unitY,
      unitZ,
      globeRotY,
      globeRotX
    };
  });
}
