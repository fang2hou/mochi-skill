// What a line may begin with. A particle or an ending stays with its word, and so does a single letter, which is
// often a word the dictionary of a browser has cut in two.
const beginning = /^[\p{Script=Han}\p{Script=Katakana}ー]{2}/u;

// Safari does not break here by itself where words are kept whole.
const ending = /[、。，；：！？]$/;

// The pieces of a text between which a line may break beyond its spaces and hyphens.
export function piecesOf(text: string, language: string): readonly string[] {
  const pieces: string[] = [];
  const segmenter = new Intl.Segmenter(language, { granularity: "word" });
  for (const { segment } of segmenter.segment(text)) {
    const last = pieces.at(-1);
    if (last === undefined || beginning.test(segment) || ending.test(last))
      pieces.push(segment);
    else pieces[pieces.length - 1] = last + segment;
  }
  return pieces;
}
