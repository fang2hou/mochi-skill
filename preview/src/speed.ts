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

// `motion` moves by the clock of the frames, so that clock runs slower with everything else. It keeps the functions it
// finds when it loads: this file is the first import of the page.
performance.now = () => shownTime(nativeNow());
window.requestAnimationFrame = (callback) =>
  nativeFrame((real) => callback(shownTime(real)));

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
