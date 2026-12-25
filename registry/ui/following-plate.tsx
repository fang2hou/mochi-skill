"use client";

import { cancelFrame, frame } from "motion/react";
import { useLayoutEffect, useRef } from "react";
import { still } from "./glide";
import { GroundWindow, isSliding, type Slide, slidMs } from "./ground-window";
import {
  type Feel,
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

const awaitsGround = "data-awaits-ground";

class Plate {
  readonly element: HTMLElement;
  readonly #motion: PlateMotion;
  readonly #ground: GroundWindow;
  #slide: Slide | undefined;

  constructor(element: HTMLElement, feel: Feel) {
    this.element = element;
    this.#motion = new PlateMotion(feel);
    const boxes = [".ui-following-plate__start", ".ui-following-plate__end"];
    this.#ground = new GroundWindow(
      boxes.flatMap((box) => element.querySelector<HTMLElement>(box) ?? []),
      "Y",
    );
  }

  get moving(): boolean {
    return isSliding(this.#slide);
  }

  // Where it is seen now.
  get span(): Span {
    if (this.#slide === undefined) return this.#motion.span;
    const { start, end } = this.#slide.course.at(slidMs(this.#slide));
    return { top: start, bottom: end };
  }

  stop() {
    this.#slide?.stop();
    this.#slide = undefined;
  }

  place(row: Span, length: number, glides: boolean, onArrival: () => void) {
    const goesOn = this.moving;
    if (goesOn && this.#slide) this.#motion.follow(slidMs(this.#slide));
    if (glides && !still()) this.#motion.aim(row);
    else this.#motion.jump(row);
    const course = this.#motion.moving ? this.#motion.course() : undefined;
    const to = { start: row.top, end: row.bottom };
    this.stop();
    this.#ground.rest(to, length);
    this.element.style.setProperty(
      "--plate-middle",
      `${(row.top + row.bottom) / 2}px`,
    );
    this.#slide =
      course && this.#ground.slide(course, to, { goesOn, onArrival });
    if (this.#slide === undefined) {
      this.#motion.jump(row);
      onArrival();
    }
  }
}

function followRows(
  track: HTMLElement,
  hoverPlate: HTMLElement,
  currentPlate: HTMLElement,
) {
  const hover = new Plate(hoverPlate, hoverFeel);
  const current = new Plate(currentPlate, selectionFeel);
  let length = 0;
  let arrived = true;
  let rows: readonly Row[] = [];
  let hovered: HTMLElement | undefined;
  let selected: HTMLElement | undefined;
  let pointer: number | undefined;
  let wait = 0;

  const rowOf = (element: HTMLElement | undefined) =>
    rows.find((row) => row.element === element);

  // The grey plate is gone once the golden one lies over it, and comes out from under it when the pointer moves on.
  const cover = () =>
    hoverPlate.toggleAttribute(
      "data-away",
      arrived && hovered !== undefined && hovered === selected,
    );

  const arrive = () => {
    arrived = true;
    selected?.removeAttribute(awaitsGround);
    cover();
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
    hover.place(row, length, glides, cover);
    cover();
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
    if (row?.element !== selected) {
      selected?.removeAttribute(awaitsGround);
      if (glides && !still()) row.element.setAttribute(awaitsGround, "");
    }
    selected = row?.element;
    currentPlate.toggleAttribute("data-away", row === undefined);
    arrived = false;
    current.place(row ?? nowhere, length, glides, arrive);
    cover();
  };

  const layOut = () => {
    rows = measure(track);
    length = track.offsetHeight;
    const row = rowOf(hovered);
    if (row === undefined) leave();
    hover.place(
      row ?? nowhere,
      length,
      row !== undefined && hover.moving,
      cover,
    );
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
    cancelFrame(look);
    hover.stop();
    current.stop();
    selected?.removeAttribute(awaitsGround);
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
  const window = (
    <span className="ui-following-plate__body">
      <span className="ui-following-plate__start">
        <span className="ui-following-plate__end" />
      </span>
    </span>
  );
  return (
    <>
      <span
        ref={hover}
        className="ui-following-plate ui-following-plate--hover"
        aria-hidden
      >
        {window}
      </span>
      <span ref={current} className="ui-following-plate" aria-hidden data-away>
        {window}
      </span>
    </>
  );
}
