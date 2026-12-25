import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { still } from "../../registry/ui/glide";
import { tokenMs } from "../../registry/ui/presence";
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

const wantsDark = () =>
  current === "dark" || (current === "system" && systemIsDark.matches);
const isDark = () => root.classList.contains("dark");

// The class says the side also where the system chooses it: its change would otherwise be seen before it can pass over.
const nameSide = () => {
  root.classList.toggle("dark", wantsDark());
  root.classList.toggle("light", !wantsDark());
};
nameSide();
paintBar(current);

const tell = () => {
  for (const listener of listeners) listener();
};

// Works out the colours of the whole page anew.
function turn() {
  nameSide();
  // Every ink of the page would fade, each frame on a thread that is busy, and be pale until it is done.
  for (const animation of document.getAnimations())
    if (animation instanceof CSSTransition && !animation.currentTime)
      animation.finish();
  paintBar(current);
  flushSync(tell);
}

let passing = false;

// The old picture of the page fades over the living one, which has the new colours from the start. To work the colours
// out for every frame would take a long page far longer than a frame.
function passOver() {
  if (passing) return;
  if (wantsDark() === isDark() || still() || !document.startViewTransition) {
    turn();
    return;
  }
  passing = true;
  const passage = document.startViewTransition(() => {
    // Only the old picture is taken: a page that is shown as a picture itself answers no press.
    root.style.viewTransitionName = "none";
    turn();
  });
  passage.ready.then(
    () => {
      const fade = root.animate(
        { opacity: [1, 0] },
        {
          duration: tokenMs("--duration-screen", document),
          easing: getComputedStyle(root).getPropertyValue("--ease").trim(),
          fill: "both",
          pseudoElement: "::view-transition-old(root)",
        },
      );
      // The page behind the picture has its new colours painted first, however long it is.
      fade.pause();
      requestAnimationFrame(() => requestAnimationFrame(() => fade.play()));
    },
    // A page that is not seen has turned without a passage.
    () => undefined,
  );
  void passage.finished.finally(() => {
    passing = false;
    root.style.viewTransitionName = "";
    // Pressed again meanwhile.
    if (wantsDark() !== isDark()) passOver();
  });
}

// Within a pixel of its place a ground has arrived for the eye; its spring settles for a while after that.
const onItsWay = (thumb: HTMLElement) => {
  if (thumb.getAnimations().length === 0) return false;
  const now = getComputedStyle(thumb);
  const rest = thumb.style.getPropertyValue("--ground-shift");
  const shift = Number.parseFloat(now.getPropertyValue("--ground-shift"));
  const stretch = Number(now.getPropertyValue("--ground-stretch"));
  return (
    Math.abs(shift - Number.parseFloat(rest)) > 1 ||
    Math.abs(stretch - 1) * thumb.offsetWidth > 1
  );
};

// The ground of the control that was pressed arrives first, or the old picture would show it halfway beside itself.
function onceArrived() {
  const thumbs = document.querySelectorAll<HTMLElement>(".ui-selection-thumb");
  if ([...thumbs].some(onItsWay)) requestAnimationFrame(onceArrived);
  else passOver();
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
  afterPaint(onceArrived);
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

export function useIsDark(): boolean {
  return useSyncExternalStore(subscribe, isDark);
}
