import { useSyncExternalStore } from "react";

export type Speed = "1" | "0.25";

const nativeNow = performance.now.bind(performance);
const nativeFrame = window.requestAnimationFrame.bind(window);

let speed: Speed = "1";
let rate = 1;
let realStart = 0;
let shownStart = 0;
const listeners = new Set<() => void>();

const shownTime = (real: number) => shownStart + (real - realStart) * rate;
const realTime = (shown: number) => realStart + (shown - shownStart) / rate;

// `motion` moves by the clock of the frames, so that clock runs slower with everything else. It keeps the functions it
// finds when it loads: this file is the first import of the page.
performance.now = () => shownTime(nativeNow());
window.requestAnimationFrame = (callback) =>
  nativeFrame((real) => callback(shownTime(real)));

// `motion` also starts the animations of the browser by that clock, and the browser has only its own: an animation would
// begin in its middle or at its end. Our own parts say a time of the browser, which stays as it is.
const startTime = Object.getOwnPropertyDescriptor(
  Animation.prototype,
  "startTime",
);
if (startTime?.set !== undefined) {
  Object.defineProperty(Animation.prototype, "startTime", {
    ...startTime,
    set(this: Animation, shown: CSSNumberish | null) {
      const real = nativeNow();
      const isSlowed =
        typeof shown === "number" &&
        Math.abs(shown - shownTime(real)) < Math.abs(shown - real);
      startTime.set?.call(this, isSlowed ? realTime(shown) : shown);
    },
  });
}

function slowAnimations() {
  for (const animation of document.getAnimations())
    if (animation.playbackRate !== rate) animation.playbackRate = rate;
  if (rate !== 1) nativeFrame(slowAnimations);
}

export function setSpeed(next: Speed) {
  if (next === speed) return;
  const real = nativeNow();
  shownStart = shownTime(real);
  realStart = real;
  const wasSlow = rate !== 1;
  speed = next;
  rate = Number(next);
  if (!wasSlow || rate === 1) slowAnimations();
  for (const listener of listeners) listener();
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export function useSpeed(): Speed {
  return useSyncExternalStore(subscribe, () => speed);
}
