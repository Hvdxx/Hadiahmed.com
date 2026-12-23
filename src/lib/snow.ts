/** Width of one column of settled snow, in pixels */
export const BIN = 4;
/** Snow keeps this far in from a card's sides, clear of its rounded corners */
export const INSET = 12;
/** How many columns the pile takes to rise from nothing at each end */
const TAPER = 4;

/** Resize a pile's columns to a card's current width, keeping the snow already there. */
export function fitBins(h: number[], width: number): number[] {
  const n = Math.ceil(width / BIN) + 1;
  if (h.length === n) return h;
  return h.length > n ? h.slice(0, n) : h.concat(new Array(n - h.length).fill(0));
}

/** The top edge of a pile as [x, y] points, inside the card and tapering to the card's top at both ends. */
export function pileOutline(left: number, right: number, top: number, h: number[]): [number, number][] {
  const a = left + INSET, b = right - INSET;
  if (b - a < BIN * 2) return [];
  const pts: [number, number][] = [[a, top]];
  for (let i = 0; i < h.length; i++) {
    const x = left + i * BIN;
    if (x <= a || x >= b) continue;
    const ends = Math.min(x - a, b - x) / (BIN * TAPER);
    pts.push([x, top - h[i] * Math.min(1, ends)]);
  }
  pts.push([b, top]);
  return pts;
}
