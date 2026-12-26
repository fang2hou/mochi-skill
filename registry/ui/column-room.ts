// What a title that truncates keeps, so that one still knows it by its beginning.
const leastTitle = 128;
// What a column keeps that shrinks with the room or whose width only the browser knows.
const leastCell = 56;

export interface Track {
  // As it stands in `grid-template-columns`.
  readonly size: string;
  // The width in pixels under which the column cannot be read.
  readonly least: number;
  readonly isTitle: boolean;
}

// At the spaces and commas outside of brackets.
function partsOf(text: string): readonly string[] {
  const parts: string[] = [];
  let part = "";
  let depth = 0;
  for (const letter of `${text} `) {
    if (depth === 0 && /[\s,]/.test(letter)) {
      if (part !== "") parts.push(part);
      part = "";
      continue;
    }
    if (letter === "(") depth += 1;
    if (letter === ")") depth -= 1;
    part += letter;
  }
  return parts;
}

const pixels = (size: string) =>
  /^\d*\.?\d+px$/.test(size) ? Number.parseFloat(size) : undefined;

// The columns of a list one by one, the title among them with its least width. None where the browser alone can count
// them, as with `repeat()`.
export function tracksOf(columns: string | undefined): readonly Track[] {
  const sizes = partsOf(columns ?? "");
  if (sizes.some((size) => /^(?:repeat\(|\[|subgrid)/.test(size))) return [];
  const title = sizes.findIndex((size) => /\dfr\b/.test(size));
  return sizes.map((size, index) => {
    const [least = size, most = size] = size.startsWith("minmax(")
      ? partsOf(size.slice("minmax(".length, -1))
      : [];
    const isTitle = index === title;
    const own = pixels(least);
    if (own !== undefined && own > 0) return { size, least: own, isTitle };
    if (!isTitle) return { size, least: leastCell, isTitle };
    return {
      size: `minmax(min(${leastTitle}px, 100%), ${most})`,
      least: leastTitle,
      isTitle,
    };
  });
}

// How many columns can be read side by side in the room. The last one goes first, and none before the title goes.
export function columnsWithin(
  tracks: readonly Track[],
  gap: number,
  room: number,
): number {
  const fewest = tracks.findIndex(({ isTitle }) => isTitle) + 1;
  if (fewest === 0) return tracks.length;
  let count = tracks.length;
  let needed = tracks.reduce((sum, { least }) => sum + least + gap, -gap);
  while (count > fewest && needed > room + 0.5) {
    count -= 1;
    needed -= (tracks[count]?.least ?? 0) + gap;
  }
  return count;
}
