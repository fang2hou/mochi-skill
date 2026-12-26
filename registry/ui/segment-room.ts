import { still } from "./glide";
import type { Step } from "./together";

// Lies in the track of `segmented`, holds the thumb and the items, and is what scrolls.
export const segmentRowClass = "ui-segmented__row";

// Beside the chosen item so much of its neighbour stays in view that the row is seen to go on.
const peekPx = 36;
// So far from the edge the letters of an item are clear of the fade.
const clearPx = 16;

// So much room an item keeps at each side of its letters, and between its mark and its name.
const leastPadding = 8;
const leastGap = 4;
// Of the item at the edge of a row that scrolls so much is seen at least, and half of it at most.
const leastSeenPx = 20;
// The browser rounds the width of a row that is sized by its names.
const roundingPx = 1;

export interface SegmentName {
  // As wide as the item would like to be.
  readonly width: number;
  // At one side of its letters.
  readonly padding: number;
  // Between its mark, its name and its count, all of them together.
  readonly gaps: number;
  readonly gapCount: number;
}

export interface SegmentPlace {
  readonly start: number;
  readonly width: number;
  // How much of all its gaps the item has given up.
  readonly closer: number;
}

export interface SegmentFit {
  readonly places: readonly SegmentPlace[];
  readonly scrolls: boolean;
}

const sum = (values: readonly number[]) =>
  values.reduce((all, value) => all + value, 0);

// Every item gives up the same share of what it can spare.
function shareToGive(spare: readonly number[], lacking: number): number {
  const all = sum(spare);
  return all > 0 ? Math.min(Math.max(lacking / all, 0), 1) : 0;
}

// Equally wide where there is room; with less, the shorter names give up of theirs first.
function sharedWidths(widths: readonly number[], room: number): number[] {
  let left = room;
  let share = 0;
  const longestFirst = [...widths].sort((one, other) => other - one);
  for (const [index, width] of longestFirst.entries()) {
    share = Math.max(0, left / (widths.length - index));
    if (width <= share) break;
    left -= width;
  }
  return widths.map((width) => Math.max(width, share));
}

// How much wider each item has to be, or narrower by what it can spare, for the edge of the row to cut one of them in
// its first half: the least change that does it.
function changeToScroll(
  widths: readonly number[],
  spare: number,
  gap: number,
  room: number,
): number {
  let start = 0;
  let change = Number.POSITIVE_INFINITY;
  for (const [index, width] of widths.entries()) {
    const seen = room - start;
    const least = Math.max((seen - width / 2) / (index + 0.5), -spare);
    const most = (seen - leastSeenPx) / index;
    if (index > 0 && least <= most) {
      const own = Math.min(Math.max(0, least), most);
      if (Math.abs(own) < Math.abs(change)) change = own;
    }
    start += width + gap;
  }
  return Number.isFinite(change) ? change : 0;
}

// The same names in the same room always get the same places, whatever the row was before. A row that lacks a little
// takes it from the room beside the letters and then from that between mark and name. One that lacks more scrolls, and
// shows it: the edge cuts an item, and never by a few pixels alone.
export function fitNames(
  names: readonly SegmentName[],
  gap: number,
  room: number,
): SegmentFit {
  const free = room - gap * (names.length - 1);
  const natural = names.map(({ width }) => width);
  const beside = names.map(
    ({ padding }) => 2 * Math.max(0, padding - leastPadding),
  );
  const between = names.map(({ gaps, gapCount }) =>
    Math.max(0, gaps - gapCount * leastGap),
  );
  const lacking = sum(natural) - free;
  const scrolls = lacking > sum(beside) + sum(between) + roundingPx;
  const narrower = scrolls ? 0 : shareToGive(beside, lacking);
  const closer = scrolls ? 0 : shareToGive(between, lacking - sum(beside));
  const change = scrolls
    ? changeToScroll(natural, Math.min(...beside), gap, room)
    : 0;
  const own = names.map(
    ({ width }, index) =>
      width +
      change -
      narrower * (beside[index] ?? 0) -
      closer * (between[index] ?? 0),
  );
  // Within the rounding a hair may still be lacking; without it the last item would stand over the edge.
  const hair = scrolls ? 0 : Math.max(0, sum(own) - free) / names.length;
  const widths = scrolls
    ? own
    : sharedWidths(
        own.map((width) => width - hair),
        free,
      );
  let start = 0;
  const places = widths.map((width, index) => {
    const place = { start, width, closer: closer * (between[index] ?? 0) };
    start += width + gap;
    return place;
  });
  return { places, scrolls };
}

const lengthOf = (value: string) => Number.parseFloat(value) || 0;

type NameRoom = Omit<SegmentName, "width">;

// All that the sheet says of an item. What it gave up of its gaps is not in them.
function roomOf(item: HTMLElement, closer: number): NameRoom {
  const style = getComputedStyle(item);
  const shown = [...item.children].filter(
    (child) => child.getClientRects().length > 0,
  );
  const gapCount = Math.max(0, shown.length - 1);
  return {
    padding: Math.min(
      lengthOf(style.paddingLeft),
      lengthOf(style.paddingRight),
    ),
    gaps: (lengthOf(style.columnGap) + closer) * gapCount,
    gapCount,
  };
}

const isSameRoom = (one: NameRoom, other: NameRoom | undefined) =>
  other !== undefined &&
  one.gapCount === other.gapCount &&
  Math.abs(one.padding - other.padding) < 0.01 &&
  Math.abs(one.gaps - other.gaps) < 0.1;

function write(element: HTMLElement, name: string, value: string) {
  if (element.style.getPropertyValue(name) !== value)
    element.style.setProperty(name, value);
}

export interface FittedSegment {
  readonly start: number;
  readonly end: number;
  // So wide are its letters, in the middle of it.
  readonly letters: number;
}

export type SegmentsFitted = (
  places?: readonly FittedSegment[],
) => Step | undefined;

export interface SegmentRow {
  // Gives the items their room and goes on with `next`. Names that are as they were are not measured again, which takes
  // two layouts of the page. In a row that runs to the right `next` is told at once where the items are then.
  readonly fit: (
    items: readonly HTMLElement[],
    isRenamed: boolean,
    next: SegmentsFitted,
  ) => Step;
}

// The track says how wide it would like to be by a length that comes from the names alone, so whatever the items get, the
// room for them stays the same and one pass is enough.
export function segmentRow(row: HTMLElement): SegmentRow {
  const names = new Map<HTMLElement, SegmentName>();
  const closerBy = new Map<HTMLElement, number>();
  let height = 0;

  const isKnown = (items: readonly HTMLElement[]) =>
    items.length === names.size &&
    row.clientHeight === height &&
    items.every((item) =>
      isSameRoom(roomOf(item, closerBy.get(item) ?? 0), names.get(item)),
    );

  const share =
    (
      items: readonly HTMLElement[],
      isRenamed: boolean,
      next: SegmentsFitted,
    ): Step =>
    () => {
      const style = getComputedStyle(row);
      const all = items.flatMap((item) => names.get(item) ?? []);
      const { places, scrolls } = fitNames(
        all,
        lengthOf(style.columnGap),
        lengthOf(style.width),
      );
      const isReversed = style.direction === "rtl";
      return () => {
        row.toggleAttribute("data-overflowing", scrolls);
        // A bundler may turn `:dir()` into a list of languages, so the row says itself which way it runs.
        row.toggleAttribute("data-reversed", isReversed);
        for (const [index, item] of items.entries()) {
          const { width = 0, closer = 0 } = places[index] ?? {};
          const each = closer / Math.max(all[index]?.gapCount ?? 0, 1);
          closerBy.set(item, each);
          write(item, "--segment-width", `${width}px`);
          write(item, "--segment-closer", `${each}px`);
        }
        if (isRenamed || isReversed) return () => next();
        return next(
          places.map(({ start, width, closer }, index) => {
            const { width: natural = 0, padding = 0 } = all[index] ?? {};
            const letters = natural - 2 * padding - closer;
            return { start, end: start + width, letters };
          }),
        );
      };
    };

  const measured =
    (
      track: HTMLElement,
      items: readonly HTMLElement[],
      next: SegmentsFitted,
    ): Step =>
    () => {
      track.toggleAttribute("data-fitted", true);
      row.setAttribute("data-measuring", "");
      return () => {
        names.clear();
        height = row.clientHeight;
        for (const item of items)
          names.set(item, {
            width: lengthOf(getComputedStyle(item).width),
            ...roomOf(item, 0),
          });
        const gap = lengthOf(getComputedStyle(row).columnGap);
        return () => {
          row.removeAttribute("data-measuring");
          const widest = Math.max(
            ...[...names.values()].map(({ width }) => width),
          );
          const wish = widest * names.size + gap * (names.size - 1);
          write(track, "--segments-wish", `${wish}px`);
          return share(items, true, next);
        };
      };
    };

  return {
    fit: (items, isRenamed, next) => () => {
      const track = row.parentElement;
      if (
        track === null ||
        !row.classList.contains(segmentRowClass) ||
        row.clientWidth === 0 ||
        items.length === 0
      )
        return next();
      return !isRenamed && isKnown(items)
        ? share(items, false, next)()
        : measured(track, items, next);
    },
  };
}

// Where the row scrolls to. An item that can be read stays under the finger that has pressed it.
export function scrollToSegment(
  { start, end }: { readonly start: number; readonly end: number },
  at: number,
  room: number,
  hidden: number,
): number {
  const startIsClear = at <= 0 || start - at >= clearPx;
  const endIsClear = at >= hidden || at + room - end >= clearPx;
  if (startIsClear && endIsClear && start >= at && end <= at + room) return at;
  const left = Math.min(Math.max(at, end + peekPx - room), start - peekPx);
  return Math.min(Math.max(0, left), Math.max(0, hidden));
}

export function showSegment(
  track: HTMLElement,
  place: { readonly start: number; readonly end: number },
  glides: boolean,
): void {
  if (!track.hasAttribute("data-overflowing")) return;
  const { scrollLeft, clientWidth, scrollWidth } = track;
  const hidden = scrollWidth - clientWidth;
  const left = scrollToSegment(place, scrollLeft, clientWidth, hidden);
  if (left === scrollLeft) return;
  const behavior = glides && !still() ? "smooth" : "instant";
  track.scrollTo({ left, behavior });
}
