/**
 * Stable places for the worlds of the universe view. A world keeps its place for good: it comes from the app's slug
 * (the registry has no sort column to read), so adding or removing another app never moves it, except when two slugs
 * land on the same slot (the later one in alphabetical order then takes the next free slot).
 */

export const ORBITS = [7.2, 10.4, 13.6] as const;
const PER_RING = 6;
/** Life is private per person: it sits alone, far out, on its own orbit. */
const LIFE = { orbit: 21, angle: -2.55, elevation: 2.6 } as const;
/** Planet looks in the ported planet shader (0 lattice, 1 banded, 2 swirl, 3 stripes, 4 molten, 5 continents). */
const STYLES = 6;

export interface WorldPlace {
  slug: string;
  orbit: number;
  angle: number;
  elevation: number;
  size: number;
  style: number;
  ring: boolean;
  /** x, y, z in world units. */
  position: [number, number, number];
  apart: boolean;
}

export function hashOf(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return h >>> 0;
}

function at(orbit: number, angle: number, elevation: number): [number, number, number] {
  return [Math.cos(angle) * orbit, elevation, Math.sin(angle) * orbit];
}

export function layoutWorlds(apps: readonly { slug: string }[]): Map<string, WorldPlace> {
  const out = new Map<string, WorldPlace>();
  const taken = new Set<number>();
  const slots = ORBITS.length * PER_RING;
  const slugs = [...apps.map((a) => a.slug)].sort();
  for (const slug of slugs) {
    const h = hashOf(slug);
    const style = (h >>> 5) % STYLES;
    const size = 1.05 + (((h >>> 9) % 5) / 4) * 0.5;
    if (slug === 'life') {
      out.set(slug, { slug, ...LIFE, size: 1.2, style: 5, ring: false, position: at(LIFE.orbit, LIFE.angle, LIFE.elevation), apart: true });
      continue;
    }
    let slot = h % slots;
    for (let i = 0; i < slots && taken.has(slot); i++) slot = (slot + 1) % slots;
    taken.add(slot);
    const ringIx = slot % ORBITS.length;
    const index = Math.floor(slot / ORBITS.length);
    // Each orbit is turned a little so neighbours on different orbits never line up.
    const angle = (index / PER_RING) * Math.PI * 2 + ringIx * 0.52 + 0.3;
    const elevation = (((h >>> 13) % 9) - 4) * 0.28;
    const orbit = ORBITS[ringIx] ?? ORBITS[0];
    out.set(slug, { slug, orbit, angle, elevation, size, style, ring: (h >>> 17) % 3 === 0, position: at(orbit, angle, elevation), apart: false });
  }
  return out;
}
