import { expect, test } from "bun:test";
import {
  give,
  limitsBetween,
  type PanelWish,
  placeOf,
  sizesIn,
  wishesAfter,
} from "./panel-sizes";

const wish = (own: Partial<PanelWish>): PanelWish => ({
  size: undefined,
  weight: 1,
  min: 0,
  max: undefined,
  folded: false,
  ...own,
});

const list = wish({ size: 280, min: 200, max: 420 });
const letter = wish({ min: 320 });
const rounded = (sizes: readonly number[]) => sizes.map(Math.round);

test("a panel without a size takes what the others leave", () => {
  expect(sizesIn(1000, [list, letter])).toEqual([280, 720]);
  expect(sizesIn(1000, [list, letter, wish({ size: "30%" })])).toEqual([
    280, 420, 300,
  ]);
  expect(sizesIn(900, [wish({}), wish({}), wish({})])).toEqual([300, 300, 300]);
});

test("shares and pixels alone still fill the room", () => {
  expect(sizesIn(1000, [wish({ size: "30%" }), wish({ size: "30%" })])).toEqual(
    [500, 500],
  );
  expect(sizesIn(1000, [list, wish({ size: 100 })])).toEqual([280, 720]);
});

test("whoever reaches a limit leaves the rest to the others", () => {
  expect(
    sizesIn(1000, [wish({ max: 200 }), wish({}), wish({ min: 500 })]),
  ).toEqual([200, 300, 500]);
});

test("a narrow window takes from the panels and gives it back", () => {
  const wishes = [{ ...list, size: 400 }, letter];
  expect(sizesIn(1000, wishes)).toEqual([400, 600]);
  expect(sizesIn(600, wishes)).toEqual([280, 320]);
  const tiny = sizesIn(260, wishes);
  expect(rounded(tiny)).toEqual([100, 160]);
  expect(sizesIn(1000, wishes)).toEqual([400, 600]);
});

test("a panel that has gone leaves its room and keeps its size", () => {
  const gone = wishesAfter(1000, [list, letter], new Map([[0, "folded"]]));
  expect(sizesIn(1000, gone)).toEqual([0, 1000]);
  const back = gone.map((each) => ({ ...each, folded: false }));
  expect(sizesIn(1000, back)).toEqual([280, 720]);
});

test("a line changes the two panels beside it alone", () => {
  const three = [list, wish({ weight: 1 }), wish({ weight: 3 })];
  const before = sizesIn(1080, three);
  expect(before).toEqual([280, 200, 600]);
  const drawn = wishesAfter(
    1080,
    three,
    new Map([
      [0, 320],
      [1, 160],
    ]),
  );
  expect(rounded(sizesIn(1080, drawn))).toEqual([320, 160, 600]);
  const shares = [
    wish({ size: "20%" }),
    wish({ size: "50%" }),
    wish({ size: "30%" }),
  ];
  const moved = wishesAfter(
    1000,
    shares,
    new Map([
      [1, 400],
      [2, 400],
    ]),
  );
  expect(rounded(sizesIn(1000, moved))).toEqual([200, 400, 400]);
  expect(rounded(sizesIn(500, moved))).toEqual([100, 200, 200]);
});

test("a line stops at the limits of both panels", () => {
  const limits = limitsBetween(
    1000,
    { least: 200, most: 420, folds: false },
    { least: 700, most: Number.POSITIVE_INFINITY, folds: false },
  );
  expect(limits).toMatchObject({ least: 200, most: 300 });
  expect(placeOf(900, limits, undefined)).toEqual({
    size: 300,
    folded: undefined,
  });
  expect(placeOf(-50, limits, undefined).size).toBe(200);
});

test("past a limit the line gives a few pixels, less and less", () => {
  expect(give(0)).toBe(0);
  expect(give(10)).toBeGreaterThan(give(5));
  expect(give(10) - give(5)).toBeLessThan(give(5));
  expect(give(5000)).toBeLessThan(7);
  expect(give(-20)).toBe(-give(20));
});

test("drawn well below its least size a panel goes, and comes back in the same hold", () => {
  const limits = limitsBetween(
    1000,
    { least: 200, most: 420, folds: true },
    { least: 300, most: Number.POSITIVE_INFINITY, folds: true },
  );
  expect(placeOf(150, limits, undefined).size).toBe(200);
  const gone = placeOf(90, limits, undefined);
  expect(gone).toEqual({ size: 0, folded: "before" });
  expect(placeOf(110, limits, gone.folded).folded).toBe("before");
  expect(placeOf(120, limits, gone.folded)).toEqual({
    size: 200,
    folded: undefined,
  });
  expect(placeOf(880, limits, undefined)).toEqual({
    size: 1000,
    folded: "after",
  });
});
