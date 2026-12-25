"use client";

import {
  animate,
  type AnimationPlaybackControls,
  type MotionValue,
  motion,
  motionValue,
  useTransform,
} from "motion/react";
import { useLayoutEffect, useRef, useState } from "react";
import { leading, still, trailing } from "./glide";
import { litItem, mostlyOn, type Stretch } from "./ground-arrival";
import { pressScale } from "./press";
import "./selection-thumb.css";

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

const isMoving = ({ moves }: Glide) =>
  moves.some(({ state }) => state === "running");

function moveTo(glide: Glide, left: number, right: number, glides: boolean) {
  const [oldLeft, oldRight] = glide.target ?? [];
  if (oldLeft === left && oldRight === right) return;
  const moving = isMoving(glide);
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

interface Item extends Stretch {
  readonly item: HTMLElement;
  readonly inks: readonly {
    readonly element: HTMLElement;
    readonly left: number;
  }[];
}

// How a tab, a radio and an item of our own say that they are the selected one.
const selectedItem =
  ":scope > :is([data-selected], [data-active], [data-checked])";

export interface SelectionThumbProps {
  // Tracks with the same name on different screens hand the background over to each other.
  readonly group?: string;
}

// The background of the selected item in a row of tabs or segments. Put it first in the track, which is positioned; it
// finds the selected item by itself. It is laid out once per selection; the movement itself is a transform.
export function SelectionThumb({ group }: SelectionThumbProps) {
  const thumb = useRef<HTMLSpanElement>(null);
  const [glide] = useState(() =>
    group === undefined ? newGlide() : sharedGlide(group),
  );
  const [box, setBox] = useState<Box>();
  const width = box?.width ?? 1;

  useLayoutEffect(() => {
    const track = thumb.current?.parentElement;
    if (track === null || track === undefined) return undefined;
    let item: HTMLElement | null = null;
    let items: readonly Item[] = [];
    let lit: HTMLElement | undefined;
    // The sheet lights the selected item by itself, also where no script runs; `data-ground-moves` holds it back until
    // the background is there. On its way only the ink answers: `data-on-ground` is on an item that is mostly
    // covered, and the words of the class `ui-ground-ink` change colour along the edges.
    const light = () => {
      const moving = isMoving(glide);
      const ground = { start: glide.left.get(), end: glide.right.get() };
      const speed = Math.max(
        Math.abs(glide.left.getVelocity()),
        Math.abs(glide.right.getVelocity()),
      );
      const chosen = items.find((each) => each.item === item);
      lit = litItem(lit, chosen, { ...ground, moving, speed });
      track.toggleAttribute(
        "data-ground-moves",
        chosen !== undefined && lit === undefined,
      );
      for (const each of items) {
        const met =
          moving && ground.end > each.start && ground.start < each.end;
        each.item.toggleAttribute(
          "data-on-ground",
          met && mostlyOn(ground, each),
        );
        each.item.toggleAttribute("data-ground-crosses", met);
        if (!met) continue;
        for (const { element, left } of each.inks) {
          const { style } = element;
          style.setProperty("--ground-from", `${ground.start - left}px`);
          style.setProperty("--ground-to", `${ground.end - left}px`);
        }
      }
    };
    const place = (glides: boolean) => {
      if (item === null) {
        setBox(undefined);
        light();
        return;
      }
      const { offsetLeft, offsetTop, offsetWidth } = item;
      // Nothing to measure while the screen lies under another page.
      if (offsetWidth === 0) return;
      // Not `offsetHeight`, which is rounded and leaves uneven room at a browser zoom.
      const height = parseFloat(getComputedStyle(item).height);
      setBox((now) =>
        now?.top === offsetTop &&
        now.width === offsetWidth &&
        now.height === height
          ? now
          : { top: offsetTop, width: offsetWidth, height },
      );
      items = [...track.children].flatMap((child) =>
        child instanceof HTMLElement && child !== thumb.current
          ? {
              item: child,
              start: child.offsetLeft,
              end: child.offsetLeft + child.offsetWidth,
              inks: [
                ...child.querySelectorAll<HTMLElement>(".ui-ground-ink"),
              ].map((element) => ({
                element,
                left: child.offsetLeft + element.offsetLeft,
              })),
            }
          : [],
      );
      moveTo(glide, offsetLeft, offsetLeft + offsetWidth, glides);
      light();
      for (const move of glide.moves) void move.finished.then(light);
    };
    const resize = new ResizeObserver(() => place(false));
    const watchSizes = () => {
      resize.disconnect();
      resize.observe(track);
      for (const child of track.children)
        if (child !== thumb.current) resize.observe(child);
    };
    const follow = () => {
      const next = track.querySelector<HTMLElement>(selectedItem);
      const changed = next !== item;
      item = next;
      // Before anything is measured, or the ink of the new item would already be on its way.
      if (changed && next !== null && glide.target !== undefined && !still())
        track.setAttribute("data-ground-moves", "");
      place(changed);
    };
    // Its callback runs before the next paint, so the background never lags a frame behind the label.
    const selection = new MutationObserver((records) => {
      if (records.some(({ type }) => type === "childList")) watchSizes();
      follow();
    });
    selection.observe(track, {
      childList: true,
      subtree: true,
      attributeFilter: ["data-selected", "data-active", "data-checked"],
    });
    follow();
    watchSizes();
    const watching = [glide.left, glide.right].map((edge) =>
      edge.on("change", light),
    );
    return () => {
      for (const stop of watching) stop();
      track.removeAttribute("data-ground-moves");
      for (const { item: each } of items) {
        each.removeAttribute("data-on-ground");
        each.removeAttribute("data-ground-crosses");
      }
      selection.disconnect();
      resize.disconnect();
    };
  }, [glide]);

  const scaleX = useTransform(() =>
    Math.max(0.01, (glide.right.get() - glide.left.get()) / width),
  );
  // The corners keep their shape while the background is stretched.
  const borderRadius = useTransform(
    scaleX,
    (scale) => `calc(var(--thumb-radius) / ${scale}) / var(--thumb-radius)`,
  );
  return (
    <motion.span
      ref={thumb}
      className="ui-selection-thumb"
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
        ...{ "--press-scale": pressScale(width, box?.height ?? 1) },
      }}
    />
  );
}
