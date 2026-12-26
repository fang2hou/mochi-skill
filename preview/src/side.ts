import { useSyncExternalStore } from "react";
import {
  addLook,
  passOver,
  passOverAfterPress,
  useShownLook,
} from "./look-passage";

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

const wantsDark = () =>
  current === "dark" || (current === "system" && systemIsDark.matches);
const isDark = () => root.classList.contains("dark");

// The class says the side also where the system chooses it: its change would otherwise be seen before it can pass over.
addLook({
  isShown: () => wantsDark() === isDark(),
  show: () => {
    root.classList.toggle("dark", wantsDark());
    root.classList.toggle("light", !wantsDark());
    paintBar(current);
  },
});

export function setSide(side: Side) {
  if (side === current) return;
  current = side;
  try {
    localStorage.setItem(storageKey, side);
  } catch {
    // Without storage the choice lasts as long as the page.
  }
  for (const listener of listeners) listener();
  passOverAfterPress();
}

systemIsDark.addEventListener("change", () => {
  if (current === "system") passOver();
});

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export function useSide(): Side {
  return useSyncExternalStore(subscribe, () => current);
}

export const useIsDark = (): boolean => useShownLook(isDark);
