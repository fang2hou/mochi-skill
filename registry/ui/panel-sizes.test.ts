import { expect, test } from "bun:test";
import {
  foldedIn,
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
  foldsTo: 0,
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
    { least: 200, most: 420 },
    { least: 700, most: Number.POSITIVE_INFINITY },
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
    { least: 200, most: 420, foldsTo: 0 },
    { least: 300, most: Number.POSITIVE_INFINITY, foldsTo: 0 },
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

test("a folded panel keeps the size it folds to, and its own for later", () => {
  const rail = { ...list, foldsTo: 56, folded: true };
  expect(sizesIn(1000, [rail, letter])).toEqual([56, 944]);
  expect(sizesIn(1000, [{ ...rail, folded: false }, letter])).toEqual([
    280, 720,
  ]);
  expect(sizesIn(300, [rail, letter])).toEqual([
    (56 * 300) / 376,
    (320 * 300) / 376,
  ]);
});

test("a line folds halfway to the folded size and opens again in the same hold", () => {
  const limits = limitsBetween(
    1000,
    { least: 176, most: 320, foldsTo: 56 },
    { least: 300, most: Number.POSITIVE_INFINITY },
  );
  expect(placeOf(120, limits, undefined).size).toBe(176);
  const rail = placeOf(110, limits, undefined);
  expect(rail).toEqual({ size: 56, folded: "before" });
  expect(placeOf(0, limits, rail.folded)).toEqual(rail);
  expect(placeOf(130, limits, rail.folded)).toEqual(rail);
  expect(placeOf(140, limits, rail.folded)).toEqual({
    size: 176,
    folded: undefined,
  });
  const mirrored = limitsBetween(
    1000,
    { least: 300, most: Number.POSITIVE_INFINITY },
    { least: 176, most: 320, foldsTo: 56 },
  );
  expect(placeOf(900, mirrored, undefined)).toEqual({
    size: 944,
    folded: "after",
  });
});

test("where the least sizes have no room, a panel with a folded size folds by itself", () => {
  const rail = { ...list, foldsTo: 56 };
  const isFolded = (room: number, wishes: readonly PanelWish[]) =>
    foldedIn(room, wishes).map(({ folded }) => folded);
  expect(isFolded(520, [rail, letter])).toEqual([false, false]);
  expect(isFolded(519, [rail, letter])).toEqual([true, false]);
  expect(isFolded(519, [list, letter])).toEqual([false, false]);
  expect(isFolded(660, [rail, letter, rail])).toEqual([true, false, false]);
  expect(sizesIn(400, [rail, letter])).toEqual([56, 344]);
  const limits = limitsBetween(
    400,
    { least: 200, most: 420, foldsTo: 56 },
    { least: 320, most: Number.POSITIVE_INFINITY },
  );
  expect(placeOf(300, limits, undefined)).toEqual({
    size: 56,
    folded: "before",
  });
});
