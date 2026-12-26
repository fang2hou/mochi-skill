import { expect, test } from "bun:test";
import { easedLevel, levelNow, loudnessOf, sprung } from "./voice-motion";

test("a voice comes faster than it goes, at any rate of frames", () => {
  expect(easedLevel(0, 1, 30)).toBeGreaterThan(1 - easedLevel(1, 0, 30));
  const inOne = easedLevel(1, 0, 40);
  const inTwo = easedLevel(easedLevel(1, 0, 20), 0, 20);
  expect(inTwo).toBeCloseTo(inOne, 10);
});

test("a level stays between nothing and all", () => {
  expect([levelNow(3), levelNow(() => -1), levelNow(Number.NaN)]).toEqual([
    1, 0, 0,
  ]);
});

test("silence is nothing, a loud voice all, and the rest between", () => {
  const tone = (height: number) =>
    Float32Array.from({ length: 512 }, (_, at) => height * Math.sin(at / 4));
  expect(loudnessOf(new Float32Array(512))).toBe(0);
  expect(loudnessOf(tone(0.9))).toBe(1);
  expect(loudnessOf(tone(0.05))).toBeGreaterThan(0.3);
  expect(loudnessOf(tone(0.05))).toBeLessThan(0.7);
});

test("dough goes too far once and comes to rest, also after a slow frame", () => {
  let dough = { at: 0, speed: 0 };
  let farthest = 0;
  for (let frame = 0; frame < 90; frame++) {
    dough = sprung(dough, 1, frame === 3 ? 400 : 16);
    farthest = Math.max(farthest, dough.at);
  }
  expect(farthest).toBeGreaterThan(1.02);
  expect(farthest).toBeLessThan(1.4);
  expect(dough).toEqual({ at: 1, speed: 0 });
});
