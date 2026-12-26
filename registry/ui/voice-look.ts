import { type Oval, oval, pathOf, type Point } from "./soft-shape";

export type VoiceState = "connecting" | "listening" | "thinking" | "speaking";

export interface Look {
  readonly left: Oval;
  readonly right: Oval;
  readonly mouth: Oval;
  readonly gaze: Point;
}

const shut: Oval = { wide: 8.8, over: -0.8, under: 2.6 };
const smiling: Oval = { wide: 9.2, over: 3.8, under: -2 };
const smile: Oval = { wide: 7, over: -0.6, under: 2.4 };
const open: Oval = { wide: 8.8, over: 1.8, under: 5 };
const ahead: Point = { x: 0, y: 0 };

const mixed = (from: number, to: number, share: number) =>
  from + (to - from) * share;

export const blended = (from: Oval, to: Oval, share: number): Oval => ({
  wide: mixed(from.wide, to.wide, share),
  over: mixed(from.over, to.over, share),
  under: mixed(from.under, to.under, share),
});

export interface Mood {
  readonly state: VoiceState;
  readonly deaf: boolean;
  readonly voice: number;
  // From 0 to 1, how much the eyes smile while it speaks.
  readonly joy: number;
  // For how long it has been in this state, in milliseconds.
  readonly since: number;
}

export function lookOf({ state, deaf, voice, joy, since }: Mood): Look {
  if (state === "connecting" || deaf)
    return { left: shut, right: shut, mouth: smile, gaze: { x: 0, y: 1 } };
  if (state === "thinking")
    return {
      left: { wide: 7.4, over: 5.4, under: 5 },
      right: { wide: 7.4, over: 3.2, under: 4.8 },
      mouth: smile,
      gaze: {
        x: 5 + 1.7 * Math.sin(since / 1300) + 0.8 * Math.sin(since / 2100),
        y: -7.5 + 0.9 * Math.sin(since / 1700),
      },
    };
  if (state === "listening") {
    const eye = {
      wide: 7.6 + voice * 0.5,
      over: 5.7 + voice * 1.1,
      under: 5.5 + voice * 0.5,
    };
    return { left: eye, right: eye, mouth: smile, gaze: ahead };
  }
  const eye = blended(
    {
      wide: 7.5 + voice * 0.7,
      over: 5.4,
      under: 5 - voice * 3,
    },
    smiling,
    joy,
  );
  return {
    left: eye,
    right: eye,
    mouth: blended(smile, open, voice),
    gaze: ahead,
  };
}

const settledAt = 0.004;
const settleMs = 65;

// What is almost there is there, so that a face at rest is not drawn again.
function closer(from: number, to: number, share: number): number {
  return Math.abs(to - from) < settledAt ? to : mixed(from, to, share);
}

export function followed(from: Look, to: Look, passed: number): Look {
  const share = 1 - Math.exp(-passed / settleMs);
  const shape = (own: Oval, next: Oval): Oval => ({
    wide: closer(own.wide, next.wide, share),
    over: closer(own.over, next.over, share),
    under: closer(own.under, next.under, share),
  });
  // The gaze takes its time, or the eyes would dart.
  const slowly = share / 2;
  return {
    left: shape(from.left, to.left),
    right: shape(from.right, to.right),
    mouth: shape(from.mouth, to.mouth),
    gaze: {
      x: closer(from.gaze.x, to.gaze.x, slowly),
      y: closer(from.gaze.y, to.gaze.y, slowly),
    },
  };
}

const eyeAside = 14.5;
const eyePieces = 20;

export const eyePath = (
  side: "left" | "right",
  eye: Oval,
  lid: number,
): string =>
  pathOf(
    oval(
      { x: side === "left" ? 50 - eyeAside : 50 + eyeAside, y: 39.5 },
      lid === 0 ? eye : blended(eye, shut, lid),
    ),
    eyePieces,
  );

export const mouthPath = (mouth: Oval): string =>
  pathOf(oval({ x: 50, y: 48 }, mouth), eyePieces);

const closingMs = 75;
const shutMs = 35;
const openingMs = 170;
const blinkMs = closingMs + shutMs + openingMs;
const apartMs = 24;
const quietMs = 700;

// How far the lid is down, so long after the blink has begun.
export function lidAt(passed: number): number {
  if (passed <= 0 || passed >= blinkMs) return 0;
  if (passed < closingMs) return 1 - (1 - passed / closingMs) ** 2;
  if (passed < closingMs + shutMs) return 1;
  const opened = (passed - closingMs - shutMs) / openingMs;
  return 1 - opened * opened * (3 - 2 * opened);
}

export interface Life {
  readonly lids: readonly [number, number];
  readonly joy: number;
}

// When it blinks and when its eyes smile. `chance` is `Math.random`, or a fixed row in a test.
export function livelyEyes(chance: () => number) {
  const between = (least: number, most: number) =>
    least + (most - least) * chance();
  let state: VoiceState | undefined;
  let blink = -Infinity;
  let late: readonly [number, number] = [0, 0];
  let next = 0;
  let lids: readonly [number, number] = [0, 0];
  let joyFrom = 0;
  let joyTo = 0;
  return (now: number, current: VoiceState, awake: boolean): Life => {
    if (current !== state) {
      state = current;
      if (lids[0] === 0 && lids[1] === 0) blink = -Infinity;
      next = Math.max(next, now + between(quietMs, 2500));
      joyFrom = now + between(1200, 3500);
      joyTo = joyFrom + between(900, 1700);
    }
    if (now >= joyTo) {
      joyFrom = now + between(2500, 6000);
      joyTo = joyFrom + between(900, 1700);
    }
    const smiles = current === "speaking" && now >= joyFrom;
    if (!awake || smiles) next = Math.max(next, now + quietMs);
    if (now >= next) {
      blink = now;
      const apart = between(0, apartMs);
      late = chance() < 0.5 ? [0, apart] : [apart, 0];
      next = now + (chance() < 0.16 ? blinkMs + 90 : between(2000, 6000));
    }
    lids = [lidAt(now - blink - late[0]), lidAt(now - blink - late[1])];
    return { lids, joy: smiles ? 1 : 0 };
  };
}
