// Words as a service recognises them, some of them wrongly at first.
export type HeardPiece = readonly [word: string, guess?: string];

export interface Spoken {
  readonly user: readonly HeardPiece[];
  // One sentence at a time, as it is read along.
  readonly agent: readonly string[];
}

export interface VoiceScript {
  readonly dictated: readonly HeardPiece[];
  readonly talk: readonly Spoken[];
  // How long one letter takes to say.
  readonly msPerLetter: number;
}

export interface Heard {
  readonly text: string;
  readonly rest: string;
}

// The last two words may still turn out otherwise.
const unsettled = 2;

export function heardAfter(
  pieces: readonly HeardPiece[],
  count: number,
): Heard {
  const words = (from: number, to: number) =>
    pieces.slice(from, to).map(([word]) => word);
  if (count > pieces.length)
    return { text: words(0, pieces.length).join(""), rest: "" };
  const settled = Math.max(0, count - unsettled);
  const last = pieces[count - 1];
  return {
    text: words(0, settled).join(""),
    rest: [
      ...words(settled, Math.max(0, count - 1)),
      last?.[1] ?? last?.[0] ?? "",
    ].join(""),
  };
}

export const wholeOf = (pieces: readonly HeardPiece[]) =>
  pieces.map(([word]) => word).join("");

// Loud and quiet as somebody speaks: syllables within words, never the same twice.
export function murmur(ms: number): number {
  const syllable = Math.abs(Math.sin(ms / 74 + Math.sin(ms / 410)));
  const word = 0.62 + 0.38 * Math.sin(ms / 263 + 1.3);
  return 0.12 + 0.85 * syllable * word;
}

// Words of a sentence, for the moment up to which it has been said.
export function wordsOf(sentence: string, language: string): readonly string[] {
  const words: string[] = [];
  const segmenter = new Intl.Segmenter(language, { granularity: "word" });
  for (const { segment, isWordLike } of segmenter.segment(sentence))
    if (isWordLike === true || words.length === 0) words.push(segment);
    else words[words.length - 1] += segment;
  return words;
}
