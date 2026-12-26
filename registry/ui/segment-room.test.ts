import { expect, test } from "bun:test";
import { fitNames, scrollToSegment, type SegmentName } from "./segment-room";

const name = (width: number, gapCount = 1): SegmentName => ({
  width,
  padding: 12,
  gaps: gapCount * 6,
  gapCount,
});
const names = [name(90), name(40), name(60)];
const fitIn = (room: number, given = names) => {
  const { places, scrolls } = fitNames(given, 4, room);
  const round = (value: number) => Math.round(value * 100) / 100;
  const last = places.at(-1);
  return {
    scrolls,
    widths: places.map(({ width }) => round(width)),
    closer: places.map(({ closer }) => round(closer)),
    length: round((last?.start ?? 0) + (last?.width ?? 0)),
  };
};

test("names share the room equally, and the short ones give way first", () => {
  expect(fitIn(308).widths).toEqual([100, 100, 100]);
  expect(fitIn(228).widths).toEqual([90, 65, 65]);
  expect(fitIn(203).widths).toEqual([90, 45, 60]);
});

test("a row that lacks a little gives up padding, evenly, and then the gap at the mark", () => {
  expect(fitIn(198)).toMatchObject({ widths: [90, 40, 60], closer: [0, 0, 0] });
  expect(fitIn(186)).toMatchObject({ widths: [86, 36, 56], closer: [0, 0, 0] });
  expect(fitIn(171)).toMatchObject({ widths: [81, 31, 51], closer: [1, 1, 1] });
  expect(fitIn(168).scrolls).toBe(false);
});

test("a row that fits takes its whole room and no more", () => {
  for (let room = 168; room <= 400; room += 0.7) {
    const { scrolls, length } = fitIn(room);
    expect(scrolls).toBe(false);
    expect(length).toBeCloseTo(room, 1);
  }
});

test("a row that scrolls cuts an item in its first half", () => {
  const many = [90, 40, 60, 75, 50].map((width) => name(width));
  for (const given of [names, many])
    for (let room = 120; room < 166; room += 0.7) {
      const { places, scrolls } = fitNames(given, 4, room);
      expect(scrolls).toBe(true);
      const cut = places.find(({ start, width }) => start + width > room);
      const seen = room - (cut?.start ?? room);
      expect(seen).toBeGreaterThanOrEqual(19.9);
      expect(seen).toBeLessThanOrEqual((cut?.width ?? 0) / 2 + 0.1);
    }
});

test("a row as wide as its names does not scroll for a rounded width", () => {
  const bare = { width: 50, padding: 8, gaps: 0, gapCount: 0 };
  const { places, scrolls } = fitNames([bare, bare], 4, 103.4);
  expect(scrolls).toBe(false);
  expect(places[1]?.start).toBeCloseTo(53.7);
  expect(places[1]?.width).toBeCloseTo(49.7);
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
