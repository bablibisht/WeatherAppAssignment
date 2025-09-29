export const K15_MIN = 15 * 60 * 1000;

export function isFresh(savedAtMs: number, maxAgeMs: number = K15_MIN) {
  return Date.now() - savedAtMs < maxAgeMs;
}

export function roundCoord(n: number, precision = 2) {
  const p = Math.pow(10, precision);
  return Math.round(n * p) / p;
}
