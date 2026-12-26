import { expect, test } from "bun:test";
import { segmentPlaces } from "./segment-room";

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
