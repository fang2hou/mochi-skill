import { expect, test } from "bun:test";
import { movedBy } from "./same-place";

const before = new Map([
  ["wall", 100],
  ["first", 900],
  ["second", 1300],
]);
const grown = new Map([
  ["wall", 100],
  ["first", 1500],
  ["second", 1950],
]);

test("the first place in view says how far the page has moved", () => {
  expect(movedBy(before, grown, 800)).toBe(600);
  expect(movedBy(before, grown, 1000)).toBe(650);
});

test("what is above the change stays", () => {
  expect(movedBy(before, grown, 50)).toBe(0);
});

test("a place that is no longer there says nothing", () => {
  const without = new Map([...grown].filter(([mark]) => mark !== "first"));
  expect(movedBy(before, without, 800)).toBe(650);
  expect(movedBy(before, new Map(), 800)).toBe(0);
});
