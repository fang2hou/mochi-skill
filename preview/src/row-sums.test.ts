import { expect, test } from "bun:test";
import { evenOut, fullRows } from "./row-sums";

test("shorter columns share what they lack among their cards", () => {
  expect(
    evenOut([[100, 100], [100, 60, 60], [100, 115], [300], []], 10, 12),
  ).toEqual([[12, 12], [12, 12, 12], [12, 12], [0], []]);
  expect(
    evenOut(
      [
        [100, 109],
        [100, 114],
      ],
      10,
      12,
    ),
  ).toEqual([
    [2, 3],
    [0, 0],
  ]);
});

test("rows are full and as even as they can be", () => {
  expect(fullRows(17, 4)).toEqual([4, 4, 3, 3, 3]);
  expect(fullRows(3, 4)).toEqual([3]);
  expect(fullRows(5, 4)).toEqual([3, 2]);
  expect(fullRows(4, 3)).toEqual([2, 2]);
  expect(fullRows(0, 4)).toEqual([]);
});
