import { describe, expect, it } from 'vitest';
import { TYPE_IDS } from './entries';
import { crystalLines, designFor, rollCrystal, RARE_CHANCE } from './snowflakes';

describe('snowflake crystals', () => {
  it('give every entry type its own common and rare shape', () => {
    const shapes = TYPE_IDS.flatMap((t) => [false, true].map((rare) => JSON.stringify(crystalLines(t, rare))));
    expect(new Set(shapes).size).toBe(TYPE_IDS.length * 2);
  });

  it('fit inside their size and are balanced around the middle', () => {
    for (const t of TYPE_IDS) for (const rare of [false, true]) {
      const lines = crystalLines(t, rare);
      expect(lines.length).toBeGreaterThan(5);
      let sx = 0, sy = 0;
      for (const [a, b, c, d] of lines) {
        expect(Math.hypot(a, b)).toBeLessThanOrEqual(1.0001);
        expect(Math.hypot(c, d)).toBeLessThanOrEqual(1.0001);
        sx += a + c; sy += b + d;
      }
      expect(Math.abs(sx)).toBeLessThan(1e-6);
      expect(Math.abs(sy)).toBeLessThan(1e-6);
    }
  });

  it('match the type being read, and mix all types elsewhere', () => {
    for (const t of TYPE_IDS) expect(designFor(t, 0.99)).toBe(t);
    expect(new Set([0, 0.3, 0.6, 0.99].map((r) => designFor(null, r)))).toEqual(new Set(TYPE_IDS));
  });

  it('are a minority of the snow, and rare ones are rarer and larger', () => {
    expect(rollCrystal(() => 0.99)).toBeNull();
    const common = rollCrystal(seq(0, 0.99))!, rare = rollCrystal(seq(0, 0))!;
    expect(common.rare).toBe(false);
    expect(rare.rare).toBe(true);
    expect(rare.size).toBeGreaterThan(common.size);
    expect(RARE_CHANCE).toBeLessThan(0.15);
  });
});

/** Returns the given numbers in order, then 0.5 forever */
function seq(...n: number[]) { return () => n.shift() ?? 0.5; }
