import { expect, test } from "bun:test";
import { scrollToSegment, segmentPlaces } from "./segment-room";

const widthsIn = (room: number) =>
  segmentPlaces([90, 40, 60], 4, room).map(({ width }) => width);

test("names share the room equally, and the short ones give way first", () => {
  expect(widthsIn(308)).toEqual([100, 100, 100]);
  expect(widthsIn(228)).toEqual([90, 65, 65]);
  expect(widthsIn(203)).toEqual([90, 45, 60]);
});

test("without room every name is whole and stands behind the one before it", () => {
  expect(segmentPlaces([90, 40, 60], 4, 120)).toEqual([
    { start: 0, width: 90 },
    { start: 94, width: 40 },
    { start: 138, width: 60 },
  ]);
});

test("a chosen item that can be read stays, and one that is cut comes into view", () => {
  const to = (start: number, at: number) =>
    scrollToSegment({ start, end: start + 80 }, at, 300, 200);
  expect(to(200, 0)).toBe(0);
  expect(to(210, 0)).toBe(26);
  expect(to(420, 200)).toBe(200);
  expect(to(420, 100)).toBe(200);
  expect(to(100, 90)).toBe(64);
  expect(to(0, 40)).toBe(0);
});
