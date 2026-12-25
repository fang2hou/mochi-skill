import { expect, test } from "bun:test";
import { thumbCourse } from "./thumb-course";

const first = { start: 0, end: 60 };
const third = { start: 120, end: 200 };

test("the ground goes from one place to the other, the edge in front ahead", () => {
  const course = thumbCourse(first, third);
  expect(course.at(0).start).toBeCloseTo(0, 6);
  expect(course.at(course.ms)).toEqual(third);
  const half = course.at(120);
  expect(half.end - half.start).toBeGreaterThan(80);
});

test("sent elsewhere halfway, it goes on from its place", () => {
  const halfway = thumbCourse(first, third).at(100);
  const back = thumbCourse(halfway, first);
  expect(back.at(0).start).toBeCloseTo(halfway.start, 6);
  expect(back.at(0).end).toBeCloseTo(halfway.end, 6);
  expect(back.at(back.ms)).toEqual(first);
});
