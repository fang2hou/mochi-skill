"use client";

import { cancelFrame, frame } from "motion/react";
import { useLayoutEffect, useRef } from "react";
import type { Stretch } from "./ground-arrival";
import { hoverFeel, rowAt, selectionFeel, type Span } from "./plate-motion";
import { pressClass, pressScale } from "./press";
import { GroundRide, plainUntilArrival, SlidingGround } from "./sliding-ground";
import "./following-plate.css";

const rowSelector = ".ui-plate-row";
const chosen =
  ':is([aria-current]:not([aria-current="false"]), [data-selected])';

// How long the background waits on a heading for the next row before it fades.
const waitMs = 240;

// A hidden plate waits here; further down it would keep a list that has become shorter as long as it was.
const nowhere: Stretch = { start: 0, end: 1 };

const stretchOf = ({ top, bottom }: Span): Stretch => ({
  start: top,
  end: bottom,
});

interface Row extends Span {
  readonly element: HTMLElement;
}

function measure(track: HTMLElement): readonly Row[] {
  return [...track.querySelectorAll<HTMLElement>(rowSelector)].flatMap(
    (element) => {
      const { offsetHeight } = element;
      if (offsetHeight === 0) return [];
      let top = 0;
      for (
        let part: Element | null = element;
        part instanceof HTMLElement && part !== track;
        part = part.offsetParent
      )
        top += part.offsetTop;
      return { element, top, bottom: top + offsetHeight };
    },
  );
}

function followRows(
  track: HTMLElement,
  hoverPlate: HTMLElement,
  currentPlate: HTMLElement,
) {
  const hoverRide = new GroundRide(hoverFeel);
  const currentRide = new GroundRide(selectionFeel);
  const hover = new SlidingGround(hoverPlate, "Y", hoverRide, "browser");
  const current = new SlidingGround(currentPlate, "Y", currentRide, "browser");
  let viewWidth = window.innerWidth;
  let rows: readonly Row[] = [];
  let hovered: HTMLElement | undefined;
  let selected: HTMLElement | undefined;
  let pointer: number | undefined;
  let wait = 0;

  const rowOf = (element: HTMLElement | undefined) =>
    rows.find((row) => row.element === element);

  const leave = () => {
    window.clearTimeout(wait);
    wait = 0;
    hovered = undefined;
    hoverPlate.removeAttribute("data-shown");
    hoverPlate.removeAttribute("data-pressed");
  };

  // Back within the fade and close by, the plate goes on from where it is; anywhere else it appears in its place.
  const resumes = (row: Row) => {
    if (Number(getComputedStyle(hoverPlate).opacity) < 0.05) return false;
    const near =
      Math.abs(hoverRide.place.start - row.top) < 2 * (row.bottom - row.top);
    if (!near) {
      hoverPlate.style.transition = "none";
      void hoverPlate.offsetHeight;
      hoverPlate.style.transition = "";
    }
    return near;
  };

  const look = () => {
    if (pointer === undefined) return;
    const index = rowAt(rows, pointer - track.getBoundingClientRect().top);
    const row = index === undefined ? undefined : rows[index];
    if (row === undefined) {
      if (hovered !== undefined && wait === 0)
        wait = window.setTimeout(leave, waitMs);
      return;
    }
    window.clearTimeout(wait);
    wait = 0;
    if (row.element === hovered) return;
    const glides = hovered?.isConnected ?? resumes(row);
    hovered = row.element;
    hover.place(stretchOf(row), glides);
    hoverPlate.setAttribute("data-shown", "");
  };

  // Slides when another row is chosen, and is simply in its place when the rows themselves are new or moved.
  const select = (turned = false) => {
    const next = track.querySelector<HTMLElement>(`${rowSelector}${chosen}`);
    const row = rowOf(next ?? undefined);
    const glides =
      !turned &&
      rowOf(selected) !== undefined &&
      (row?.element !== selected || currentRide.moving);
    selected = row?.element;
    currentPlate.toggleAttribute("data-away", row === undefined);
    if (row === undefined) {
      current.place(nowhere, false);
      return;
    }
    const place = stretchOf(row);
    const other = rows.find(({ element }) => element !== row.element)?.element;
    current.place(place, glides, (course) =>
      plainUntilArrival(row.element, other, place, course),
    );
  };

  // In a window of another width the plates stand in their new places at once.
  const layOut = () => {
    const turned = viewWidth !== window.innerWidth;
    viewWidth = window.innerWidth;
    rows = measure(track);
    const row = rowOf(hovered);
    if (row === undefined) leave();
    hover.place(
      row === undefined ? nowhere : stretchOf(row),
      row !== undefined && hoverRide.moving && !turned,
    );
    select(turned);
    look();
  };

  const onMove = (event: PointerEvent) => {
    if (event.pointerType === "touch") return;
    pointer = event.clientY;
    frame.read(look);
  };
  const onLeave = () => {
    pointer = undefined;
    leave();
  };
  const onScroll = () => {
    if (pointer !== undefined) frame.read(look);
  };
  const onDown = (event: PointerEvent) => {
    if (event.button !== 0 || !(event.target instanceof Element)) return;
    const row = event.target.closest<HTMLElement>(
      `${rowSelector}.${pressClass}`,
    );
    if (row === null) return;
    const scale = pressScale(row.offsetWidth, row.offsetHeight);
    const plates = row === selected ? [currentPlate, hoverPlate] : [hoverPlate];
    for (const plate of plates) {
      plate.style.setProperty("--press-scale", scale.toFixed(4));
      plate.setAttribute("data-pressed", "");
    }
  };
  const onUp = () => {
    hoverPlate.removeAttribute("data-pressed");
    currentPlate.removeAttribute("data-pressed");
  };

  const resize = new ResizeObserver(layOut);
  // Its callback runs before the next paint, so the plate never lags a frame behind the rows.
  const changes = new MutationObserver((records) => {
    if (records.some(({ type }) => type === "childList")) layOut();
    else select();
  });
  const listening = new AbortController();
  const { signal } = listening;

  resize.observe(track);
  changes.observe(track, {
    childList: true,
    subtree: true,
    attributeFilter: ["aria-current", "data-selected"],
  });
  track.addEventListener("pointermove", onMove, { signal });
  track.addEventListener("pointerleave", onLeave, { signal });
  track.addEventListener("pointercancel", onLeave, { signal });
  track.addEventListener("pointerdown", onDown, { signal });
  window.addEventListener("pointerup", onUp, { signal });
  window.addEventListener("pointercancel", onUp, { signal });
  document.addEventListener("scroll", onScroll, {
    signal,
    capture: true,
    passive: true,
  });
  layOut();

  return () => {
    listening.abort();
    resize.disconnect();
    changes.disconnect();
    window.clearTimeout(wait);
    cancelFrame(look);
    hoverRide.stop();
    currentRide.stop();
  };
}

// The backgrounds of a column of rows: one that follows the pointer and one that slides to the current row. Put it
// first in the column, which is positioned; it finds the rows of the class `ui-plate-row` and the one with
// `aria-current` or `data-selected` by itself.
export function FollowingPlate() {
  const hover = useRef<HTMLSpanElement>(null);
  const current = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const track = current.current?.parentElement;
    if (!track || hover.current === null || current.current === null)
      return undefined;
    return followRows(track, hover.current, current.current);
  }, []);
  return (
    <>
      <span
        ref={hover}
        className="ui-following-plate ui-following-plate--hover"
        aria-hidden
      />
      <span
        ref={current}
        className="ui-following-plate"
        aria-hidden
        data-away
      />
    </>
  );
}
