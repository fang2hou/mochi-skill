// Closed curves without a corner: each is a formula whose curvature goes on all around, so nothing is put together from
// arcs that only share a tangent. One turn is once around, as x and y with y downwards.

export interface Point {
  readonly x: number;
  readonly y: number;
}

export type Curve = (turn: number) => Point;

const at = (x: number, y: number) => `${x.toFixed(4)} ${y.toFixed(4)}`;

// The way through every knot, for which the pieces on either side of it bend alike: the solution of
// `before + 4 * way + after = 3 * (next - last)` all around. Each round starts a round early and so has forgotten its
// beginning.
const forgets = Math.sqrt(3) - 2;

function waysThrough(values: readonly number[]): readonly number[] {
  const count = values.length;
  const of = (list: readonly number[], index: number) =>
    list[(index + count) % count] ?? 0;
  const forth: number[] = [];
  const back: number[] = [];
  let carried = 0;
  for (let index = -count; index < count; index++) {
    const lean = 3 * (of(values, index + 1) - of(values, index - 1));
    carried = lean + forgets * carried;
    if (index >= 0) forth[index] = carried;
  }
  carried = 0;
  for (let index = 2 * count - 1; index >= 0; index--) {
    carried = of(forth, index - count) + forgets * carried;
    if (index < count) back[index] = -forgets * carried;
  }
  return back;
}

// As the `d` of a path: the cubic spline through `pieces` points of the curve. Its curvature goes on from piece to piece.
export function pathOf(curve: Curve, pieces: number): string {
  const knots = Array.from({ length: pieces }, (_, index) =>
    curve((index * 2 * Math.PI) / pieces),
  );
  const across = waysThrough(knots.map(({ x }) => x));
  const down = waysThrough(knots.map(({ y }) => y));
  const near = (index: number, share: number) => {
    const { x, y } = knots[index] ?? { x: 0, y: 0 };
    return at(
      x + ((across[index] ?? 0) * share) / 3,
      y + ((down[index] ?? 0) * share) / 3,
    );
  };
  const drawn = knots.map((_, index) => {
    const next = (index + 1) % pieces;
    return `C${near(index, 1)} ${near(next, -1)} ${near(next, 0)}`;
  });
  return `M${near(0, 0)}${drawn.join("")}Z`;
}

export const mochiWidth = 100;
export const mochiHeight = 68;

// How far the tangent lies from the middle, for each direction it can face, as a sum of waves. The radius of the
// outline is a sum of the same waves: about 50 at the top, 14 where the sides turn under, and 130 where it sits.
const waves = [
  [0, 42.884],
  [2, -7.769],
  [3, 2.68],
  [4, -0.831],
  [5, 0.428],
  [6, -0.212],
  [7, 0.112],
  [8, -0.053],
  [9, 0.021],
  [10, -0.019],
] as const;
const foot = waves.reduce(
  (sum, [times, size]) => sum + (times % 2 === 0 ? size : -size),
  0,
);

export interface Swelling {
  readonly wide: number;
  readonly tall: number;
  // How far outside the body, the same all around.
  readonly out: number;
}

const asItIs: Swelling = { wide: 1, tall: 1, out: 0 };

// The mochi in a box of `mochiWidth` by `mochiHeight`, standing on its lower edge. It is stretched from its foot.
export function mochi({ wide, tall, out }: Swelling = asItIs): Curve {
  return (turn) => {
    let far = 0;
    let change = 0;
    for (const [times, size] of waves) {
      far += size * Math.cos(times * turn);
      change -= size * times * Math.sin(times * turn);
    }
    const sin = Math.sin(turn);
    const cos = Math.cos(turn);
    const faces = { x: sin / wide, y: -cos / tall };
    const length = Math.hypot(faces.x, faces.y);
    return {
      x:
        mochiWidth / 2 +
        (far * sin + change * cos) * wide +
        (faces.x / length) * out,
      y:
        mochiHeight +
        (change * sin - far * cos - foot) * tall +
        (faces.y / length) * out,
    };
  };
}

// An oval whose halves move on their own: `over` and `under` say how far each goes from the line between its ends. Where
// both lie on one side of that line it is a bent stroke with round ends.
export interface Oval {
  readonly wide: number;
  readonly over: number;
  readonly under: number;
}

// How soon one half of a thick oval passes into the other.
const turnOver = 1.5;
const endsMove = 0.6;

// How much an ellipse is filled out at its four quarters, so that the ends of a flat one are round and not sharp.
function fullness(longer: number, shorter: number): number {
  const ratio = longer / shorter;
  const lean = 6 + 9 * ratio;
  return (Math.sqrt(lean * lean + 36 * (ratio - 1)) - lean) / 18;
}

export function oval(middle: Point, { wide, over, under }: Oval): Curve {
  const half = wide / 2;
  const thick = Math.max((over + under) / 2, 0.01);
  const full = fullness(Math.max(half, thick), Math.min(half, thick));
  const bend = (over - under) / 2;
  // A thin stroke is bent as a whole, as thick at its ends as in its middle. A thick one would fold there, so its halves
  // are of different height, and its ends move to the higher one, for a low half alone has narrow corners.
  const bent = 1 / (1 + ((2 * thick) / half) ** 4);
  const moved = bend * (1 - bent) * endsMove;
  const uneven = bend * (1 - bent) - moved;
  return (turn) => {
    const side = Math.cos(turn) - full * Math.cos(3 * turn);
    const up = (Math.sin(turn) + full * Math.sin(3 * turn)) / (1 - full);
    const slope = ((-2 * bend * side) / half) * bent;
    const length = Math.hypot(1, slope);
    const rise =
      moved +
      bend * bent * (1 - side * side) +
      (uneven * up * Math.tanh(turnOver * up)) / Math.tanh(turnOver);
    return {
      x: middle.x + side * half - (slope / length) * thick * up,
      y: middle.y - rise - (thick * up) / length,
    };
  };
}
