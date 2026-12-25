import { expect, test } from "bun:test";
import {
  blanksBefore,
  monthsBetween,
  movedDay,
  parseIso,
} from "./calendar-days";

const day = (year: number, month: number, date: number) => ({
  year,
  month,
  day: date,
});

test("starts the grid at the first day of the week", () => {
  const december = { year: 2026, month: 11 };
  expect(blanksBefore(december, 0)).toBe(2);
  expect(blanksBefore(december, 1)).toBe(1);
  expect(blanksBefore({ year: 2026, month: 10 }, 1)).toBe(6);
});

test("moves across months and years", () => {
  expect(movedDay("ArrowRight", day(2026, 11, 31), 0)).toEqual(day(2027, 0, 1));
  expect(movedDay("ArrowUp", day(2026, 11, 3), 0)).toEqual(day(2026, 10, 26));
  expect(movedDay("PageUp", day(2026, 2, 31), 0)).toEqual(day(2026, 1, 28));
  expect(movedDay("Enter", day(2026, 2, 31), 0)).toBeUndefined();
});

test("finds the ends of the week by its first day", () => {
  const sunday = day(2026, 11, 27);
  expect(movedDay("Home", sunday, 0)).toEqual(sunday);
  expect(movedDay("Home", sunday, 1)).toEqual(day(2026, 11, 21));
  expect(movedDay("End", sunday, 0)).toEqual(day(2027, 0, 2));
});

test("reads only complete dates", () => {
  expect(parseIso("2026-12-07")).toEqual(day(2026, 11, 7));
  expect(parseIso("2026-12")).toBeUndefined();
  expect(
    monthsBetween({ year: 2026, month: 11 }, { year: 2027, month: 0 }),
  ).toBe(1);
});
