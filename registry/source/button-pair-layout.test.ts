import { expect, test } from "bun:test";
import {
  firstWidth,
  opened,
  pairForm,
  type PairSizes,
} from "./button-pair-layout.ts";

const sizes = (row: number): PairSizes => ({
  row,
  gap: 8,
  bare: 46,
  text: 104,
});

test("the row decides whether both texts fit", () => {
  expect(pairForm(sizes(308), true)).toBe("wide");
  expect(pairForm(sizes(307), true)).toBe("narrow");
  expect(pairForm(sizes(307), false)).toBe("stacked");
  expect(pairForm(sizes(204), true)).toBe("narrow");
  expect(pairForm(sizes(203), true)).toBe("stacked");
});

test("a grown button holds the longer text and leaves the other its arrow", () => {
  for (const row of [204, 230, 261, 307]) {
    const grown = firstWidth(sizes(row), "first");
    expect(grown).toBeGreaterThanOrEqual(150);
    expect(row - 8 - grown).toBeGreaterThanOrEqual(46);
    expect(grown).toBeGreaterThan(firstWidth(sizes(row), undefined));
    expect(grown + firstWidth(sizes(row), "second")).toBeCloseTo(row - 8);
  }
});

test("only the button that has grown opens its text", () => {
  const row = sizes(261);
  const grown = firstWidth(row, "first");
  expect(opened(row, grown, "first")).toBe(1);
  expect(opened(row, grown, "second")).toBe(0);
  expect(opened(row, firstWidth(row, undefined), "first")).toBe(0);
  expect(opened(row, firstWidth(row, "second"), "second")).toBe(1);
});
