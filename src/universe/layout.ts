/**
 * Stable docking places for the ships of the universe. The station stands in the middle; every app is a ship docked on
 * one ring around it. A ship keeps its slot for good (known slugs are fixed, others take a free slot from their slug).
 */

export const DOCK_RADIUS = 9.2;
export const SLOT_COUNT = 8;
/** The dock ring is stretched sideways so labels of neighbouring ships never meet on a wide screen. */
export const RING_STRETCH: [number, number] = [1.5, 0.88];
export const STATION_FIT = 6.4;
export const SHIP_FIT = 3.1;

/** Fixed slots (0..7, clockwise seen from above, starting at the front-left) so labels never meet. */
const SLOTS: Record<string, number> = {
  hub: 1,
  design: 2,
  marketing: 3,
  intake: 5,
  mediastudio: 6,
  mobile: 7,
  academy: 0,
};

export interface ShipPlace {
  slug: string;
  /** x, y, z in world units. */
  position: [number, number, number];
  /** Angle around the station, radians. */
  angle: number;
  size: number;
}

export function hashOf(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return h >>> 0;
}

export function layoutShips(apps: readonly { slug: string }[]): Map<string, ShipPlace> {
  const out = new Map<string, ShipPlace>();
  const taken = new Set<number>(Object.values(SLOTS));
  const place = (slug: string, slot: number) => {
    const angle = (slot / SLOT_COUNT) * Math.PI * 2 + Math.PI / SLOT_COUNT + 0.4;
    // alternate the height a little so neighbours never line up on screen
    const y = slot % 2 === 0 ? 0.7 : -0.5;
    out.set(slug, { slug, angle, size: SHIP_FIT, position: [Math.cos(angle) * DOCK_RADIUS * RING_STRETCH[0], y, Math.sin(angle) * DOCK_RADIUS * RING_STRETCH[1]] });
  };
  for (const slug of [...apps.map((a) => a.slug)].sort()) {
    const fixed = SLOTS[slug];
    if (fixed !== undefined) {
      place(slug, fixed);
      continue;
    }
    let slot = hashOf(slug) % SLOT_COUNT;
    for (let i = 0; i < SLOT_COUNT && taken.has(slot); i++) slot = (slot + 1) % SLOT_COUNT;
    taken.add(slot);
    place(slug, slot);
  }
  return out;
}
