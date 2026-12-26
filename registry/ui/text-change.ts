import { between } from "./crossing";

// How a text turns into another: which letters stay, and the way of each letter that moves, comes or goes. Nothing here
// knows the page, so that a test can follow every letter through every moment.

const segmenter = new Intl.Segmenter(undefined, { granularity: "grapheme" });

export const lettersOf = (text: string): readonly string[] =>
  Array.from(segmenter.segment(text), ({ segment }) => segment);

type Span = readonly [from: number, to: number];

export interface Gap {
  readonly old: Span;
  readonly next: Span;
  // A figure that grows comes from below, one that falls from above.
  readonly rises: boolean;
}

export interface TextChange {
  // Pairs of places, in the old text and in the new one, of a letter that both have.
  readonly kept: readonly Span[];
  readonly gaps: readonly Gap[];
}

// Beyond this many comparisons a middle is taken as a whole; it is no short text any more.
const mostPairs = 40_000;

interface Block {
  readonly old: number;
  readonly next: number;
  readonly length: number;
}

// The longest run both have. One in the same place always counts; another only where it is the better part of the
// shorter side, so that no chance letter flies across a word.
function commonBlock(
  old: readonly string[],
  next: readonly string[],
): Block | undefined {
  if (old.length * next.length > mostPairs) return undefined;
  const least = Math.max(3, Math.min(old.length, next.length) / 2);
  let best: Block | undefined;
  let above: readonly number[] = [];
  for (let at = 0; at < old.length; at++) {
    const row = next.map((letter, to) =>
      letter === old[at] ? (to === 0 ? 0 : (above[to - 1] ?? 0)) + 1 : 0,
    );
    for (const [to, length] of row.entries())
      if (length > (best?.length ?? 0) && (at === to || length >= least))
        best = { old: at - length + 1, next: to - length + 1, length };
    above = row;
  }
  return best;
}

const ofFigure = /^[\d.,]$/;

// The whole figure around a place, of which perhaps only one digit has changed.
function figureAt(letters: readonly string[], [from, to]: Span): number {
  const isPart = (at: number) => ofFigure.test(letters[at] ?? "");
  let start = from;
  let end = to;
  while (isPart(start - 1)) start--;
  while (isPart(end)) end++;
  return Number.parseFloat(
    letters.slice(start, end).join("").replaceAll(",", ""),
  );
}

export function textChange(
  old: readonly string[],
  next: readonly string[],
): TextChange {
  const kept: Span[] = [];
  const gaps: Gap[] = [];
  const compare = ([a, b]: Span, [c, d]: Span) => {
    let start = 0;
    while (a + start < b && c + start < d && old[a + start] === next[c + start])
      kept.push([a + start, c + start++]);
    let end = 0;
    while (
      b - end > a + start &&
      d - end > c + start &&
      old[b - end - 1] === next[d - end - 1]
    )
      end++;
    // A full stop or a last digit alone would fly far behind what changes before it.
    const oldRest = b - a - start - end;
    const nextRest = d - c - start - end;
    if (oldRest !== nextRest && end < Math.max(oldRest, nextRest) / 4) end = 0;
    const oldSpan: Span = [a + start, b - end];
    const nextSpan: Span = [c + start, d - end];
    const block = commonBlock(old.slice(...oldSpan), next.slice(...nextSpan));
    if (block !== undefined) {
      const at = oldSpan[0] + block.old;
      const to = nextSpan[0] + block.next;
      compare([oldSpan[0], at], [nextSpan[0], to]);
      for (let step = 0; step < block.length; step++)
        kept.push([at + step, to + step]);
      compare(
        [at + block.length, oldSpan[1]],
        [to + block.length, nextSpan[1]],
      );
    } else if (oldSpan[0] < oldSpan[1] || nextSpan[0] < nextSpan[1])
      gaps.push({
        old: oldSpan,
        next: nextSpan,
        rises: !(figureAt(next, nextSpan) < figureAt(old, oldSpan)),
      });
    for (let step = end; step > 0; step--) kept.push([b - step, d - step]);
  };
  compare([0, old.length], [0, next.length]);
  return { kept, gaps };
}

export interface Spot {
  readonly x: number;
  readonly y: number;
  readonly ink: number;
}

export interface Letter {
  readonly text: string;
  readonly width: number;
  readonly height: number;
  readonly from: Spot;
  readonly to: Spot;
}

// A text on its way, or at rest where every letter is where it goes.
export interface Passage {
  readonly letters: readonly Letter[];
  readonly leaving: readonly Letter[];
}

// The old and the new letter part by this share of their height, so that the two are not read as one.
const parting = 0.3;

export function seenAt(share: number, { letters, leaving }: Passage): Passage {
  const see = (letter: Letter): Letter => {
    const { from, to } = letter;
    const spot = {
      x: between(from.x, to.x, share),
      y: between(from.y, to.y, share),
      ink: between(from.ink, to.ink, share),
    };
    return { ...letter, from: spot, to: spot };
  };
  return {
    letters: letters.map(see),
    leaving: leaving.map(see).filter(({ to }) => to.ink > 0),
  };
}

const isStill = ({ from, to }: Letter) =>
  from.ink === 1 &&
  to.ink === 1 &&
  Math.abs(from.x - to.x) < 0.05 &&
  Math.abs(from.y - to.y) < 0.05;

export const moves = (letter: Letter): boolean => !isStill(letter);

// Goes on from what is seen: a letter that is going and is wanted again turns round, and whatever one letter of a place
// loses in ink another one gains in the same moment, so the place is never empty.
export function passageTo(seen: Passage, next: readonly Letter[]): Passage {
  const { kept, gaps } = textChange(
    seen.letters.map(({ text }) => text),
    next.map(({ text }) => text),
  );
  const letters = [...next];
  const leaving = seen.leaving.map((letter) => ({
    ...letter,
    to: { ...letter.to, ink: 0 },
  }));
  const goes = (letter: Letter, way: number) =>
    leaving.push({
      ...letter,
      from: letter.to,
      to: {
        x: letter.to.x,
        y: letter.to.y - way * parting * letter.height,
        ink: 0,
      },
    });
  const comes = (at: number, way: number) => {
    const letter = next[at];
    if (letter === undefined) return;
    const turned = leaving.findIndex(
      ({ text, from }) =>
        text === letter.text &&
        from.ink < 1 &&
        Math.hypot(from.x - letter.to.x, from.y - letter.to.y) < letter.height,
    );
    const [back] = turned < 0 ? [] : leaving.splice(turned, 1);
    letters[at] = {
      ...letter,
      from: back?.from ?? {
        x: letter.to.x,
        y: letter.to.y + way * parting * letter.height,
        ink: 0,
      },
    };
  };
  for (const [old, at] of kept) {
    const was = seen.letters[old];
    const letter = next[at];
    if (was === undefined || letter === undefined) continue;
    // In another line it goes and comes; nothing flies across the text.
    if (Math.abs(was.to.y - letter.to.y) > letter.height / 2) {
      goes(was, 1);
      comes(at, 1);
    } else letters[at] = { ...letter, from: was.to };
  }
  for (const { old, next: span, rises } of gaps) {
    const way = rises ? 1 : -1;
    for (const letter of seen.letters.slice(...old)) goes(letter, way);
    for (let at = span[0]; at < span[1]; at++) comes(at, way);
  }
  return { letters, leaving };
}
