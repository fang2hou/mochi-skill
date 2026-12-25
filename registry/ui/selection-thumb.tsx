"use client";

import { useLayoutEffect, useRef } from "react";
import { still } from "./glide";
import type { Stretch } from "./ground-arrival";
import { GroundCopy, type Place } from "./ground-copy";
import { GroundWindow, isSliding, type Slide, slidMs } from "./ground-window";
import { pressScale } from "./press";
import { thumbCourse } from "./thumb-course";
import "./selection-thumb.css";

interface Glide {
  target?: Stretch;
  slide?: Slide;
}

// Tracks that stand for each other on different screens share one, so the background glides from screen to screen.
const shared = new Map<string, Glide>();

function sharedGlide(name: string): Glide {
  const glide = shared.get(name) ?? {};
  shared.set(name, glide);
  return glide;
}

// How a tab, a radio and an item of our own say that they are the selected one.
const selectedBy = ["data-selected", "data-active", "data-checked"];
const selectedItem = `:scope > :is(${selectedBy.map((name) => `[${name}]`).join()})`;

// On the selected item until the background lies under it.
const awaitsGround = "data-awaits-ground";

const near = (a: Stretch, b: Stretch) =>
  Math.abs(a.start - b.start) < 0.01 && Math.abs(a.end - b.end) < 0.01;

const stretchOf = ({ left, width }: Place): Stretch => ({
  start: left,
  end: left + width,
});

const lengthOf = (value: string) => Number.parseFloat(value) || 0;

// In fractions of a pixel, which `offsetLeft` has not. A pressed item is smaller, but its middle stays.
function measure(track: HTMLElement, items: readonly HTMLElement[]) {
  const box = (element: HTMLElement) =>
    Element.prototype.getBoundingClientRect.call(element);
  const style = getComputedStyle(track);
  const width = lengthOf(style.width);
  const around = box(track);
  const scale = around.width / width || 1;
  const left = around.left + lengthOf(style.borderLeftWidth) * scale;
  const top = around.top + lengthOf(style.borderTopWidth) * scale;
  const places = new Map<HTMLElement, Place>();
  for (const item of items) {
    const size = getComputedStyle(item);
    const own = { width: lengthOf(size.width), height: lengthOf(size.height) };
    const seen = box(item);
    if (seen.width === 0) continue;
    places.set(item, {
      ...own,
      left: (seen.left + seen.width / 2 - left) / scale - own.width / 2,
      top: (seen.top + seen.height / 2 - top) / scale - own.height / 2,
    });
  }
  return { width, places };
}

function slideThumb(track: HTMLElement, thumb: HTMLElement, glide: Glide) {
  const [body, outer, inner, row] = [
    ".ui-selection-thumb__body",
    ".ui-selection-thumb__start",
    ".ui-selection-thumb__end",
    ".ui-selection-thumb__row",
  ].map((part) => thumb.querySelector<HTMLElement>(part));
  if (!body || !outer || !inner || !row) return undefined;
  const ground = new GroundWindow([outer, inner, row], "X");
  const copy = new GroundCopy(row);
  let width = 0;
  let places: ReadonlyMap<HTMLElement, Place> = new Map();
  let chosen: HTMLElement | null = null;

  const light = () => chosen?.removeAttribute(awaitsGround);

  const show = ({ left, top, width: wide, height }: Place) => {
    const { style } = thumb;
    style.setProperty("--thumb-left", `${left}px`);
    style.setProperty("--thumb-top", `${top}px`);
    style.setProperty("--thumb-width", `${wide}px`);
    style.setProperty("--thumb-height", `${height}px`);
    style.setProperty("--press-scale", pressScale(wide, height).toFixed(4));
  };

  // The background goes to the selected item: it slides to another one, and goes on when it is on its way already.
  const place = (another: boolean) => {
    const at = chosen === null ? undefined : places.get(chosen);
    thumb.hidden = at === undefined;
    if (chosen === null || at === undefined) return;
    const { target, slide } = glide;
    const goesOn = isSliding(slide);
    const to = stretchOf(at);
    const from = goesOn ? slide.course.at(slidMs(slide)) : target;
    glide.target = to;
    show(at);
    ground.rest(to, width);
    slide?.stop();
    glide.slide = undefined;
    const slides = goesOn || (another && target && !near(target, to));
    if (from === undefined || !slides || still()) {
      light();
      return;
    }
    if (another) chosen.setAttribute(awaitsGround, "");
    glide.slide = ground.slide(thumbCourse(from, to), to, {
      goesOn,
      onArrival: light,
    });
    if (glide.slide === undefined) light();
  };

  const measureItems = () => {
    const items = [...track.children].filter(
      (child): child is HTMLElement =>
        child instanceof HTMLElement &&
        child !== thumb &&
        !(child instanceof HTMLInputElement),
    );
    const measured = measure(track, items);
    // Nothing to measure while the screen lies under another page.
    if (!(measured.width > 0) || measured.places.size === 0) return;
    ({ width, places } = measured);
    copy.lay(places);
  };

  const layOut = () => {
    measureItems();
    const at = chosen === null ? undefined : places.get(chosen);
    const { target } = glide;
    if (!at || !target || !near(target, stretchOf(at))) place(false);
    else show(at);
  };

  const choose = () => {
    const next = track.querySelector<HTMLElement>(selectedItem);
    if (next === chosen) return;
    light();
    chosen = next;
    measureItems();
    place(true);
  };

  const resize = new ResizeObserver(layOut);
  const changes = new MutationObserver((records) => {
    if (
      records.some(
        ({ type, target }) => type === "childList" && target === track,
      )
    ) {
      watch();
      layOut();
    } else copy.follow(records);
    choose();
  });
  // Both are called before the next paint, so the background never lags a frame behind the label.
  const watch = () => {
    resize.disconnect();
    changes.disconnect();
    resize.observe(track);
    changes.observe(track, { childList: true });
    for (const child of track.children) {
      if (child === thumb || child instanceof HTMLInputElement) continue;
      resize.observe(child);
      changes.observe(child, {
        attributes: true,
        characterData: true,
        childList: true,
        subtree: true,
      });
    }
  };

  watch();
  choose();
  thumb.setAttribute("data-ready", "");
  return () => {
    resize.disconnect();
    changes.disconnect();
    light();
    copy.clear();
    thumb.removeAttribute("data-ready");
  };
}

export interface SelectionThumbProps {
  // Tracks with the same name on different screens hand the background over to each other.
  readonly group?: string;
}

// The background of the selected item in a row of tabs or segments. Put it first in the track, which is positioned; it
// finds the selected item by itself. It carries the items once more in its own ink and is a window that moves over
// them, so ground, letters and icons share one edge.
export function SelectionThumb({ group }: SelectionThumbProps) {
  const thumb = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const track = thumb.current?.parentElement;
    if (!track || thumb.current === null) return undefined;
    return slideThumb(
      track,
      thumb.current,
      group === undefined ? {} : sharedGlide(group),
    );
  }, [group]);
  return (
    <span ref={thumb} className="ui-selection-thumb" aria-hidden inert>
      <span className="ui-selection-thumb__body">
        <span className="ui-selection-thumb__start">
          <span className="ui-selection-thumb__end">
            <span className="ui-selection-thumb__row" />
          </span>
        </span>
      </span>
    </span>
  );
}
