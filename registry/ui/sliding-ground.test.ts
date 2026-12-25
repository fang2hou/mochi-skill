import { expect, test } from "bun:test";
import { groundShape } from "./sliding-ground";

const to = { start: 120, end: 200 };

test("stretched about the middle of its goal, the ground begins and ends where it should", () => {
  for (const at of [{ start: 0, end: 60 }, { start: 37.25, end: 141.5 }, to]) {
    const { shift, stretch, middle } = groundShape(at, to);
    const seen = (inBox: number) => middle + shift + stretch * (inBox - middle);
    expect(seen(0)).toBeCloseTo(at.start, 9);
    expect(seen(to.end - to.start)).toBeCloseTo(at.end, 9);
  }
});

test("at its goal it is not stretched", () => {
  expect(groundShape(to, to)).toEqual({ shift: 120, stretch: 1, middle: 160 });
});
