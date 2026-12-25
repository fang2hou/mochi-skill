"use client";

import { cancelFrame, frame, type FrameData, time } from "motion/react";
import { type ReactNode, useLayoutEffect, useRef } from "react";
import { still } from "./glide";
import { classes } from "./part";
import {
  hoverFeel,
  PlateMotion,
  rowAt,
  selectionFeel,
  type Span,
} from "./plate-motion";
import { pressClass, pressScale } from "./press";
import "./following-plate.css";

const rowSelector = ".ui-plate-row";
const chosen =
  ':is([aria-current]:not([aria-current="false"]), [data-selected])';

// How long the background waits on a heading for the next row before it fades.
const waitMs = 240;

// A hidden plate waits here; further down it would keep a list that has become shorter as long as it was.
const nowhere: Span = { top: 0, bottom: 1 };

interface Row extends Span {
  readonly element: HTMLElement;
  readonly plain: HTMLElement | null;
  readonly lit: HTMLElement | null;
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
      return {
        element,
        top,
        bottom: top + offsetHeight,
        plain: element.querySelector<HTMLElement>(".ui-plate-row__plain"),
        lit: element.querySelector<HTMLElement>(".ui-plate-row__lit"),
      };
    },
  );
}

// The letters below the plate are the lit ones, all others the plain ones: each face is cut along the same edge.
function wipe({ top, bottom, plain, lit }: Row, plate: Span) {
  const from = Math.max(plate.top - top, 0);
  const to = Math.min(plate.bottom, bottom) - top;
  const height = bottom - top;
  if (lit !== null) {
    lit.style.visibility = to > from ? "visible" : "hidden";
    lit.style.clipPath = `inset(${from}px 0 ${height - to}px)`;
  }
  if (plain !== null) {
    plain.style.opacity = "1";
    plain.style.clipPath =
      to <= from
        ? "none"
        : from < height - to
          ? `inset(${to}px 0 0)`
          : `inset(0 0 ${height - from}px)`;
  }
}

function clear({ plain, lit }: Row) {
  for (const face of [plain, lit]) {
    face?.style.removeProperty("visibility");
    face?.style.removeProperty("opacity");
    face?.style.removeProperty("clip-path");
  }
}

function paint(element: HTMLElement, plate: PlateMotion) {
  const { top, bottom } = plate.span;
  const scale = (bottom - top) / plate.height;
  element.style.height = `${plate.height}px`;
  element.style.transform = `translateY(${top}px) scaleY(${scale})`;
  // The corners keep their shape while the plate is stretched.
  element.style.borderRadius =
    scale === 1
      ? ""
      : `var(--following-radius) / calc(var(--following-radius) / ${scale})`;
}

function followRows(
  track: HTMLElement,
  hoverPlate: HTMLElement,
  currentPlate: HTMLElement,
) {
  const hover = new PlateMotion(hoverFeel);
  const current = new PlateMotion(selectionFeel);
  const wiped = new Set<Row>();
  let rows: readonly Row[] = [];
  let hovered: HTMLElement | undefined;
  let selected: HTMLElement | undefined;
  let pointer: number | undefined;
  let wait = 0;

  const rowOf = (element: HTMLElement | undefined) =>
    rows.find((row) => row.element === element);

  const clearWipes = () => {
    wiped.forEach(clear);
    wiped.clear();
  };

  // The grey plate is gone once the golden one lies over it, and comes out from under it when the pointer moves on.
  const cover = () => {
    const over = current.span;
    const under = hover.span;
    if (hovered === undefined || hovered !== selected)
      hoverPlate.toggleAttribute("data-away", false);
    else if (over.top <= under.top + 0.5 && over.bottom >= under.bottom - 0.5)
      hoverPlate.toggleAttribute("data-away", true);
  };

  const paintAll = () => {
    paint(hoverPlate, hover);
    paint(currentPlate, current);
    cover();
    if (!current.moving) {
      clearWipes();
      return;
    }
    const plate = current.span;
    for (const row of rows) {
      const met = plate.bottom > row.top && plate.top < row.bottom;
      if (met || row.element === selected) wiped.add(row);
      else if (wiped.delete(row)) clear(row);
    }
    for (const row of wiped) wipe(row, plate);
  };

  const step = ({ timestamp }: FrameData) => {
    hover.advance(timestamp);
    current.advance(timestamp);
    paintAll();
    if (!hover.moving && !current.moving) cancelFrame(step);
  };

  const place = (plate: PlateMotion, row: Span, glides: boolean) => {
    if (glides && !still()) plate.aim(row, time.now());
    else plate.jump(row);
    paintAll();
    if (plate.moving) frame.render(step, true);
  };

  const leave = () => {
    window.clearTimeout(wait);
    wait = 0;
    hovered = undefined;
    hoverPlate.removeAttribute("data-shown");
    hoverPlate.removeAttribute("data-pressed");
  };

  // Back within the fade and close by, the plate goes on from where it is; anywhere else it appears in its place.
  const resumes = (row: Row) => {
    if (hoverPlate.hasAttribute("data-away")) return false;
    if (Number(getComputedStyle(hoverPlate).opacity) < 0.05) return false;
    const near =
      Math.abs(hover.span.top - row.top) < 2 * (row.bottom - row.top);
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
    place(hover, row, glides);
    hoverPlate.setAttribute("data-shown", "");
  };

  // Slides when another row is chosen, and is simply in its place when the rows themselves are new or moved.
  const select = () => {
    const next = track.querySelector<HTMLElement>(`${rowSelector}${chosen}`);
    const row = rowOf(next ?? undefined);
    const glides =
      row !== undefined &&
      rowOf(selected) !== undefined &&
      (row.element !== selected || current.moving);
    selected = row?.element;
    currentPlate.toggleAttribute("data-away", row === undefined);
    place(current, row ?? nowhere, glides);
  };

  const layOut = () => {
    clearWipes();
    rows = measure(track);
    const row = rowOf(hovered);
    if (row === undefined) leave();
    place(hover, row ?? nowhere, row !== undefined && hover.moving);
    select();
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
    const plate = row === selected ? currentPlate : hoverPlate;
    const scale = pressScale(row.offsetWidth, row.offsetHeight);
    plate.style.setProperty("--press-scale", scale.toFixed(4));
    plate.setAttribute("data-pressed", "");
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
    cancelFrame(step);
    cancelFrame(look);
    clearWipes();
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

export interface PlateFacesProps {
  // Lays the content out; both faces get it.
  readonly className?: string;
  readonly children: ReactNode;
}

// The content of a row twice, plain and as it looks on the plate, so that weight and ink change along the edge of the
// plate as it arrives. The second one is for the eye only.
export function PlateFaces({ className, children }: PlateFacesProps) {
  return (
    <>
      <span className={classes("ui-plate-row__plain", className)}>
        {children}
      </span>
      <span className={classes("ui-plate-row__lit", className)} aria-hidden>
        {children}
      </span>
    </>
  );
}
