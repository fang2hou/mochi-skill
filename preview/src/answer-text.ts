// In the text of an answer an empty line parts paragraphs, "- " begins a point, **words** stand out and [1] is the first
// source.
export type Piece =
  | { readonly kind: "text" | "strong"; readonly text: string }
  | { readonly kind: "source"; readonly number: number };

export type Block =
  | { readonly kind: "paragraph"; readonly pieces: readonly Piece[] }
  | { readonly kind: "points"; readonly points: readonly (readonly Piece[])[] };

const marks = /\*\*(.+?)\*\*|\[(\d)\]/g;

function piecesOf(line: string): readonly Piece[] {
  const pieces: Piece[] = [];
  let from = 0;
  for (const match of line.matchAll(marks)) {
    if (match.index > from)
      pieces.push({ kind: "text", text: line.slice(from, match.index) });
    pieces.push(
      match[1] === undefined
        ? { kind: "source", number: Number(match[2]) }
        : { kind: "strong", text: match[1] },
    );
    from = match.index + match[0].length;
  }
  if (from < line.length) pieces.push({ kind: "text", text: line.slice(from) });
  return pieces;
}

export function blocksOf(text: string): readonly Block[] {
  return text
    .split("\n\n")
    .filter((block) => block.trim() !== "")
    .map((block) =>
      block.startsWith("- ")
        ? {
            kind: "points",
            points: block
              .split("\n")
              .map((line) => piecesOf(line.replace(/^- ?/, ""))),
          }
        : { kind: "paragraph", pieces: piecesOf(block) },
    );
}

// The first letters of an answer that is still being written, without half a mark at the end.
export function begunText(text: string, length: number): string {
  const cut = text
    .slice(0, length)
    .trimEnd()
    .replace(/(?:\n-?|\[\d?|(?<!\*)\*)$/, "")
    .trimEnd();
  const isOpen = cut.split("**").length % 2 === 0;
  if (!isOpen) return cut;
  return cut.endsWith("**") ? cut.slice(0, -2) : `${cut}**`;
}
