import { expect, test } from "bun:test";
import { pressScale } from "./press";

const given = (width: number, height: number) =>
  Math.max(width, height) * (1 - pressScale(width, height));

test("a button and a wide row give way by the same pixels", () => {
  expect(given(36, 36)).toBeCloseTo(3);
  expect(given(120, 36)).toBeCloseTo(3);
  expect(given(640, 56)).toBeCloseTo(3);
});

test("a tiny control keeps most of its size", () => {
  expect(pressScale(16, 16)).toBe(0.9);
  expect(pressScale(0, 0)).toBe(0.9);
});
