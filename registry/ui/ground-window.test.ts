import { expect, test } from "bun:test";
import { windowShifts } from "./ground-window";

const reach = 500;

test("one box begins where the ground begins and the other ends where it ends", () => {
  const [outer, inner] = windowShifts({ start: 40, end: 110 }, reach);
  expect(outer).toBe(40);
  expect(outer + inner + reach).toBe(110);
});

test("what lies in the window stands still wherever the ground is", () => {
  for (const ground of [
    { start: 0, end: 60 },
    { start: 37.25, end: 141.5 },
    { start: -3, end: 300 },
  ]) {
    const [outer, inner, held] = windowShifts(ground, reach);
    expect(outer + inner + held).toBeCloseTo(0, 9);
  }
});
