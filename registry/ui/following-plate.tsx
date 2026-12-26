"use client";

import { cancelFrame, frame } from "motion/react";
import { useLayoutEffect, useRef } from "react";
import { rowAt } from "./soft-ground";
import { type Row, softPlates } from "./soft-plates";
import { type Step, together, watchSize } from "./together";
import "./following-plate.css";

const rowSelector = ".ui-plate-row";
const chosen =
  ':is([aria-current]:not([aria-current="false"]), [data-selected])';

// How long the background waits on a heading for the next row before it fades.
const waitMs = 240;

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

const same = (one: readonly Row[], other: readonly Row[]) =>
  one.length === other.length &&
  one.every(({ element, top, bottom }, index) => {
    const twin = other[index];
    return (
      element === twin?.element && top === twin.top && bottom === twin.bottom
    );
  });

function followRows(track: HTMLElement, hover: HTMLElement) {
  const { nextElementSibling: current } = hover;
  if (!(current instanceof HTMLElement)) return undefined;
  const spare = [
    ...track.querySelectorAll<HTMLElement>(
      ":scope > .ui-following-plate--spare",
    ),
  ];
  const plates = softPlates(track, { current, hover, spare });
  let viewWidth = window.innerWidth;
  let rows: readonly Row[] = [];
  let hovered: HTMLElement | undefined;
  let held: HTMLElement | undefined;
  let selected: HTMLElement | undefined;
  let pointer: number | undefined;
  let finger = false;
  let wait = 0;

  const rowOf = (element: HTMLElement | null | undefined) =>
    rows.find((row) => row.element === element);
  // A finger has no hover: under it the background is there for as long as it presses.
  const pointed = () => rowOf(hovered ?? (finger ? held : undefined));
  const chosenRow = () =>
    rowOf(track.querySelector<HTMLElement>(`${rowSelector}${chosen}`));

  const leave = () => {
    window.clearTimeout(wait);
    wait = 0;
    hovered = undefined;
    plates.point(pointed());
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
    hovered = row.element;
    plates.point(row);
  };

  const select = () => {
    const row = chosenRow();
    if (row?.element === selected) return;
    selected = row?.element;
    plates.choose(row);
  };

  // Where the rows themselves are new or moved, and in a window of another width, the backgrounds stand in their new
  // places at once; one that is on its way or gets another row still slides.
  const place = (next: ReturnType<typeof measure>) => {
    const turned = viewWidth !== window.innerWidth;
    viewWidth = window.innerWidth;
    if (!turned && same(rows, next)) {
      select();
      return;
    }
    rows = next;
    const row = chosenRow();
    const glides =
      !turned &&
      rowOf(selected) !== undefined &&
      (row?.element !== selected || plates.moving());
    selected = row?.element;
    if (rowOf(hovered) === undefined) {
      window.clearTimeout(wait);
      wait = 0;
      hovered = undefined;
    }
    plates.layOut(rows, row, pointed(), glides);
    look();
  };

  const layOut: Step = () => {
    const next = measure(track);
    return () => {
      place(next);
      return undefined;
    };
  };

  const press = () => {
    const next = track.querySelector<HTMLElement>(`${rowSelector}[data-held]`);
    if (next === (held ?? null)) return;
    held = next ?? undefined;
    plates.press(rowOf(held));
    plates.point(pointed());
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

  const resize = watchSize(layOut);
  // Its callback runs before the next paint, so the plate never lags a frame behind the rows.
  const changes = new MutationObserver((records) => {
    if (records.some(({ attributeName }) => attributeName === "data-held"))
      press();
    if (records.some(({ type }) => type === "childList")) together([layOut]);
    else select();
  });
  const listening = new AbortController();
  const { signal } = listening;

  resize.observe(track);
  changes.observe(track, {
    childList: true,
    subtree: true,
    attributeFilter: ["aria-current", "data-selected", "data-held"],
  });
  // On the window, to know it before the press is marked.
  window.addEventListener(
    "pointerdown",
    ({ pointerType }) => {
      finger = pointerType === "touch";
    },
    { signal, capture: true, passive: true },
  );
  track.addEventListener("pointermove", onMove, { signal });
  track.addEventListener("pointerleave", onLeave, { signal });
  track.addEventListener("pointercancel", onLeave, { signal });
  document.addEventListener("scroll", onScroll, {
    signal,
    capture: true,
    passive: true,
  });
  together([layOut]);

  return () => {
    listening.abort();
    resize.disconnect();
    changes.disconnect();
    window.clearTimeout(wait);
    cancelFrame(look);
    plates.stop();
  };
}

// The backgrounds of a column of rows: one that follows the pointer and one that goes to the current row. Put it first in
// the column, which is positioned and has 4 px free at its sides; it finds the rows of the class `ui-plate-row` and the
// one with `aria-current` or `data-selected` by itself.
export function FollowingPlate() {
  const hover = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const track = hover.current?.parentElement;
    if (!track || hover.current === null) return undefined;
    return followRows(track, hover.current);
  }, []);
  return (
    <>
      <span
        className="ui-following-plate ui-following-plate--spare"
        aria-hidden
      />
      <span
        className="ui-following-plate ui-following-plate--spare"
        aria-hidden
      />
      <span
        className="ui-following-plate ui-following-plate--spare"
        aria-hidden
      />
      <span
        ref={hover}
        className="ui-following-plate ui-following-plate--hover"
        aria-hidden
      />
      <span className="ui-following-plate" aria-hidden data-away />
    </>
  );
}
