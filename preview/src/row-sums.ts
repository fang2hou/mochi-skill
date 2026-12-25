// What to add to each card so that every column ends where the tallest does, in whole pixels, shared among the cards of
// a column and never more than `most` for one of them.
export function evenOut(
  columns: readonly (readonly number[])[],
  gap: number,
  most: number,
): readonly (readonly number[])[] {
  const heights = columns.map((cards) =>
    cards.reduce((sum, card) => sum + card + gap, 0),
  );
  const tallest = Math.max(...heights, 0);
  return columns.map((cards, column) => {
    const missing = tallest - (heights[column] ?? 0);
    return cards.map((_, card) =>
      Math.min(Math.floor((missing + card) / cards.length), most),
    );
  });
}

// How many tiles each row takes so that every row fills the width: 17 tiles in rows of at most 4 are 4, 4, 3, 3, 3.
export function fullRows(count: number, most: number): readonly number[] {
  const rows = Math.ceil(count / most);
  return Array.from({ length: rows }, (_, row) =>
    Math.floor((count + rows - 1 - row) / rows),
  );
}
