import { expect, test } from "bun:test";
import { litItem, mostlyOn } from "./ground-arrival";

const first = { item: "first", start: 0, end: 32 };
const third = { item: "third", start: 68, end: 100 };
const ground = (start: number, speed: number, moving = true) => ({
  start,
  end: start + 32,
  speed,
  moving,
});

test("without motion the chosen one is lit from the start", () => {
  expect(litItem(undefined, first, ground(0, 0, false))).toBe("first");
  expect(litItem("first", undefined, ground(0, 0, false))).toBeUndefined();
});

test("the one left goes plain at once, the chosen one waits for the ground", () => {
  expect(litItem("first", third, ground(0, 0))).toBeUndefined();
  expect(litItem(undefined, third, ground(40, 900))).toBeUndefined();
  expect(litItem(undefined, third, ground(67, 60))).toBe("third");
});

test("a ground that only passes lights nothing, and one that settles puts nothing out", () => {
  expect(litItem(undefined, third, ground(68, 900))).toBeUndefined();
  expect(litItem("third", third, ground(72, 200))).toBe("third");
});

test("after another choice on the way only the last one is lit", () => {
  expect(litItem(undefined, first, ground(67, 60))).toBeUndefined();
  expect(litItem(undefined, first, ground(1, 60))).toBe("first");
});

test("letters change sides when half of them lie on the ground", () => {
  expect(mostlyOn({ start: 50, end: 82 }, third)).toBe(false);
  expect(mostlyOn({ start: 54, end: 86 }, third)).toBe(true);
});
