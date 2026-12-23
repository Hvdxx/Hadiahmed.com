import { TYPE_IDS, type EntryType } from './entries';

/** A straight line [x1, y1, x2, y2] in a crystal whose arms reach 1 from its middle */
export type Line = [number, number, number, number];
export interface Crystal { rare: boolean; size: number; rot: number; spin: number; roll: number }

/** How much of the snow is a real snowflake rather than a dot, and how many of those are the rare kind */
export const CRYSTAL_CHANCE = 0.18;
export const RARE_CHANCE = 0.1;

/** A pair of side branches at `at` along the arm; the other side comes from mirroring */
const branch = (at: number, len: number, angle = 60): Line => {
  const a = (angle * Math.PI) / 180;
  return [at, 0, at + len * Math.cos(a), len * Math.sin(a)];
};
/** Half of one side of a hexagon with its corner on the arm */
const hex = (r: number): Line => [r, 0, r * 0.75, (r * Math.sqrt(3)) / 4];
const ARM: Line = [0, 0, 1, 0];

/** One arm of each design: how many arms it has, and the lines that are mirrored and repeated around */
const DESIGNS: Record<EntryType, { common: [number, Line[]]; rare: [number, Line[]] }> = {
  // Personal: the classic fern-like star; rare: a twelve-armed one
  personal: {
    common: [6, [ARM, branch(0.3, 0.3), branch(0.5, 0.28), branch(0.7, 0.18)]],
    rare: [12, [ARM, branch(0.5, 0.2, 45), branch(0.72, 0.16, 45)]],
  },
  // Writing: slim needles with pen-nib tips; rare: a three-sided flake
  writing: {
    common: [6, [[0, 0, 0.72, 0], [1, 0, 0.8, 0.09], [0.8, 0.09, 0.62, 0]]],
    rare: [3, [ARM, [1, 0, 0.25, 0.433], [0.6, 0, 0.15, 0.26], branch(0.6, 0.2)]],
  },
  // Project: a hexagonal plate with traces, like a circuit; rare: a plate with a star cut into it
  project: {
    common: [6, [ARM, hex(0.55), branch(0.75, 0.2)]],
    rare: [6, [ARM, hex(0.36), hex(0.74), [0.36, 0, 0.555, 0.32], branch(0.84, 0.13)]],
  },
  // Work: sturdy arms with broad, tile-like ends; rare: tiles joined around a star
  work: {
    common: [6, [[0, 0, 0.55, 0], [0.55, 0, 0.78, 0.2], [0.78, 0.2, 1, 0]]],
    rare: [6, [ARM, hex(0.4), [0.4, 0, 0.7, 0.2], [0.7, 0.2, 1, 0], branch(0.2, 0.2)]],
  },
};

/** Every line of a type's crystal, all arms included. */
export function crystalLines(type: EntryType, rare: boolean): Line[] {
  const [arms, half] = DESIGNS[type][rare ? 'rare' : 'common'];
  const lines: Line[] = [];
  for (let i = 0; i < arms; i++) {
    const a = (i * 2 * Math.PI) / arms, c = Math.cos(a), s = Math.sin(a);
    const turn = (x: number, y: number) => [x * c - y * s, x * s + y * c];
    for (const [x1, y1, x2, y2] of half) {
      lines.push([...turn(x1, y1), ...turn(x2, y2)] as Line);
      if (y1 || y2) lines.push([...turn(x1, -y1), ...turn(x2, -y2)] as Line);
    }
  }
  return lines;
}

/** The type being read, or any of the four (picked by the flake's own roll) where types are mixed. */
export const designFor = (reading: EntryType | null, roll: number): EntryType =>
  reading ?? TYPE_IDS[Math.floor(roll * TYPE_IDS.length)];

/** Decide whether a new flake is a crystal, and what it's like. Null means a plain dot. */
export function rollCrystal(rand: () => number = Math.random): Crystal | null {
  if (rand() >= CRYSTAL_CHANCE) return null;
  const rare = rand() < RARE_CHANCE;
  return { rare, size: (rare ? 11 : 5.5) + rand() * 3.5, rot: rand() * 6.28, spin: (rand() - 0.5) * 1.2, roll: rand() };
}
