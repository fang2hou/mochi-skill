import { expect, test } from "bun:test";
import { shiftOf } from "./sidebar-page";

test("a column in the middle loses the same at both sides", () => {
  expect(shiftOf(284, 264)).toBe(-132);
});

test("a column that comes to fill the page goes to its edge and no further", () => {
  expect(shiftOf(64, 264)).toBe(-64);
});

test("a page that is filled stays at its edge", () => {
  expect(shiftOf(0, 264)).toBeCloseTo(0);
});
