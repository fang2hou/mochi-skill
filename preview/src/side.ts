import { useSyncExternalStore } from "react";
import { afterPaint } from "./loading";

export const sides = ["system", "light", "dark"] as const;

export type Side = (typeof sides)[number];

// index.html reads the same key before the first paint.
const storageKey = "preview-side";

const root = document.documentElement;
const systemIsDark = matchMedia("(prefers-color-scheme: dark)");
const listeners = new Set<() => void>();

// The bar of the browser: the meta of the chosen side counts for every system, the other one for none.
const bars = [
  ...document.querySelectorAll<HTMLMetaElement>("meta[name=theme-color]"),
].map((meta) => ({ meta, media: meta.media }));

function paintBar(side: Side) {
  for (const { meta, media } of bars)
    meta.media =
      side === "system" ? media : media.includes(side) ? "all" : "not all";
}

const isSide = (value: string | null): value is Side =>
  sides.some((side) => side === value);

function remembered(): Side {
  try {
    const stored = localStorage.getItem(storageKey);
    return isSide(stored) ? stored : "system";
  } catch {
    return "system";
  }
}

let current = remembered();
let shown = current;
paintBar(current);

const tell = () => {
  for (const listener of listeners) listener();
};

// Works out the colours of the whole page anew.
function show() {
  shown = current;
  root.classList.remove("light", "dark");
  if (shown !== "system") root.classList.add(shown);
  // Every ink of the page would fade, each frame on a thread that is busy, and be pale until it is done.
  for (const animation of document.getAnimations())
    if (animation instanceof CSSTransition && !animation.currentTime)
      animation.finish();
  paintBar(shown);
  tell();
}

export function setSide(side: Side) {
  if (side === current) return;
  current = side;
  try {
    localStorage.setItem(storageKey, side);
  } catch {
    // Without storage the choice lasts as long as the page.
  }
  tell();
  afterPaint(show);
}

systemIsDark.addEventListener("change", tell);

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export function useSide(): Side {
  return useSyncExternalStore(subscribe, () => current);
}

const isDark = () =>
  shown === "dark" || (shown === "system" && systemIsDark.matches);

export function useIsDark(): boolean {
  return useSyncExternalStore(subscribe, isDark);
}
