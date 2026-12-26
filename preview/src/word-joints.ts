// What a line may begin with. A particle or an ending stays with its word, and so does a single letter, which is
// often a word the dictionary of a browser has cut in two.
const beginning = /^[\p{Script=Han}\p{Script=Katakana}ー]{2}/u;

// The clauses of a text, each with the mark that ends it.
export function clausesOf(text: string): readonly string[] {
  return text.split(/(?<=[、。，；：！？])(?![、。，；：！？」』）])/u);
}

// The pieces of a clause between which a line may break beyond its spaces and hyphens.
export function piecesOf(clause: string, language: string): readonly string[] {
  const pieces: string[] = [];
  const segmenter = new Intl.Segmenter(language, { granularity: "word" });
  for (const { segment } of segmenter.segment(clause)) {
    const last = pieces.at(-1);
    if (last === undefined || beginning.test(segment)) pieces.push(segment);
    else pieces[pieces.length - 1] = last + segment;
  }
  return pieces;
}
