import { expect, test } from "bun:test";
import { fadeShown, hiddenEnds } from "./scroll-fade";

test("a fade grows with what is hidden and is whole after a little more than its height", () => {
  const shown = Array.from({ length: 71 }, (_, hidden) =>
    fadeShown(hidden, 48),
  );
  expect(shown[0]).toBe(0);
  expect(shown[52]).toBeLessThan(1);
  expect(shown[58]).toBe(1);
  expect(shown).toEqual(shown.toSorted((one, other) => one - other));
});

test("no pixel makes a jump, and both ends are level", () => {
  const steps = Array.from(
    { length: 70 },
    (_, hidden) => fadeShown(hidden + 1, 48) - fadeShown(hidden, 48),
  );
  expect(Math.max(...steps)).toBeLessThan(0.03);
  expect(steps[1]).toBeLessThan(0.005);
  expect(steps[56]).toBeLessThan(0.005);
});

test("a first row that is scrolled by 8 px stays clear under every fade", () => {
  for (const size of [20, 24, 32, 48, 56])
    expect(fadeShown(8, size)).toBeLessThan(0.11);
});

test("a bounce at either end changes nothing", () => {
  expect(hiddenEnds(-40, 300)).toEqual([0, 300]);
  expect(hiddenEnds(340, 300)).toEqual([300, 0]);
  expect(hiddenEnds(-10, 0)).toEqual([0, 0]);
});

test("from right to left the start is hidden on the right", () => {
  expect(hiddenEnds(0, 300, true)).toEqual([300, 0]);
  expect(hiddenEnds(-100, 300, true)).toEqual([200, 100]);
  expect(hiddenEnds(20, 300, true)).toEqual([300, 0]);
});
