export interface Span {
  readonly top: number;
  readonly bottom: number;
}

// Rows closer than this belong together, and the gap between them to the nearer one.
const closeGap = 8;

// The row at a height, or none on a heading and outside the list. The rows are in order.
export function rowAt(rows: readonly Span[], y: number): number | undefined {
  const after = rows.findIndex(({ bottom }) => y < bottom);
  const next = rows[after];
  if (next === undefined) return undefined;
  if (y >= next.top) return after;
  const previous = rows[after - 1];
  if (previous === undefined || next.top - previous.bottom > closeGap)
    return undefined;
  return y - previous.bottom < next.top - y ? after - 1 : after;
}

export interface MovingSpan extends Span {
  readonly topSpeed: number;
  readonly bottomSpeed: number;
}

export interface GroundState {
  readonly current: MovingSpan;
  // From 0 to 1 while the ground of the current row comes up.
  readonly shown: number;
  // That of the way it is on. It takes over that of a new way softly, so that the width does not jump.
  readonly force: number;
  readonly hover: MovingSpan;
}

export interface GroundGoal {
  readonly current: Span | undefined;
  // How far the ground was from there when it was sent, in heights of a row, also where the way is worked out anew.
  readonly rows: number;
  readonly hover: Span | undefined;
}

// The whole way of both grounds, known before it begins.
export interface GroundCourse {
  readonly states: readonly GroundState[];
  readonly ms: number;
}

interface Spring {
  // In seconds, how long one swing would take without damping.
  readonly period: number;
  // How much of the swing the damping takes away; 1 does not pass the goal.
  readonly ratio: number;
}

// What the force of a way decides, for the shortest and for the longest one.
interface Range {
  readonly soft: number;
  readonly strong: number;
}

interface SpringRange {
  readonly period: Range;
  readonly ratio: Range;
}

interface EndRange {
  readonly period: Range;
  // How far it would pass its goal without the other end, in pixels.
  readonly passes: Range;
}

// A piece of dough with a mass at each end. The row pulls the end in front; the end behind is pulled less and hangs on
// the dough between them, which has a length and a friction of its own. Together the ends pass the row by 0.5 px in front
// and 2 px behind on the shortest way, by 4 px and 10 px on the longest.
const front: EndRange = {
  period: { soft: 0.26, strong: 0.3 },
  passes: { soft: 0.27, strong: 2.5 },
};
const behind: EndRange = {
  period: { soft: 0.3, strong: 0.39 },
  passes: { soft: 3.3, strong: 10.5 },
};
const dough: SpringRange = {
  period: { soft: 0.34, strong: 0.34 },
  ratio: { soft: 0.6, strong: 0.1 },
};
const pointer: Spring = { period: 0.22, ratio: 0.8 };
// Drawn out by this share of its length, dough pulls back twice as hard.
const stiffensAt = 0.9;
const appearsInS = 0.04;
const takesForceInS = 0.04;

// In heights of a row: as far as the next row but one, across a heading, the ground goes the whole way.
const wholeWay = 2.6;

const stepS = 1 / 240;
const stepsPerState = 2;
const mostSteps = 480;
const stateMs = stepS * stepsPerState * 1000;

const pullOf = ({ period }: Spring) => ((2 * Math.PI) / period) ** 2;
const brakeOf = ({ period, ratio }: Spring) => (4 * Math.PI * ratio) / period;

const leastForce = 0.25;
// After this many rows more, about two thirds of what is left of the force are added.
const forceGrowsOver = 3.2;

// How much momentum a way gives, from its length in heights of a row: some for the next row, quickly more for the ones
// after it, and never more than 1.
export const forceOf = (rows: number) =>
  1 - (1 - leastForce) * Math.exp(-Math.max(rows - 1, 0) / forceGrowsOver);

const within = ({ soft, strong }: Range, force: number) =>
  soft + ((strong - soft) * (force - leastForce)) / (1 - leastForce);

// The damping with which a spring passes its goal by this share of its way.
function ratioFor(share: number): number {
  const decay = -Math.log(share);
  return decay / Math.hypot(Math.PI, decay);
}

export const heightOf = ({ top, bottom }: Span) => bottom - top;
export const middleOf = ({ top, bottom }: Span) => (top + bottom) / 2;

const clamp = (value: number, from = 0, to = 1) =>
  Math.min(Math.max(value, from), to);

const smooth = (share: number) => {
  const at = clamp(share);
  return at * at * (3 - 2 * at);
};

// How far one place is from another, in heights of a row.
export const rowsBetween = (from: Span, goal: Span) =>
  Math.abs(middleOf(goal) - middleOf(from)) / heightOf(goal);

export const resting = ({ top, bottom }: Span): MovingSpan => ({
  top,
  topSpeed: 0,
  bottom,
  bottomSpeed: 0,
});

function restsAt(at: MovingSpan, goal: Span | undefined): boolean {
  if (goal === undefined) return true;
  const away = Math.abs(goal.top - at.top) + Math.abs(goal.bottom - at.bottom);
  return away < 0.08 && Math.abs(at.topSpeed) + Math.abs(at.bottomSpeed) < 3;
}

// Moves the piece by one step of time.
function pullTo(goal: Span, from: Span, rows: number) {
  const height = heightOf(goal);
  const force = forceOf(rows);
  const way = clamp(rows, 1, wholeWay) * height;
  const down = middleOf(goal) >= middleOf(from);
  const endOf = ({ period, passes }: EndRange) => {
    const spring = {
      period: within(period, force),
      ratio: ratioFor(within(passes, force) / way),
    };
    return { pull: pullOf(spring), brake: brakeOf(spring) };
  };
  const ahead = endOf(front);
  const after = endOf(behind);
  const [upper, lower] = down ? [after, ahead] : [ahead, after];
  const between = {
    period: within(dough.period, force),
    ratio: within(dough.ratio, force),
  };
  const hold = pullOf(between);
  const friction = brakeOf(between);
  return ({ top, topSpeed, bottom, bottomSpeed }: MovingSpan): MovingSpan => {
    const drawn = (bottom - top - height) / height;
    const strain =
      hold * height * drawn * (1 + (drawn / stiffensAt) ** 2) +
      friction * (bottomSpeed - topSpeed);
    const upperSpeed =
      topSpeed +
      (upper.pull * (goal.top - top) - upper.brake * topSpeed + strain / 2) *
        stepS;
    const lowerSpeed =
      bottomSpeed +
      (lower.pull * (goal.bottom - bottom) -
        lower.brake * bottomSpeed -
        strain / 2) *
        stepS;
    return {
      top: top + upperSpeed * stepS,
      topSpeed: upperSpeed,
      bottom: bottom + lowerSpeed * stepS,
      bottomSpeed: lowerSpeed,
    };
  };
}

// The ground under the pointer keeps its shape.
function followTo(goal: Span) {
  const pull = pullOf(pointer);
  const brake = brakeOf(pointer);
  const speedOf = (at: number, speed: number, to: number) =>
    speed + (pull * (to - at) - brake * speed) * stepS;
  return ({ top, topSpeed, bottom, bottomSpeed }: MovingSpan): MovingSpan => {
    const upperSpeed = speedOf(top, topSpeed, goal.top);
    const lowerSpeed = speedOf(bottom, bottomSpeed, goal.bottom);
    return {
      top: top + upperSpeed * stepS,
      topSpeed: upperSpeed,
      bottom: bottom + lowerSpeed * stepS,
      bottomSpeed: lowerSpeed,
    };
  };
}

const stays = (at: MovingSpan) => at;

// A ground without a goal stays where it is.
export function groundCourse(
  from: GroundState,
  goal: GroundGoal,
): GroundCourse {
  const pulled =
    goal.current === undefined
      ? stays
      : pullTo(goal.current, from.current, goal.rows);
  const force = forceOf(goal.rows);
  const follows = goal.hover === undefined ? stays : followTo(goal.hover);
  const settled = ({ current, shown, hover }: GroundState) =>
    restsAt(current, goal.current) &&
    (goal.current === undefined || shown > 0.99) &&
    restsAt(hover, goal.hover);
  const appears = 1 - Math.exp(-stepS / appearsInS);
  const takes = 1 - Math.exp(-stepS / takesForceInS);
  const states = [from];
  let state = from;
  for (let step = 1; step <= mostSteps && !settled(state); step += 1) {
    const { current, shown, hover } = state;
    state = {
      current: pulled(current),
      shown: shown + (1 - shown) * appears,
      force: state.force + (force - state.force) * takes,
      hover: follows(hover),
    };
    if (step % stepsPerState === 0) states.push(state);
  }
  if (states.length > 1)
    states.push({
      current: resting(goal.current ?? state.current),
      shown: 1,
      force,
      hover: resting(goal.hover ?? state.hover),
    });
  return { states, ms: (states.length - 1) * stateMs };
}

// What the browser shows between two states of a course.
export function stateAt({ states }: GroundCourse, ms: number) {
  const place = clamp(ms / stateMs, 0, states.length - 1);
  const index = Math.floor(place);
  const one = states[index];
  const next = states[index + 1] ?? one;
  if (one === undefined || next === undefined) return undefined;
  const between = (from: number, to: number) =>
    from + (to - from) * (place - index);
  const spanBetween = (from: MovingSpan, to: MovingSpan): MovingSpan => ({
    top: between(from.top, to.top),
    topSpeed: between(from.topSpeed, to.topSpeed),
    bottom: between(from.bottom, to.bottom),
    bottomSpeed: between(from.bottomSpeed, to.bottomSpeed),
  });
  return {
    current: spanBetween(one.current, next.current),
    shown: between(one.shown, next.shown),
    force: between(one.force, next.force),
    hover: spanBetween(one.hover, next.hover),
  };
}

// Beyond the whole way it would cross rows that have nothing to do with it: it sinks where it is and comes up again this
// close to its row, in heights of a row, and on its way already. There it is as long and as fast as a ground that comes
// the whole way would be, so that rows on either side of the border feel alike, and longer and faster from further away.
const lastWay = 1.25;
const comesUpAt: Range = { soft: 1.03, strong: 1.2 };
const comesUpSpeed: Range = { soft: 700, strong: 790 };

export function nearStart(from: Span, goal: Span): MovingSpan | undefined {
  const rows = rowsBetween(from, goal);
  if (rows <= wholeWay) return undefined;
  const height = heightOf(goal);
  const side = Math.sign(middleOf(goal) - middleOf(from));
  const middle = middleOf(goal) - side * lastWay * height;
  const force = forceOf(rows);
  const half = (height * within(comesUpAt, force)) / 2;
  const speed = side * within(comesUpSpeed, force);
  return {
    top: middle - half,
    topSpeed: speed,
    bottom: middle + half,
    bottomSpeed: speed,
  };
}

// The eye takes the ground for arrived this close to the row, as far as the strongest way swings past it, and slower than
// this, before it has settled.
const closePx = 7;
const slow = 150;

export function arrivalMs({ states, ms }: GroundCourse, goal: Span): number {
  const arrived = states.findIndex(
    ({ current }) =>
      Math.abs(middleOf(current) - middleOf(goal)) < closePx &&
      Math.abs(current.topSpeed + current.bottomSpeed) / 2 < slow,
  );
  return arrived === -1 ? ms : arrived * stateMs;
}

// How much of a row lies on the ground of the current one, from 0 to 1.
export const coverOf = (row: Span, { current, shown }: GroundState) =>
  shown *
  clamp(
    (Math.min(row.bottom, current.bottom) - Math.max(row.top, current.top)) /
      heightOf(row),
  );

// The room a list has at each side, which only the strongest way fills.
const bulgePx = 4;
const bulgesAt = 0.04;

// What the piece gains in length it loses in width and in thickness alike, so the width goes with one over the root of
// the length. Shorter than its row it bulges, as far as the force of its way lets it.
export function widthOf(
  { current, force }: GroundState,
  height: number,
  width: number,
): number {
  const long = heightOf(current) / height;
  return long >= 1
    ? width / long ** 0.5
    : width + 2 * bulgePx * force * Math.tanh((1 - long) / bulgesAt);
}

// From -1 to 1, which way the piece moves and how fast.
export const leanOf = ({ topSpeed, bottomSpeed }: MovingSpan) =>
  Math.tanh((topSpeed + bottomSpeed) / 1000);

// How far the ground under the pointer reaches in under the other one, so that no round corner shows a gap.
const tuckPx = 14;
// Once only this share of it is free, it has the colour of the ground that covers it.
const dyedAt = 0.35;

export interface Uncovered {
  readonly span: Span;
  // From 0 to 1: how much of it is still free, and how much of its own colour it has left.
  readonly room: number;
  readonly own: number;
  // It is gone only when nothing of it can be seen any more.
  readonly shown: number;
}

// What is left of the ground under the pointer when the other one lies down over it. It stays in its place, and the last
// of it draws in to the edge of the one above, so that it never ends as a strip. `most` is the room it had before:
// in the row where both end up, nothing comes out again while the piece trembles.
export function uncovered(
  { current, hover }: GroundState,
  goal: Span | undefined,
  most: number,
): Uncovered {
  const height = heightOf(hover);
  const under = hover.bottom - current.bottom;
  const over = current.top - hover.top;
  const free = clamp(Math.max(under, over) / height);
  // Only what has come to the row can be taken in; on its way there it lies whole under the other one.
  const away =
    goal === undefined ? 0 : Math.abs(middleOf(hover) - middleOf(goal));
  const room = Math.min(1 - (1 - free) * smooth(1.4 - away / tuckPx), most);
  const look = {
    room,
    own: smooth((room - dyedAt) / (1 - dyedAt)),
    shown: clamp(room / 0.04),
  };
  if (room === 1) return { ...look, span: hover };
  const out = room * smooth(room / 0.4) * height;
  const span =
    under > over
      ? {
          top: Math.max(current.bottom - tuckPx, hover.top),
          bottom: current.bottom + out,
        }
      : {
          top: current.top - out,
          bottom: Math.min(current.top + tuckPx, hover.bottom),
        };
  return { ...look, span };
}

export interface GroundSize {
  readonly radius: number;
  // Its width now, and that of the list, which its box has.
  readonly across: number;
  readonly width: number;
}

const px = (value: number) => `${value.toFixed(2)}px`;

// The box of a ground is as high as the place it goes to and is scaled about the middle of that place, which is also the
// middle of a press. Its corners stay round; the end behind runs out into a tip, the one in front stays full.
export function groundShape(
  span: Span,
  to: Span,
  { radius, across, width }: GroundSize,
  lean = 0,
) {
  const height = heightOf(to);
  const middle = middleOf(to);
  const long = Math.max(heightOf(span) / height, 0.001);
  const wide = across / width;
  const round = Math.min(radius, height / 2, (long * height) / 2);
  const most = clamp((long - 1) / 1.4) * Math.abs(lean);
  const corner = (tip: number) => ({
    x: px((round + tip * across * 0.34) / wide),
    y: px((round + tip * ((long * height) / 2 - round)) / long),
  });
  const upper = corner(lean > 0 ? most : 0);
  const lower = corner(lean < 0 ? most : 0);
  return {
    transform: `translateY(${(span.top - middle * (1 - long)).toFixed(3)}px) scale(${wide.toFixed(5)}, ${long.toFixed(5)})`,
    borderRadius: `${upper.x} ${upper.x} ${lower.x} ${lower.x} / ${upper.y} ${upper.y} ${lower.y} ${lower.y}`,
  };
}
