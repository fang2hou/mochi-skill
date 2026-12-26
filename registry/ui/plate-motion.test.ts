import { expect, test } from "bun:test";
import { PlateMotion, thumbFeel } from "./plate-motion";

test("a plate sent elsewhere halfway keeps its place and its speed", () => {
  const plate = new PlateMotion(thumbFeel);
  plate.jump({ top: 0, bottom: 32 });
  plate.aim({ top: 100, bottom: 132 }, 0);
  plate.advance(59);
  const earlier = plate.span;
  plate.advance(60);
  const halfway = plate.span;
  plate.aim({ top: 0, bottom: 32 }, 60);
  expect(plate.span.bottom).toBeCloseTo(halfway.bottom, 5);
  plate.advance(61);
  const step = halfway.bottom - earlier.bottom;
  expect(step).toBeGreaterThan(0.3);
  expect(Math.abs(plate.span.bottom - halfway.bottom - step)).toBeLessThan(0.1);
  for (let now = 77; plate.moving; now += 16) plate.advance(now);
  expect(plate.span).toEqual({ top: 0, bottom: 32 });
});

test("the course known ahead is the way the plate takes", () => {
  const plate = new PlateMotion(thumbFeel);
  plate.jump({ top: 0, bottom: 32 });
  plate.aim({ top: 100, bottom: 132 });
  const course = plate.course();
  expect(course.at(course.ms)).toEqual({ start: 100, end: 132 });
  plate.follow(70);
  expect(plate.span.top).toBeCloseTo(course.at(70).start, 0);
  expect(plate.span.bottom).toBeCloseTo(course.at(70).end, 0);
});
