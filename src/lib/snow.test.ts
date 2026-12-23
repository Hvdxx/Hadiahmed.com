import { describe, expect, it } from 'vitest';
import { fitBins, pileOutline, BIN, INSET } from './snow';

describe('snow piles', () => {
  it('follow a card when its width changes, keeping the snow already there', () => {
    const h = fitBins([5, 6, 7], 400);
    expect(h).toHaveLength(Math.ceil(400 / BIN) + 1);
    expect(h.slice(0, 3)).toEqual([5, 6, 7]);
    expect(fitBins(new Array(200).fill(3), 40)).toHaveLength(Math.ceil(40 / BIN) + 1);
  });

  it('stay inside the card, clear of its rounded corners, and taper to nothing at the ends', () => {
    const left = 55, right = 304, top = 42;
    const h = new Array(Math.ceil((right - left) / BIN) + 1).fill(16);
    const pts = pileOutline(left, right, top, h);
    for (const [x, y] of pts) {
      expect(x).toBeGreaterThanOrEqual(left + INSET);
      expect(x).toBeLessThanOrEqual(right - INSET);
      expect(y).toBeLessThanOrEqual(top);
    }
    expect(pts[0][1]).toBe(top);
    expect(pts[pts.length - 1][1]).toBe(top);
    expect(Math.min(...pts.map((p) => p[1]))).toBe(top - 16);
  });

  it('draws nothing on a card too narrow for snow', () => {
    expect(pileOutline(0, INSET * 2, 10, [5, 5, 5])).toEqual([]);
  });
});
