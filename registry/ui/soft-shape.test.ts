import { expect, test } from "bun:test";
import {
  type Curve,
  mochi,
  mochiHeight,
  mochiWidth,
  oval,
  pathOf,
  type Point,
} from "./soft-shape";
import { blended, lookOf, type VoiceState } from "./voice-look";

const middle = { x: 0, y: 0 };

// The curvature of what is drawn: along every piece of the path, its ends included.
function curvatures(path: string, perPiece: number): readonly number[] {
  const [startX = 0, startY = 0, ...rest] = (
    path.match(/-?\d+(?:\.\d+)?/g) ?? []
  ).map(Number);
  let from: Point = { x: startX, y: startY };
  const found: number[] = [];
  for (let index = 0; index < rest.length; index += 6) {
    const [ax = 0, ay = 0, bx = 0, by = 0, x = 0, y = 0] = rest.slice(index);
    const way = [
      [from.x, from.y],
      [ax, ay],
      [bx, by],
      [x, y],
    ] as const;
    for (let sample = 0; sample <= perPiece; sample++) {
      const t = sample / perPiece;
      const u = 1 - t;
      const bezier = (axis: 0 | 1) => {
        const [p, q, r, s] = way.map((point) => point[axis]) as [
          number,
          number,
          number,
          number,
        ];
        return {
          first: 3 * (u * u * (q - p) + 2 * u * t * (r - q) + t * t * (s - r)),
          second: 6 * (u * (r - 2 * q + p) + t * (s - 2 * r + q)),
        };
      };
      const across = bezier(0);
      const down = bezier(1);
      found.push(
        (across.first * down.second - down.first * across.second) /
          Math.hypot(across.first, down.first) ** 3,
      );
    }
    from = { x, y };
  }
  return found;
}

const sharpest = (all: readonly number[]) =>
  Math.max(...all.map((each) => Math.abs(each)));

// The largest step from one sample to the next, as a share of the sharpest bend.
function jump(all: readonly number[]): number {
  const steps = all.map((each, index) =>
    Math.abs(each - (all.at(index - 1) ?? 0)),
  );
  return Math.max(...steps) / sharpest(all);
}

const drawnBody = (curve: Curve) => curvatures(pathOf(curve, 40), 24);

const poses = [0.86, 0.92, 1, 1.08, 1.16].flatMap((tall) =>
  [0.92, 1, 1.12].flatMap((wide) =>
    [0, 8, 17].map((out) => ({ tall, wide, out })),
  ),
);

test("the outline has no corner and no dent, however it is squashed", () => {
  for (const pose of poses) {
    const all = drawnBody(mochi(pose));
    expect(jump(all)).toBeLessThan(0.06);
    expect(Math.min(...all)).toBeGreaterThan(0);
  }
});

test("four elliptic arcs, as a border radius puts them together, are found out", () => {
  // The control points of a quarter of an ellipse.
  const k = 0.5523;
  const borderRadius = `M100 45
    C100 ${45 + 23 * k} ${50 + 50 * k} 68 50 68
    C${50 - 50 * k} 68 0 ${45 + 23 * k} 0 45
    C0 ${45 - 45 * k} ${50 - 50 * k} 0 50 0
    C${50 + 50 * k} 0 100 ${45 - 45 * k} 100 45Z`;
  expect(jump(curvatures(borderRadius, 120))).toBeGreaterThan(0.5);
});

test("the body fills its box and stands on its lower edge", () => {
  const points = Array.from({ length: 720 }, (_, index) =>
    mochi()((index * Math.PI) / 360),
  );
  expect(Math.min(...points.map(({ x }) => x))).toBeCloseTo(0, 1);
  expect(Math.max(...points.map(({ x }) => x))).toBeCloseTo(mochiWidth, 1);
  expect(Math.min(...points.map(({ y }) => y))).toBeCloseTo(0, 1);
  expect(Math.max(...points.map(({ y }) => y))).toBeCloseTo(mochiHeight, 1);
});

test("the halo is as far from the squashed body all around", () => {
  const squashed = { tall: 0.9, wide: 1.07 };
  const body = mochi({ ...squashed, out: 0 });
  const outline = Array.from({ length: 3600 }, (_, index) =>
    body((index * Math.PI) / 1800),
  );
  for (let turn = 0; turn < 6.28; turn += 0.2) {
    const { x, y } = mochi({ ...squashed, out: 9 })(turn);
    const nearest = Math.min(
      ...outline.map((each) => Math.hypot(each.x - x, each.y - y)),
    );
    expect(nearest).toBeCloseTo(9, 2);
  }
});

const bendsOf = (curve: Curve) => curvatures(pathOf(curve, 20), 8);

// The sharpest bend against the thickness of the stroke, whose round end is the least that will do.
const roundness = (all: readonly number[], thick: number) =>
  1 / sharpest(all) / Math.min(thick, 2);

test("eyes and mouth have no corner in any look, nor on the way to another", () => {
  const states: readonly VoiceState[] = [
    "connecting",
    "listening",
    "thinking",
    "speaking",
  ];
  const looks = states.flatMap((state) =>
    [0, 0.4, 1].flatMap((voice) =>
      [0, 1].flatMap((joy) => {
        const look = lookOf({ state, deaf: false, voice, joy, since: 0 });
        return [look.left, look.right, look.mouth];
      }),
    ),
  );
  const shapes = [
    ...new Map(looks.map((look) => [JSON.stringify(look), look])).values(),
  ];
  // Each shape with itself is the look at rest, with another one half the way between them.
  for (const [index, from] of shapes.entries())
    for (const to of shapes.slice(index)) {
      const shape = blended(from, to, 0.5);
      const all = bendsOf(oval(middle, shape));
      expect(jump(all)).toBeLessThan(0.2);
      expect(roundness(all, shape.over + shape.under)).toBeGreaterThan(0.2);
    }
});

test("an eye with corners is found out", () => {
  const cut = (value: number) => Math.max(-0.7, Math.min(0.7, value));
  const box = bendsOf((turn) => ({
    x: 8 * cut(Math.cos(turn)),
    y: 3 * cut(Math.sin(turn)),
  }));
  expect(jump(box)).toBeGreaterThan(0.2);
  const pointed = bendsOf((turn) => ({
    x: 8 * Math.cos(turn),
    y: 3 * Math.sin(turn) * Math.abs(Math.sin(turn)),
  }));
  expect(roundness(pointed, 6)).toBeLessThan(0.2);
});
