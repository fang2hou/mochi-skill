// Along the way the ground takes: down a column, or along a row.
export interface Stretch {
  readonly start: number;
  readonly end: number;
}

export interface Ground extends Stretch {
  readonly moving: boolean;
  // In pixels per second.
  readonly speed: number;
}

// What is left of the way when the eye takes the ground for arrived; the spring settles for a while after that.
const shortBy = 2;
const slow = 150;

const liesUnder = (ground: Ground, place: Stretch) =>
  ground.speed <= slow &&
  ground.start - place.start <= shortBy &&
  place.end - ground.end <= shortBy;

// Which item is bold and has the ink of the ground: the chosen one, once the ground lies under it, and no other. One
// that is lit stays so while the ground settles.
export function litItem<Item>(
  lit: Item | undefined,
  chosen: (Stretch & { readonly item: Item }) | undefined,
  ground: Ground,
): Item | undefined {
  if (chosen === undefined) return undefined;
  if (chosen.item === lit) return lit;
  return !ground.moving || liesUnder(ground, chosen) ? chosen.item : undefined;
}

// Whether more than half of a place lies on the ground.
export const mostlyOn = (ground: Stretch, place: Stretch): boolean =>
  Math.min(ground.end, place.end) - Math.max(ground.start, place.start) >
  (place.end - place.start) / 2;
