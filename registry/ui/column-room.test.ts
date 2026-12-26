import { expect, test } from "bun:test";
import { columnsWithin, tracksOf } from "./column-room";

const sizes = (columns: string) => tracksOf(columns).map(({ size }) => size);
const within = (columns: string, room: number) =>
  columnsWithin(tracksOf(columns), 24, room);

test("only the title without a least width of its own is given one", () => {
  expect(sizes("24px minmax(0, 2fr) minmax(0, 1fr)")).toEqual([
    "24px",
    "minmax(min(128px, 100%), 2fr)",
    "minmax(0, 1fr)",
  ]);
  expect(sizes("minmax(160px, 2fr) 104px")).toEqual([
    "minmax(160px, 2fr)",
    "104px",
  ]);
  expect(sizes("minmax(0, calc(1fr + (2px * 3))) auto")).toHaveLength(2);
});

test("the last columns go first, and the title and what leads to it stay", () => {
  const columns = "24px minmax(0, 1fr) 64px 56px";
  expect(within(columns, 344)).toBe(4);
  expect(within(columns, 343)).toBe(3);
  expect(within(columns, 200)).toBe(2);
  expect(within(columns, 10)).toBe(2);
});

test("columns that cannot be counted or have no title are left alone", () => {
  expect(tracksOf("repeat(3, 1fr)")).toEqual([]);
  expect(tracksOf(undefined)).toEqual([]);
  expect(within("80px 80px", 10)).toBe(2);
});
