import { describe, expect, it } from "vitest";
import { interval } from "./interval";
import { population, solve } from "./model";

describe("Comparación dentro del intervalo observado", () => {
  const cases = [
    [100, 200], [100, 50], [1e-100, 1e100],
    [1e100, 1e-100], [1, 1 + Number.EPSILON],
  ];
  for (const [a, b] of cases) {
    it(`respeta ambas medidas, la convexidad y la media geométrica de ${a} a ${b}`, () => {
      const model = solve(
        { p0: String(a), p1: String(b), t1: "5", unit: "h" },
        a < b ? "growth" : "decay",
      ).model!;
      expect(interval(model, 0).exponential).toBe(a);
      expect(interval(model, 100).exponential).toBe(b);
      const mid = interval(model, 50);
      expect(mid.time).toBe(2.5);
      expect(mid.exponential / Math.sqrt(a * b)).toBeCloseTo(1, 11);
      expect(mid.linear / ((a + b) / 2)).toBeCloseTo(1, 12);
      for (let t = 0; t <= 100; t++) {
        const sample = interval(model, t);
        expect(sample.level).toBeGreaterThanOrEqual(0);
        expect(sample.level).toBeLessThanOrEqual(sample.linearLevel + 1e-13);
        expect(sample.exponential / population(model, sample.time)).toBeCloseTo(1, 10);
      }
      for (const t of [-1, 101, NaN, Infinity]) {
        expect(() => interval(model, t)).toThrow(RangeError);
      }
    });
  }
});
