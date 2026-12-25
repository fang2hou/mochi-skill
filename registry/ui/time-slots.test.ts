import { expect, test } from "bun:test";
import {
  endSlots,
  movedIndex,
  startSlots,
  withEnd,
  withStart,
} from "./time-slots";

const at = (hours: number, minutes: number) =>
  new Date(2026, 11, 7, hours, minutes).getTime();

test("offers a quarter-hour grid and keeps a value beside it", () => {
  expect(startSlots(at(10, 0))).toHaveLength(96);
  expect(startSlots(at(10, 5))).toContain(at(10, 5));
  expect(startSlots(at(10, 5))).toHaveLength(97);
});

test("offers ends after the start, also past midnight", () => {
  const ends = endSlots({ start: at(23, 40), end: at(24, 0) });
  expect(ends[0]).toBe(at(23, 45));
  expect(ends.at(-1)).toBe(at(35, 30));
});

test("moves the end with the start and refuses an end before it", () => {
  const range = { start: at(10, 0), end: at(11, 0) };
  expect(withStart(range, at(13, 0))).toEqual({
    start: at(13, 0),
    end: at(14, 0),
  });
  expect(withEnd(range, at(9, 0))).toBeUndefined();
});

test("moves by one slot and by an hour, and stops at the ends", () => {
  expect(movedIndex("ArrowUp", 0, 96)).toBe(0);
  expect(movedIndex("PageDown", 2, 96)).toBe(6);
  expect(movedIndex("PageDown", 94, 96)).toBe(95);
  expect(movedIndex("a", 2, 96)).toBeUndefined();
});
