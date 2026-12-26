import { expect, test } from "bun:test";
import { timeInMs } from "./css-time";

test("a time reads the same in either unit", () => {
  expect(timeInMs("80ms")).toBe(80);
  expect(timeInMs(" 150ms ")).toBe(150);
  expect(timeInMs(".15s")).toBe(150);
  expect(timeInMs(".14s")).toBe(140);
  expect(timeInMs("1s")).toBe(1000);
});
