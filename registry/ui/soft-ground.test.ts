import { expect, test } from "bun:test";
import {
  arrivalMs,
  forceOf,
  widthOf,
  heightOf,
  rowsBetween,
  type GroundState,
  groundCourse,
  groundShape,
  nearStart,
  resting,
  rowAt,
  stateAt,
  uncovered,
} from "./soft-ground";

const rows = [
  { top: 0, bottom: 32 },
  { top: 34, bottom: 66 },
  { top: 100, bottom: 132 },
];

test("the row under the pointer is the target, and a small gap belongs to the nearer one", () => {
  expect(rowAt(rows, 0)).toBe(0);
  expect(rowAt(rows, 32.5)).toBe(0);
  expect(rowAt(rows, 33.5)).toBe(1);
  expect(rowAt(rows, 65)).toBe(1);
  expect(rowAt(rows, 100)).toBe(2);
});

test("a heading and the room around the list have no target", () => {
  expect(rowAt(rows, 80)).toBeUndefined();
  expect(rowAt(rows, -1)).toBeUndefined();
  expect(rowAt(rows, 132)).toBeUndefined();
  expect(rowAt([], 10)).toBeUndefined();
});

const rowFrom = (top: number, height = 32) => ({ top, bottom: top + height });
const lying = (top: number, hover = top): GroundState => ({
  current: resting(rowFrom(top)),
  shown: 1,
  force: 0,
  hover: resting(rowFrom(hover)),
});

test("the ground ends in its row and passes it by a few pixels at most", () => {
  for (const way of [34, 68, -34, -68]) {
    const goal = rowFrom(way);
    const { states, ms } = groundCourse(lying(0, way), {
      current: goal,
      rows: rowsBetween(rowFrom(0), goal),
      hover: goal,
    });
    const last = states.at(-1);
    expect(last?.current).toEqual(resting(goal));
    expect(ms).toBeLessThan(700);
    const passed = states.map(({ current }) =>
      way > 0 ? current.bottom - goal.bottom : goal.top - current.top,
    );
    expect(Math.max(...passed)).toBeLessThan(6);
    const arrived = arrivalMs({ states, ms }, goal);
    expect(arrived).toBeGreaterThan(0);
    expect(arrived).toBeLessThan(ms);
  }
});

test("sent elsewhere halfway it goes on from its place and at its speed", () => {
  const course = groundCourse(lying(0), {
    current: rowFrom(68),
    rows: 2.1,
    hover: undefined,
  });
  const halfway = stateAt(course, 70);
  if (halfway === undefined) throw new Error("no state");
  const back = groundCourse(halfway, {
    current: rowFrom(0),
    rows: 1.5,
    hover: undefined,
  });
  expect(back.states[0]).toEqual(halfway);
  const next = stateAt(back, 1);
  const step = (next?.current.bottom ?? 0) - halfway.current.bottom;
  expect(step * 1000).toBeGreaterThan(halfway.current.bottomSpeed * 0.6);
});

test("a ground without a goal stays, and nothing moves where both have arrived", () => {
  const { states } = groundCourse(lying(0), {
    current: undefined,
    rows: 0,
    hover: rowFrom(34),
  });
  expect(states.every(({ current }) => current.top === 0)).toBe(true);
  expect(states.at(-1)?.hover).toEqual(resting(rowFrom(34)));
  expect(
    groundCourse(lying(0, 34), {
      current: rowFrom(0),
      rows: 0,
      hover: rowFrom(34),
    }).ms,
  ).toBe(0);
});

// As a list sends its ground there, in rows of 32 px and a list of 230 px.
function landing(rows: number) {
  const from = rowFrom(0);
  const goal = rowFrom(rows * 32);
  const start = nearStart(from, goal);
  const course = groundCourse(
    {
      current: start ?? resting(from),
      shown: start === undefined ? 1 : 0,
      force: forceOf(rows),
      hover: resting(goal),
    },
    { current: goal, rows, hover: goal },
  );
  const most = (of: (state: GroundState) => number) =>
    Math.max(...course.states.map(of));
  return {
    overshoot: most(({ current }) => current.bottom - goal.bottom),
    squash: most(({ current }) => current.top - goal.top),
    bulge: most((state) => (widthOf(state, heightOf(goal), 230) - 230) / 2),
  };
}

test("the force grows with the way, ever slower, and stays below its limit", () => {
  const forces = [0, 1, 2, 4, 8, 20].map(forceOf);
  expect(forces[0]).toBe(0.25);
  expect(forces[1]).toBe(0.25);
  expect(forces).toEqual(forces.toSorted((one, other) => one - other));
  expect(forceOf(2) - forceOf(1)).toBeGreaterThan(forceOf(9) - forceOf(8));
  expect(forceOf(1000)).toBeLessThanOrEqual(1);
});

test("the ground lies down softly in the next row and swings further the further it came", () => {
  const ways = [1, 2, 4, 8, 20].map(landing);
  for (const of of ["overshoot", "squash", "bulge"] as const) {
    const values = ways.map((way) => way[of]);
    expect(values).toEqual(values.toSorted((one, other) => one - other));
  }
  const [next] = ways;
  const last = ways.at(-1);
  expect(next?.overshoot).toBeWithin(0.3, 0.8);
  expect(next?.squash).toBeWithin(1.5, 2.5);
  expect(next?.bulge).toBeLessThan(1.2);
  expect(last?.overshoot).toBeLessThanOrEqual(4);
  expect(last?.squash).toBeLessThanOrEqual(10);
  expect(last?.bulge).toBeLessThanOrEqual(4);
});

test("where the short way begins nothing jumps in how the ground lies down", () => {
  const whole = landing(2.59);
  const short = landing(2.61);
  expect(Math.abs(whole.overshoot - short.overshoot)).toBeLessThan(0.2);
  expect(Math.abs(whole.squash - short.squash)).toBeLessThan(0.3);
  expect(Math.abs(whole.bulge - short.bulge)).toBeLessThan(0.1);
});

test("a row as far as the next but one, across a heading, is reached the whole way", () => {
  expect(nearStart(rowFrom(0), rowFrom(34))).toBeUndefined();
  expect(nearStart(rowFrom(0), rowFrom(76))).toBeUndefined();
});

test("a row far away is reached from close by, on the side of the old one", () => {
  for (const way of [102, 600, -600]) {
    const start = nearStart(rowFrom(0), rowFrom(way));
    if (start === undefined) throw new Error("it goes the whole way");
    const left = way - start.top;
    expect(Math.sign(left)).toBe(Math.sign(way));
    expect(Math.abs(left)).toBeLessThan(1.5 * 32);
    expect(Math.sign(start.topSpeed)).toBe(Math.sign(way));
  }
});

test("the ground under the pointer is free beside the other one and gone below it", () => {
  const goal = rowFrom(34);
  expect(uncovered(lying(0, 34), goal, 1)).toEqual({
    room: 1,
    own: 1,
    shown: 1,
    span: resting(goal),
  });
  expect(uncovered(lying(34, 34), goal, 1).shown).toBe(0);
  expect(uncovered(lying(0, 34), goal, 0.2).room).toBe(0.2);
});

test("at its goal a ground has its own size", () => {
  const size = { radius: 10, across: 228, width: 228 };
  expect(groundShape(rowFrom(120), rowFrom(120), size)).toEqual({
    transform: "translateY(120.000px) scale(1.00000, 1.00000)",
    borderRadius:
      "10.00px 10.00px 10.00px 10.00px / 10.00px 10.00px 10.00px 10.00px",
  });
});
