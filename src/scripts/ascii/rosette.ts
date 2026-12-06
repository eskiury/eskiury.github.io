const RAMP = ' .:+*#';

/** Eight-petalled azulejo flower. Takes a point in radii from the centre, returns 0 to 1. */
export function petals(x: number, y: number, turn = 0): number {
  const d = Math.hypot(x, y);
  const petal = 0.45 + 0.55 * Math.abs(Math.cos((Math.atan2(y, x) + turn) * 4));
  if (d < 0.14) return 1;
  if (d > petal) return 0;
  return 0.25 + 0.75 * Math.abs(Math.sin((d / petal) * Math.PI * 1.5));
}

export function glyph(value: number): string {
  return RAMP[Math.round(Math.min(1, Math.max(0, value)) * (RAMP.length - 1))];
}

/** The flower as lines of text, for a font with 0.6em advance. */
export function rosette(turn = 0, cols = 29, rows = 17): string {
  return Array.from({ length: rows }, (_, r) => Array.from({ length: cols }, (_, c) => {
    const x = ((c - (cols - 1) / 2) * 0.6) / (rows / 2);
    const y = (r - (rows - 1) / 2) / (rows / 2);
    return glyph(petals(x, y, turn));
  }).join('')).join('\n');
}
