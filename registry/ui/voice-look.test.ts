import { expect, test } from "bun:test";
import { followed, lidAt, livelyEyes, lookOf } from "./voice-look";

// The same row of numbers in every run.
function row(seed: number) {
  let at = seed;
  return () => {
    at = (at * 16_807) % 2_147_483_647;
    return at / 2_147_483_647;
  };
}

const frame = 1000 / 60;

function blinks(
  minutes: number,
  awake: boolean,
): readonly { readonly from: number; readonly apart: number }[] {
  const live = livelyEyes(row(7));
  const found: { from: number; apart: number }[] = [];
  let shut = [false, false];
  for (let now = 0; now < minutes * 60_000; now += frame) {
    const { lids } = live(now, "listening", awake);
    const [left, right] = lids.map((lid) => lid > 0);
    const last = found.at(-1);
    if ((left || right) && !shut[0] && !shut[1])
      found.push({ from: now, apart: 0 });
    else if (
      last &&
      left &&
      right &&
      !(shut[0] && shut[1]) &&
      now - last.from < 60
    )
      last.apart = now - last.from;
    shut = [left ?? false, right ?? false];
  }
  return found;
}

test("it blinks every few seconds, unevenly, now and then twice", () => {
  const all = blinks(20, true);
  const pauses = all
    .slice(1)
    .map(({ from }, index) => from - (all[index]?.from ?? 0));
  const twice = pauses.filter((pause) => pause < 600);
  const others = pauses.filter((pause) => pause >= 600);
  expect(twice.length / pauses.length).toBeGreaterThan(0.05);
  expect(twice.length / pauses.length).toBeLessThan(0.3);
  expect(Math.min(...others)).toBeGreaterThan(1900);
  expect(Math.max(...others)).toBeLessThan(6100);
  expect(
    new Set(others.map((pause) => Math.round(pause / 100))).size,
  ).toBeGreaterThan(20);
  expect(Math.max(...all.map(({ apart }) => apart))).toBeLessThanOrEqual(
    2 * frame + 0.01,
  );
});

test("closed eyes do not blink, and neither does a change of state", () => {
  expect(blinks(2, false)).toEqual([]);
  const live = livelyEyes(row(3));
  let since = 0;
  let state: "listening" | "speaking" = "listening";
  let before = 0;
  for (let now = 0; now < 120_000; now += frame) {
    if (now - since > 1700) {
      state = state === "listening" ? "speaking" : "listening";
      since = now;
    }
    const lid = Math.max(...live(now, state, true).lids);
    if (lid > 0 && before === 0) expect(now - since).toBeGreaterThan(400);
    before = lid;
  }
});

test("a lid closes quickly and opens slower", () => {
  const times = Array.from({ length: 300 }, (_, at) => lidAt(at));
  const closed = times.indexOf(1);
  const opened = times.length - times.lastIndexOf(1);
  expect(closed).toBeLessThan(100);
  expect(times.lastIndexOf(1)).toBeLessThan(130);
  expect(opened).toBeGreaterThan(closed);
  expect([times[0], times.at(-1)]).toEqual([0, 0]);
});

test("a look arrives and then rests", () => {
  const mood = { deaf: false, voice: 0, joy: 0, since: 0 };
  const to = lookOf({ ...mood, state: "speaking" });
  let look = lookOf({ ...mood, state: "thinking" });
  for (let at = 0; at < 120; at++) look = followed(look, to, frame);
  expect(look).toEqual(to);
});
