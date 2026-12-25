import {
  animate,
  type AnimationPlaybackControls,
  type MotionValue,
  motion,
  motionValue,
  useTransform,
} from "motion/react";
import { useLayoutEffect, useRef, useState } from "react";
import { leading, still, trailing } from "./glide.ts";

interface Glide {
  readonly left: MotionValue<number>;
  readonly right: MotionValue<number>;
  target?: readonly [left: number, right: number];
  moves: readonly AnimationPlaybackControls[];
}

const newGlide = (): Glide => ({
  left: motionValue(0),
  right: motionValue(0),
  moves: [],
});

// Tracks that stand for each other on different screens share one, so the background glides from screen to screen.
const shared = new Map<string, Glide>();

function sharedGlide(name: string): Glide {
  const glide = shared.get(name) ?? newGlide();
  shared.set(name, glide);
  return glide;
}

function moveTo(glide: Glide, left: number, right: number, glides: boolean) {
  const [oldLeft, oldRight] = glide.target ?? [];
  if (oldLeft === left && oldRight === right) return;
  const moving = glide.moves.some(({ state }) => state === "running");
  glide.target = [left, right];
  for (const move of glide.moves) move.stop();
  if (oldLeft === undefined || !(glides || moving) || still()) {
    glide.left.jump(left);
    glide.right.jump(right);
    glide.moves = [];
    return;
  }
  const forward = left > glide.left.get();
  glide.moves = [
    animate(glide.left, left, forward ? trailing : leading),
    animate(glide.right, right, forward ? leading : trailing),
  ];
}

interface Box {
  readonly top: number;
  readonly width: number;
  readonly height: number;
}

// The background of the selected item in a row of tabs or segments. Put it first in the track, which is positioned, and
// mark the selected item with `data-selected`. It is laid out once per selection; the movement itself is a transform.
export function SelectionThumb({
  selected,
  group,
}: {
  readonly selected: string | undefined;
  readonly group?: string;
}) {
  const thumb = useRef<HTMLSpanElement>(null);
  const [glide] = useState(() =>
    group === undefined ? newGlide() : sharedGlide(group),
  );
  const [box, setBox] = useState<Box>();
  const width = box?.width ?? 1;

  useLayoutEffect(() => {
    const track = thumb.current?.parentElement;
    const item = track?.querySelector<HTMLElement>(":scope > [data-selected]");
    if (track === null || track === undefined) return undefined;
    if (item === null || item === undefined) {
      setBox(undefined);
      return undefined;
    }
    const place = (glides: boolean) => {
      const { offsetLeft, offsetTop, offsetWidth, offsetHeight } = item;
      // Nothing to measure while the screen lies under another page.
      if (offsetWidth === 0) return;
      setBox((now) =>
        now?.top === offsetTop &&
        now.width === offsetWidth &&
        now.height === offsetHeight
          ? now
          : { top: offsetTop, width: offsetWidth, height: offsetHeight },
      );
      moveTo(glide, offsetLeft, offsetLeft + offsetWidth, glides);
    };
    place(true);
    const resize = new ResizeObserver(() => place(false));
    resize.observe(track);
    resize.observe(item);
    return () => resize.disconnect();
  }, [glide, selected]);

  const scaleX = useTransform(() =>
    Math.max(0.01, (glide.right.get() - glide.left.get()) / width),
  );
  // The corners keep their shape while the background is stretched.
  const borderRadius = useTransform(
    scaleX,
    (scale) => `calc(var(--radius-button) / ${scale}) / var(--radius-button)`,
  );
  return (
    <motion.span
      ref={thumb}
      className="selection-thumb"
      aria-hidden
      hidden={box === undefined}
      style={{
        top: box?.top,
        width,
        height: box?.height,
        x: glide.left,
        scaleX,
        borderRadius,
        originX: 0,
      }}
    />
  );
}
