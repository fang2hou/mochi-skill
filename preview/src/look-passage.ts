import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { still } from "../../registry/ui/glide";
import { tokenMs } from "../../registry/ui/presence";
import { afterPaint } from "./loading";

// How the whole page passes from one look to another, by its side or by its theme.
interface Look {
  readonly isShown: () => boolean;
  readonly show: () => void;
}

const root = document.documentElement;
const looks: Look[] = [];
const listeners = new Set<() => void>();
let version = 0;

const isShown = () => looks.every((look) => look.isShown());

export function addLook(look: Look) {
  looks.push(look);
  look.show();
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const useShownLook = <Value>(read: () => Value): Value =>
  useSyncExternalStore(subscribe, read);

// For what reads the colours itself: another number for every look the page has had.
export const useLookVersion = (): number => useShownLook(() => version);

// Works out the colours of the whole page anew.
export function showLooks() {
  for (const look of looks) look.show();
  version += 1;
  // Every ink of the page would fade, each frame on a thread that is busy, and be pale until it is done.
  for (const animation of document.getAnimations())
    if (animation instanceof CSSTransition && !animation.currentTime)
      animation.finish();
  flushSync(() => {
    for (const listener of listeners) listener();
  });
}

let passing = false;

// The old picture of the page fades over the living one, which has the new colours from the start. To work the colours
// out for every frame would take a long page far longer than a frame.
export function passOver() {
  if (passing) return;
  if (isShown() || still() || !document.startViewTransition) {
    showLooks();
    return;
  }
  passing = true;
  const passage = document.startViewTransition(() => {
    // Only the old picture is taken: a page that is shown as a picture itself answers no press.
    root.style.viewTransitionName = "none";
    showLooks();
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
    if (!isShown()) passOver();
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

export const passOverAfterPress = () => afterPaint(onceArrived);
