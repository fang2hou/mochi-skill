// In pixels, or as a share of the room.
export type PanelSize = number | `${number}%`;

export interface PanelWish {
  // Without one it takes what the others leave.
  readonly size: PanelSize | undefined;
  // How much of what is left goes to it, beside others without a size.
  readonly weight: number;
  readonly min: PanelSize;
  readonly max: PanelSize | undefined;
  readonly folded: boolean;
  // In pixels, how large it is once folded: nothing, or a rail of icons.
  readonly foldsTo: number;
}

export const pixelsOf = (size: PanelSize, room: number): number =>
  typeof size === "number" ? size : (Number.parseFloat(size) / 100) * room;

const sum = (numbers: readonly number[]) =>
  numbers.reduce((whole, each) => whole + each, 0);

const clamp = (value: number, least: number, most: number) =>
  Math.min(Math.max(value, least), most);

interface Bounds {
  readonly least: number;
  readonly most: number;
}

export function boundsOf(
  { min, max }: Pick<PanelWish, "min" | "max">,
  room: number,
): Bounds {
  const least = pixelsOf(min, room);
  return {
    least,
    most:
      max === undefined
        ? Number.POSITIVE_INFINITY
        : Math.max(least, pixelsOf(max, room)),
  };
}

// The panels that take up what is left: those without a size, else those with a share, else the last one.
function takersOf(wishes: readonly PanelWish[]): readonly number[] {
  const open = wishes.flatMap(({ folded }, index) => (folded ? [] : [index]));
  const free = open.filter((index) => wishes[index]?.size === undefined);
  if (free.length > 0) return free;
  const shares = open.filter(
    (index) => typeof wishes[index]?.size === "string",
  );
  return shares.length > 0 ? shares : open.slice(-1);
}

const weightOf = ({ size, weight }: PanelWish) =>
  typeof size === "string" ? Number.parseFloat(size) : weight;

// Whoever reaches a limit stays there, and the others share the rest anew.
function shareOut(
  rest: number,
  takers: readonly number[],
  weights: readonly number[],
  bounds: readonly Bounds[],
): ReadonlyMap<number, number> {
  const given = new Map<number, number>();
  let left = rest;
  let open = takers;
  while (open.length > 0) {
    const whole = sum(open.map((index) => weights[index] ?? 0));
    const wanted = open.map((index) => {
      const { least, most } = bounds[index] ?? { least: 0, most: 0 };
      const ideal = whole > 0 ? (left * (weights[index] ?? 0)) / whole : 0;
      return { index, ideal, size: clamp(ideal, least, most) };
    });
    const off = sum(wanted.map(({ ideal, size }) => size - ideal));
    const stuck = wanted.filter(({ ideal, size }) =>
      off > 0 ? size > ideal : off < 0 ? size < ideal : true,
    );
    for (const { index, size } of stuck) {
      given.set(index, size);
      left -= size;
    }
    open = open.filter((index) => !given.has(index));
  }
  return given;
}

// Where the room is less than all the least sizes, panels that fold to a size of their own do so, the first ones first.
// One that would go to nothing stays. The wishes themselves are kept for a wider window.
export function foldedIn(
  room: number,
  wishes: readonly PanelWish[],
): readonly PanelWish[] {
  const leastOf = (wish: PanelWish) =>
    wish.folded ? wish.foldsTo : boundsOf(wish, room).least;
  let fitting = wishes;
  for (const [index, wish] of wishes.entries()) {
    if (sum(fitting.map(leastOf)) <= room + 0.5) break;
    if (!wish.folded && wish.foldsTo > 0 && leastOf(wish) > wish.foldsTo)
      fitting = fitting.with(index, { ...wish, folded: true });
  }
  return fitting;
}

// How wide the panels are in this room. Their wishes stay as they are, so what a narrow window takes comes back.
export function sizesIn(
  room: number,
  wished: readonly PanelWish[],
): readonly number[] {
  const wishes = foldedIn(room, wished);
  const bounds = wishes.map((wish) =>
    wish.folded
      ? { least: wish.foldsTo, most: wish.foldsTo }
      : boundsOf(wish, room),
  );
  const takers = takersOf(wishes);
  const sizes = wishes.map(({ size, folded, foldsTo }, index) => {
    const { least, most } = bounds[index] ?? { least: 0, most: 0 };
    if (folded) return foldsTo;
    return size === undefined || takers.includes(index)
      ? 0
      : clamp(pixelsOf(size, room), least, most);
  });
  const given = shareOut(
    Math.max(room - sum(sizes), 0),
    takers,
    wishes.map(weightOf),
    bounds,
  );
  for (const [index, size] of given) sizes[index] = size;

  const over = sum(sizes) - room;
  if (over > 0) {
    const slack = sizes.map((size, index) =>
      Math.max(size - (bounds[index]?.least ?? 0), 0),
    );
    const free = sum(slack);
    const share = free > 0 ? Math.min(over / free, 1) : 0;
    const least = sizes.map(
      (size, index) => size - (slack[index] ?? 0) * share,
    );
    const whole = sum(least);
    return whole > room ? least.map((size) => (size * room) / whole) : least;
  }
  const last = takers.at(-1);
  if (over < 0 && last !== undefined) sizes[last] = (sizes[last] ?? 0) - over;
  return sizes;
}

// The wishes after a line was drawn: the two panels beside it stay as they are now, the others keep theirs.
export function wishesAfter(
  room: number,
  wishes: readonly PanelWish[],
  drawn: ReadonlyMap<number, number | "folded">,
): readonly PanelWish[] {
  const sizes = sizesIn(room, wishes);
  const takers = takersOf(wishes);
  const whole = sum(takers.map((index) => sizes[index] ?? 0));
  const weights = sum(
    takers.flatMap((index) => {
      const wish = wishes[index];
      return wish === undefined ? [] : [weightOf(wish)];
    }),
  );
  return wishes.map((wish, index) => {
    const drawnTo = drawn.get(index);
    if (drawnTo === "folded") return { ...wish, folded: true };
    const { size } = wish;
    const isTaker = takers.includes(index);
    if (drawnTo === undefined && !(isTaker && typeof size !== "number"))
      return wish;
    // What is said beside others is said anew in pixels of now, so that it still fits the two that were drawn.
    const now =
      drawnTo ?? (weights > 0 ? (weightOf(wish) / weights) * whole : 0);
    return {
      ...wish,
      folded: false,
      weight: size === undefined ? now : wish.weight,
      size:
        typeof size === "string"
          ? (`${(now / room) * 100}%` as const)
          : size === undefined
            ? size
            : now,
    };
  });
}

// What is on either side of a line. All of it is said of the panel before the line; the one after has the rest.
export interface LineLimits {
  readonly least: number;
  readonly most: number;
  // Where the line stands when the panel before it, or the one after it, is folded.
  readonly foldsAt?: { readonly before?: number; readonly after?: number };
  // The one that is folded because there is no room for its least size, whatever the hand does.
  readonly stays?: Exclude<Folded, undefined>;
}

export type Folded = "before" | "after" | undefined;

export interface LinePlace {
  readonly size: number;
  readonly folded: Folded;
}

export const mostGiven = 7;

// A line drawn past its limit follows ever less, by a few pixels at the most.
export const give = (over: number): number =>
  Math.sign(over) *
  ((mostGiven * Math.abs(over)) / (Math.abs(over) + mostGiven * 4));

// So a hand that rests where a panel folds does not call it back at once.
const backBy = 16;

// Well below its least size, that is halfway to the size it folds to.
function foldedAt(
  wanted: number,
  { least, most, foldsAt = {}, stays }: LineLimits,
  now: Folded,
): Folded {
  if (stays !== undefined) return stays;
  const { before, after } = foldsAt;
  if (before !== undefined) {
    const middle = (before + least) / 2 + (now === "before" ? backBy : 0);
    if (wanted < middle) return "before";
  }
  if (after !== undefined) {
    const middle = (after + most) / 2 - (now === "after" ? backBy : 0);
    if (wanted > middle) return "after";
  }
  return undefined;
}

// Where the line goes when the hand is there.
export function placeOf(
  wanted: number,
  limits: LineLimits,
  now: Folded,
): LinePlace {
  const folded = foldedAt(wanted, limits, now);
  return { folded, size: restOf(wanted, limits, folded) };
}

export function restOf(
  wanted: number,
  { least, most, foldsAt = {} }: LineLimits,
  folded: Folded,
): number {
  const at = folded === undefined ? undefined : foldsAt[folded];
  return at ?? clamp(wanted, Math.min(least, most), most);
}

export interface LineSide extends Bounds {
  readonly foldsTo?: number | undefined;
}

const isTooWide = ({ least, foldsTo = 0 }: LineSide, room: number) =>
  foldsTo > 0 && least > room + 0.5;

// Which sizes a line between two panels can reach.
export function limitsBetween(
  whole: number,
  before: LineSide,
  after: LineSide,
): LineLimits {
  const least = Math.max(before.least, whole - after.most);
  const most = Math.min(before.most, whole - after.least);
  const stays = isTooWide(before, whole - after.least)
    ? "before"
    : isTooWide(after, whole - before.least)
      ? "after"
      : undefined;
  return {
    least: Math.min(least, Math.max(most, 0)),
    most: Math.max(most, 0),
    foldsAt: {
      ...(before.foldsTo !== undefined && { before: before.foldsTo }),
      ...(after.foldsTo !== undefined && { after: whole - after.foldsTo }),
    },
    ...(stays && { stays }),
  };
}
