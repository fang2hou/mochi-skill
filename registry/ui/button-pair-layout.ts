export interface PairSizes {
  readonly row: number;
  readonly gap: number;
  // A button that shows only its arrow, as narrow as it gets.
  readonly bare: number;
  // The longer of the two texts, with its distance from the arrow.
  readonly text: number;
}

// Both texts, only the arrows until one is pointed at, or one button above the other.
export type PairForm = "wide" | "narrow" | "stacked";

export type PairSide = "first" | "second";

// How much of the row the button pointed at takes, unless its text needs more.
const grownShare = 0.62;

const room = ({ row, gap }: PairSizes) => row - gap;

export function pairForm(sizes: PairSizes, canHover: boolean): PairForm {
  const full = sizes.bare + sizes.text;
  if (room(sizes) >= full * 2) return "wide";
  return canHover && room(sizes) >= full + sizes.bare ? "narrow" : "stacked";
}

function grownWidth(sizes: PairSizes): number {
  const wanted = Math.max(sizes.bare + sizes.text, room(sizes) * grownShare);
  return Math.min(wanted, room(sizes) - sizes.bare);
}

// The width of the first button. The second takes the rest, so the outer edges of the row never move.
export function firstWidth(
  sizes: PairSizes,
  grown: PairSide | undefined,
): number {
  if (grown === undefined) return room(sizes) / 2;
  return grown === "first"
    ? grownWidth(sizes)
    : room(sizes) - grownWidth(sizes);
}

// How far a button has opened, from 0 at an equal share to 1 when its text has its full room.
export function opened(
  sizes: PairSizes,
  first: number,
  side: PairSide,
): number {
  const half = room(sizes) / 2;
  const width = side === "first" ? first : room(sizes) - first;
  const way = grownWidth(sizes) - half;
  return way <= 0 ? 0 : Math.min(1, Math.max(0, (width - half) / way));
}
