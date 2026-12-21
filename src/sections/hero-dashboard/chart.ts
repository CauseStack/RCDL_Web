/**
 * Chart helpers for the mockups (no chart library).
 *
 * WAVE is the shape every line chart in the mockups draws: points as shares of
 * the plot box, x from the first to the last grid line (0–1), y from the top
 * (0) to the bottom (1). smoothPath() turns points into a soft SVG curve.
 */
export type Point = readonly [x: number, y: number];

export const WAVE: readonly Point[] = [
  [0, 0.7],
  [0.075, 0.46],
  [0.13, 0.42],
  [0.205, 0.23],
  [0.275, 0.49],
  [0.34, 0.62],
  [0.4, 0.51],
  [0.51, 0.08],
  [0.59, 0.19],
  [0.645, 0.49],
  [0.73, 0.69],
  [0.83, 0.53],
  [0.93, 0.1],
  [1, 0.02],
];

/** Catmull-Rom spline through the points, written as cubic Bézier segments. */
export function smoothPath(points: readonly Point[]): string {
  if (points.length < 2) return '';
  const [first] = points;
  let d = `M${first[0].toFixed(1)} ${first[1].toFixed(1)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}

/** A short id that is unique per render, for SVG gradient references. */
export function uid(prefix: string): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 8)}`;
}
