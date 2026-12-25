import { expect, test } from "bun:test";
import { contrast, grade, over } from "./colour";

test("black on white has the full contrast", () => {
  expect(contrast([0, 0, 0, 1], [255, 255, 255, 1])).toBeCloseTo(21, 5);
  expect(contrast([255, 255, 255, 1], [255, 255, 255, 1])).toBe(1);
});

test("a translucent colour is mixed with its ground first", () => {
  expect(over([0, 0, 0, 0.5], [255, 255, 255, 1])).toEqual([
    127.5, 127.5, 127.5, 1,
  ]);
});

test("the grade follows the usual thresholds", () => {
  expect(grade(7.2)).toBe("AAA");
  expect(grade(4.5)).toBe("AA");
  expect(grade(3.4)).toBe("large");
  expect(grade(2.1)).toBe("low");
});
