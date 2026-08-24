/**
 * Linear interpolation function
 */
export function lerp(start: number, end: number, factor: number): number {
  return start + (end - start) * factor;
}

/**
 * Calculates Euclidean distance between two 2D points
 */
export function getDistance(x1: number, y1: number, x2: number, y2: number): number {
  const dx = x2 - x1;
  const dy = y2 - y1;
  return Math.sqrt(dx * dx + dy * dy);
}

/**
 * Clamps a number between min and max bounds
 */
export function clamp(val: number, min: number, max: number): number {
  return Math.min(Math.max(val, min), max);
}

/**
 * Depth movement multiplier map
 * depth 1 -> 0.25 (moves least / furthest back)
 * depth 2 -> 0.45
 * depth 3 -> 0.75
 * depth 4 -> 1.00
 * depth 5 -> 1.35 (moves most / closest front)
 */
export function getDepthMultiplier(depth: number): number {
  switch (depth) {
    case 1: return 0.25;
    case 2: return 0.45;
    case 3: return 0.75;
    case 4: return 1.00;
    case 5: return 1.35;
    default: return 0.75;
  }
}
