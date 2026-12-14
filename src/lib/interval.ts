import type { Model } from "./model";

// Normalize from the smaller observation up, even for a decreasing curve.
// Using expm1 avoids subtracting two nearly equal populations to draw the graph.
export function interval(model: Model, percent: number) {
  if (!Number.isFinite(percent) || percent < 0 || percent > 100) {
    throw new RangeError("El cursor debe estar entre 0 y 100.");
  }
  const { p0, p1, t1 } = model;
  const lo = Math.min(p0, p1);
  const hi = Math.max(p0, p1);
  const span = hi - lo;
  const ratio = span / lo;
  const x = (p0 < p1 ? percent : 100 - percent) / 100;
  const level = x === 0 || x === 1 ? x :
    Math.min(1, Math.expm1(x * Math.log1p(ratio)) / ratio);
  return {
    time: t1 * (percent / 100),
    exponential: x === 1 ? hi : lo + span * level,
    linear: x === 1 ? hi : lo + span * x,
    level,
    linearLevel: x,
  };
}
