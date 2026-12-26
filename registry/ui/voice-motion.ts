// How loud a voice is, from 0 to 1. A function is asked once per frame and renders nothing, so it suits a voice that is
// going on; a number suits a state that stands still.
export type Loudness = number | (() => number);

// A voice comes at once and dies away softly, however fast the screen is.
const riseMs = 35;
const fallMs = 150;

export const easedLevel = (from: number, to: number, passed: number): number =>
  to + (from - to) * Math.exp(-passed / (to > from ? riseMs : fallMs));

const withinOne = (level: number) =>
  Number.isFinite(level) ? Math.min(1, Math.max(0, level)) : 0;

export const levelNow = (level: Loudness): number =>
  withinOne(typeof level === "function" ? level() : level);

// Of samples from -1 to 1. An ear hears in decibels: a quiet room is 0, a voice close to the microphone 1.
const quietest = -52;
const loudest = -14;

export function loudnessOf(samples: Float32Array): number {
  let sum = 0;
  for (const sample of samples) sum += sample * sample;
  const decibels = 10 * Math.log10(sum / Math.max(samples.length, 1));
  return withinOne((decibels - quietest) / (loudest - quietest));
}

export interface Springy {
  readonly at: number;
  readonly speed: number;
}

const stiffness = 260;
const damping = 17;
const stepMs = 4;

// Dough: it follows, goes a little too far and settles. In short steps, or a slow frame would throw it out of shape.
export function sprung(from: Springy, to: number, passed: number): Springy {
  let { at, speed } = from;
  for (let left = Math.min(passed, 64); left > 0; left -= stepMs) {
    const seconds = Math.min(left, stepMs) / 1000;
    speed += ((to - at) * stiffness - speed * damping) * seconds;
    at += speed * seconds;
  }
  return Math.abs(to - at) < 0.0005 && Math.abs(speed) < 0.005
    ? { at: to, speed: 0 }
    : { at, speed };
}

// Calls `draw` before every frame with the time since the last one.
export function everyFrame(draw: (passed: number) => void): () => void {
  let last = performance.now();
  let frame = requestAnimationFrame(function next(now) {
    draw(Math.max(0, now - last));
    last = now;
    frame = requestAnimationFrame(next);
  });
  return () => cancelAnimationFrame(frame);
}
