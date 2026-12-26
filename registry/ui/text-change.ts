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

interface Word {
  // Two figures in one place are the same word; their digits are compared by themselves.
  readonly name: string;
  readonly isFigure: boolean;
  readonly at: number;
  readonly letters: readonly string[];
  // How much a reader sees in it. Spaces and signs of punctuation are nothing to hold on to.
  readonly weight: number;
}

const words = new Intl.Segmenter(undefined, { granularity: "word" });
const figure = /(\d(?:[\d.,]*\d)?)/;
const unread = /^[\s\p{P}]*$/u;

function wordsOf(all: readonly string[]): readonly Word[] {
  let at = 0;
  return all
    .join("")
    .split(figure)
    .flatMap((part, index) =>
      index % 2 === 1
        ? [part]
        : Array.from(words.segment(part), ({ segment }) => segment),
    )
    .map((text) => {
      const isFigure = figure.test(text);
      const letters = lettersOf(text);
      const word = {
        name: isFigure ? "0" : text,
        isFigure,
        at,
        letters,
        weight: letters.filter((letter) => !unread.test(letter)).length,
      };
      at += letters.length;
      return word;
    });
}

const weigh = (all: readonly Word[]) =>
  all.reduce((sum, { weight }) => sum + weight, 0);

type Pair = readonly [old: Word, next: Word];

// Beyond this many comparisons a middle passes as a whole; it is no short text any more.
const mostPairs = 40_000;

// The words both have in the same order, as many letters of them as there can be.
function commonWords(
  old: readonly Word[],
  next: readonly Word[],
): readonly Pair[] {
  const same = (a: number, b: number) => old[a]?.name === next[b]?.name;
  let start = 0;
  while (start < old.length && start < next.length && same(start, start))
    start++;
  let end = 0;
  while (
    end < old.length - start &&
    end < next.length - start &&
    same(old.length - end - 1, next.length - end - 1)
  )
    end++;
  const pairs: Pair[] = [];
  const join = (a: number, b: number) => {
    const [one, other] = [old[a], next[b]];
    if (one && other) pairs.push([one, other]);
  };
  for (let at = 0; at < start; at++) join(at, at);
  const oldEnd = old.length - end;
  const nextEnd = next.length - end;
  if ((oldEnd - start) * (nextEnd - start) <= mostPairs) {
    const best = Array.from({ length: oldEnd + 1 }, () =>
      Array.from({ length: nextEnd + 1 }, () => 0),
    );
    const bestAt = (a: number, b: number) => best[a]?.[b] ?? 0;
    // A little more than its letters, so that a sign between two words goes with them.
    const worth = (a: number) => (old[a]?.weight ?? 0) + 0.01;
    for (let a = oldEnd - 1; a >= start; a--)
      for (let b = nextEnd - 1; b >= start; b--) {
        const row = best[a];
        if (row !== undefined)
          row[b] = Math.max(
            bestAt(a + 1, b),
            bestAt(a, b + 1),
            same(a, b) ? bestAt(a + 1, b + 1) + worth(a) : 0,
          );
      }
    let a = start;
    let b = start;
    while (a < oldEnd && b < nextEnd)
      if (same(a, b) && bestAt(a, b) === bestAt(a + 1, b + 1) + worth(a))
        join(a++, b++);
      else if (bestAt(a, b) === bestAt(a + 1, b)) a++;
      else b++;
  }
  for (let at = end; at > 0; at--) join(old.length - at, next.length - at);
  return pairs;
}

const follows = ([old, next]: Pair, [oldAfter, nextAfter]: Pair) =>
  old.at + old.letters.length === oldAfter.at &&
  next.at + next.letters.length === nextAfter.at;

// Fewer letters than this between two changes are a particle or a chance.
const leastBetween = 3;

// What a reader sees as the same: whole words, and only where the two texts have most of theirs in common. Otherwise
// nothing is held, and the one passes over to the other as a whole.
function heldWords(
  old: readonly Word[],
  next: readonly Word[],
): readonly Pair[] {
  const runs: Pair[][] = [];
  for (const pair of commonWords(old, next)) {
    const last = runs.at(-1)?.at(-1);
    if (last !== undefined && follows(last, pair)) runs.at(-1)?.push(pair);
    else runs.push([pair]);
  }
  const held = runs.filter((run) => {
    const weight = weigh(run.map(([word]) => word));
    const isEdge =
      (run[0]?.[0] === old[0] && run[0]?.[1] === next[0]) ||
      (run.at(-1)?.[0] === old.at(-1) && run.at(-1)?.[1] === next.at(-1));
    return (
      weight >= (isEdge ? 1 : leastBetween) ||
      run.some(([{ isFigure }]) => isFigure)
    );
  });
  const shared = held
    .flat()
    .reduce((sum, [one, other]) => sum + one.weight + other.weight, 0);
  return shared * 2 >= weigh(old) + weigh(next) ? held.flat() : [];
}

// Digits that begin or end both figures, and in figures of one length every digit in its place.
function heldDigits(
  old: readonly string[],
  next: readonly string[],
): readonly Span[] {
  if (old.length === next.length)
    return old.flatMap((digit, at): readonly Span[] =>
      digit === next[at] ? [[at, at]] : [],
    );
  const most = Math.min(old.length, next.length);
  let start = 0;
  while (start < most && old[start] === next[start]) start++;
  let end = 0;
  while (end < most - start && old.at(-end - 1) === next.at(-end - 1)) end++;
  // A last digit alone would travel through all that go.
  if (end * 4 < Math.max(old.length, next.length) - start - end) end = 0;
  return [
    ...Array.from({ length: start }, (_, at): Span => [at, at]),
    ...Array.from({ length: end }, (_, at): Span => [
      old.length - end + at,
      next.length - end + at,
    ]),
  ];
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
  const kept = heldWords(wordsOf(old), wordsOf(next)).flatMap(([one, other]) =>
    heldDigits(one.letters, other.letters).map(([from, to]): Span => [
      one.at + from,
      other.at + to,
    ]),
  );
  const gaps: Gap[] = [];
  let [from, to] = [0, 0];
  for (const [oldAt, nextAt] of [...kept, [old.length, next.length] as const]) {
    const gap = { old: [from, oldAt], next: [to, nextAt] } as const;
    if (from < oldAt || to < nextAt)
      gaps.push({
        ...gap,
        rises: !(figureAt(next, gap.next) < figureAt(old, gap.old)),
      });
    [from, to] = [oldAt + 1, nextAt + 1];
  }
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
  const comes = (at: number, way: number, back?: Letter) => {
    const letter = next[at];
    if (letter === undefined) return;
    letters[at] = {
      ...letter,
      from: back?.from ?? {
        x: letter.to.x,
        y: letter.to.y + way * parting * letter.height,
        ink: 0,
      },
    };
  };
  // Only all of them together: a single letter would be torn out of another sentence that is still to be seen.
  const turnsRound = (wanted: readonly Letter[]): readonly Letter[] => {
    const start = leaving.findIndex((_, at) =>
      wanted.every((letter, index) => {
        const going = leaving[at + index];
        return (
          going !== undefined &&
          going.text === letter.text &&
          going.from.ink < 1 &&
          Math.hypot(going.from.x - letter.to.x, going.from.y - letter.to.y) <
            letter.height
        );
      }),
    );
    return start < 0 ? [] : leaving.splice(start, wanted.length);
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
    const back = turnsRound(next.slice(...span));
    for (let at = span[0]; at < span[1]; at++)
      comes(at, way, back[at - span[0]]);
  }
  return { letters, leaving };
}
