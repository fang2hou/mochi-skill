import { still } from "./glide";

// Beside the chosen item so much of its neighbour stays in view that the row is seen to go on.
const peekPx = 36;
// So far from the edge the letters of an item are clear of the fade.
const clearPx = 16;

export interface SegmentPlace {
  readonly start: number;
  readonly width: number;
}

// Equally wide where there is room. With less, the shorter names give up of theirs first; with too little for all
// names, each has what it needs and the row goes beyond its room.
export function segmentPlaces(
  widths: readonly number[],
  gap: number,
  room: number,
): readonly SegmentPlace[] {
  let left = room - gap * (widths.length - 1);
  let share = 0;
  const longestFirst = [...widths].sort((one, other) => other - one);
  for (const [index, width] of longestFirst.entries()) {
    share = Math.max(0, left / (widths.length - index));
    if (width <= share) break;
    left -= width;
  }
  let start = 0;
  return widths.map((own) => {
    const width = Math.max(own, share);
    const place = { start, width };
    start += width + gap;
    return place;
  });
}

const lengthOf = (value: string) => Number.parseFloat(value) || 0;

// The columns of the row may shrink to nothing, or Safari would make it as wide as its names in a parent that is sized by
// its content. So where they are too narrow, each item gets its place as a share of its column: a share counts for
// nothing where the width of the row is worked out.
export function fitSegments(
  track: HTMLElement,
  items: readonly HTMLElement[],
): void {
  if (!track.classList.contains("ui-segmented") || track.clientWidth === 0)
    return;
  track.setAttribute("data-measuring", "");
  const widths = items.map((item) => lengthOf(getComputedStyle(item).width));
  track.removeAttribute("data-measuring");
  const style = getComputedStyle(track);
  const gap = lengthOf(style.columnGap);
  const room = lengthOf(style.width) - 2 * lengthOf(style.borderLeftWidth);
  const column = Math.max(0, (room - gap * (items.length - 1)) / items.length);
  const tight = column > 0 && widths.some((width) => width > column + 0.1);
  const places = segmentPlaces(widths, gap, room);
  const last = places.at(-1);
  const hidden = last === undefined ? 0 : last.start + last.width - room;
  track.toggleAttribute("data-tight", tight);
  track.toggleAttribute("data-overflowing", tight && hidden > 1);
  // A bundler may turn `:dir()` into a list of languages, so the row says itself which way it runs.
  track.toggleAttribute("data-reversed", style.direction === "rtl");
  track.style.setProperty("--segments-hidden", `${Math.max(0, hidden)}px`);
  if (!tight) return;
  const shareOf = (length: number) => `${(length / column) * 100}%`;
  for (const [index, item] of items.entries()) {
    const { start = 0, width = 0 } = places[index] ?? {};
    const shift = start - index * (column + gap);
    item.style.setProperty("--segment-shift", shareOf(shift));
    item.style.setProperty("--segment-width", shareOf(width));
  }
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
