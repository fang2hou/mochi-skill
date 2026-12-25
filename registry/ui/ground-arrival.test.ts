import { expect, test } from "bun:test";
import { arrivalMs, courseFrames, coverOf } from "./ground-arrival";

const place = { start: 100, end: 132 };
const evenly = (from: number, to: number, ms: number) => ({
  ms,
  at: (now: number) => {
    const start = from + ((to - from) * now) / ms;
    return { start, end: start + 32 };
  },
});

test("a course is cut into even frames from its first place to its last", () => {
  const frames = courseFrames(evenly(0, 100, 100));
  expect(frames).toHaveLength(13);
  expect(frames[0]).toEqual({ start: 0, end: 32 });
  expect(frames.at(-1)).toEqual(place);
});

test("the chosen item is lit when the ground lies under it, before the end of the way", () => {
  const settling = {
    ms: 400,
    at: (ms: number) => {
      const start = 100 - 100 * Math.exp(-ms / 40);
      return { start, end: start + 32 };
    },
  };
  const ms = arrivalMs(settling, place);
  expect(100 - settling.at(ms).start).toBeLessThanOrEqual(2);
  expect(ms).toBeLessThan(250);
});

test("a ground that only passes lights nothing before it stands", () => {
  expect(arrivalMs(evenly(0, 200, 100), place)).toBe(100);
});

test("letters are covered as far as the ground lies under them", () => {
  expect(coverOf({ start: 0, end: 80 }, place)).toBe(0);
  expect(coverOf({ start: 116, end: 200 }, place)).toBe(0.5);
  expect(coverOf({ start: 90, end: 140 }, place)).toBe(1);
});
