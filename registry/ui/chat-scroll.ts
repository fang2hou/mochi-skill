import {
  changeOfTurns,
  endOf,
  followsAfter,
  isEndHidden,
  roomBelow,
  type ThreadSizes,
} from "./chat-follow";
import { still } from "./glide";

export type ChatThreadStart = "last-turn" | "end" | "start";

export interface ChatScroll {
  readonly toEnd: () => void;
  // False when there is no such message in the thread.
  readonly toMessage: (id: string) => boolean;
  readonly stop: () => void;
}

export interface ChatScrollOptions {
  readonly view: HTMLElement;
  // Holds the items as its children.
  readonly column: HTMLElement;
  // The empty element below the column.
  readonly room: HTMLElement;
  readonly openAt: ChatThreadStart;
  readonly follows: () => boolean;
  readonly onAway: (away: boolean) => void;
}

// How much of the turn before stays in sight above a question.
const peek = 56;
// The rest of the way shrinks to a third in this time.
const glideMs = 95;
const ownMove = 1.5;
const foundMs = 1600;
const maxDepth = 8;

const upwards = new Set(["ArrowUp", "PageUp", "Home"]);

interface Mark {
  readonly element: Element;
  readonly offset: number;
}

// Moves the view of a conversation. Nothing here goes through React, so a long thread is not rendered while it scrolls.
export function followChat({
  view,
  column,
  room,
  openAt,
  follows,
  onAway,
}: ChatScrollOptions): ChatScroll {
  let following = false;
  let held = false;
  let away = false;
  let turn: HTMLElement | undefined;
  let turnIds: readonly string[] = [];
  // Where we put the view last. Any other place is one the reader has chosen.
  let at = 0;
  // What has to stay where it is while heights change around it.
  let mark: Mark | undefined;
  let goal: (() => number) | undefined;
  let arrived: (() => void) | undefined;
  let frame = 0;
  let lastFrame = 0;
  let foundTimer = 0;

  const items = () => column.querySelectorAll<HTMLElement>("[data-message]");
  const turns = () => [
    ...column.querySelectorAll<HTMLElement>("[data-starts-turn]"),
  ];
  const idsOf = (elements: readonly HTMLElement[]) =>
    elements.map((element) => element.dataset["message"] ?? "");
  const topOf = (item: HTMLElement) => Math.max(0, item.offsetTop - peek);
  const sizes = (): ThreadSizes => ({
    view: view.clientHeight,
    content: column.offsetHeight,
    turnTop: turn === undefined ? undefined : topOf(turn),
  });
  const offsetOf = (element: Element) =>
    element.getBoundingClientRect().top - view.getBoundingClientRect().top;

  const moveTo = (top: number) => {
    at = top;
    view.scrollTop = top;
  };
  const report = () => {
    const next = !following && goal === undefined && isEndHidden(sizes(), at);
    if (next === away) return;
    away = next;
    onAway(next);
  };

  const hold = (element: Element | null | undefined) => {
    mark = element ? { element, offset: offsetOf(element) } : undefined;
  };
  // The smallest block at the upper edge: a step that closes above the lines being read must not move them.
  const holdPlace = () => {
    if (following) return hold([...items()].at(-1));
    const edge = view.getBoundingClientRect().top;
    const isBelow = (element: Element) =>
      element.getBoundingClientRect().bottom > edge + 1;
    const all = items();
    let low = 0;
    let high = all.length;
    while (low < high) {
      const middle = (low + high) >> 1;
      const item = all[middle];
      if (item !== undefined && isBelow(item)) high = middle;
      else low = middle + 1;
    }
    let block: Element | undefined = all[low];
    for (let depth = 0; block !== undefined && depth < maxDepth; depth++) {
      if (offsetOf(block) >= 0) break;
      const inner = [...block.children].find(isBelow);
      if (inner === undefined || inner.matches("svg")) break;
      block = inner;
    }
    hold(block);
  };
  const keepPlace = () => {
    if (mark === undefined || !mark.element.isConnected) return;
    const shift = offsetOf(mark.element) - mark.offset;
    if (Math.abs(shift) > 0.5) moveTo(view.scrollTop + shift);
  };

  const halt = () => {
    goal = undefined;
    arrived = undefined;
    lastFrame = 0;
  };
  const arrive = () => {
    const done = arrived;
    halt();
    holdPlace();
    done?.();
    report();
  };
  const step = (now: number) => {
    frame = 0;
    if (goal === undefined || held) return;
    const to = goal();
    const passed = lastFrame === 0 ? 16 : Math.min(64, now - lastFrame);
    lastFrame = now;
    const way = to - at;
    if (Math.abs(way) < 1) {
      moveTo(to);
      arrive();
      return;
    }
    moveTo(at + way * (1 - Math.exp(-passed / glideMs)));
    frame = requestAnimationFrame(step);
  };
  // The goal is asked anew in every frame, because an answer grows and heights that were estimated become known.
  const glide = (to: () => number, done?: () => void) => {
    goal = to;
    arrived = done;
    const place = to();
    if (still()) {
      moveTo(place);
      arrive();
      return;
    }
    // Only the last stretch of a long way is shown.
    const way = place - at;
    if (Math.abs(way) > view.clientHeight * 1.5)
      moveTo(place - Math.sign(way) * view.clientHeight);
    if (frame === 0) frame = requestAnimationFrame(step);
    report();
  };
  const glideToEnd = () => glide(() => endOf(sizes()));

  const letGo = () => {
    if (at <= 0) return;
    following = false;
    halt();
    at = view.scrollTop;
    holdPlace();
    report();
  };

  // Takes over where the reader has moved the view.
  const catchUp = () => {
    const top = view.scrollTop;
    if (Math.abs(top - at) <= ownMove) return;
    const lowest = view.scrollHeight - view.clientHeight;
    const isCutShort = top < at && top >= lowest - 1;
    if (!isCutShort)
      following = follows() && followsAfter(following, at, top, endOf(sizes()));
    if (!following) halt();
    at = top;
    holdPlace();
    report();
  };

  const settle = () => {
    if (turn?.isConnected === false) turn = undefined;
    const top = view.scrollTop;
    const isCutShort =
      top < at - ownMove && top >= view.scrollHeight - view.clientHeight - 1;
    room.style.height = `${roomBelow(sizes())}px`;
    // The room may have made up for what the content has lost.
    if (isCutShort && !held)
      moveTo(Math.min(at, view.scrollHeight - view.clientHeight));
    else catchUp();
    if (held) return;
    if (goal === undefined) keepPlace();
    if (following) {
      const end = endOf(sizes());
      if (end <= at) moveTo(end);
      else if (goal === undefined && end - at > 0.5) glideToEnd();
    }
    report();
  };

  const open = () => {
    turn = undefined;
    room.style.height = "0px";
    const last = turns().at(-1);
    const end = endOf(sizes());
    const startsAtTurn = openAt === "last-turn" && last !== undefined;
    moveTo(
      openAt === "start" ? 0 : startsAtTurn ? Math.min(topOf(last), end) : end,
    );
    at = view.scrollTop;
    following = follows() && openAt !== "start" && at >= end - ownMove;
    if (startsAtTurn && !following) hold(last);
    else holdPlace();
    report();
  };

  const near = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries)
        target.toggleAttribute("data-far", !isIntersecting);
    },
    { root: view, rootMargin: "100% 0px" },
  );
  const watched = new WeakSet<Element>();
  const watch = () => {
    for (const item of items())
      if (!watched.has(item)) {
        watched.add(item);
        near.observe(item);
      }
  };

  const takeTurns = () => {
    const all = turns();
    const ids = idsOf(all);
    const change = changeOfTurns(turnIds, ids);
    turnIds = ids;
    watch();
    if (change === "opened") {
      halt();
      open();
      return;
    }
    if (change === "asked") {
      turn = all.at(-1);
      following = follows();
      settle();
      glideToEnd();
      return;
    }
    if (following && goal === undefined) hold([...items()].at(-1));
    settle();
  };

  const onWheel = (event: WheelEvent) => {
    if (event.deltaY < 0 && !event.ctrlKey) letGo();
  };
  const onKeyDown = (event: KeyboardEvent) => {
    const isTyping =
      event.target instanceof Element &&
      event.target.closest("input, textarea, [contenteditable]") !== null;
    if (isTyping || event.defaultPrevented) return;
    if (upwards.has(event.key) || (event.key === " " && event.shiftKey))
      letGo();
  };
  // A finger on the page or a selection being drawn: the text stands still until it is over.
  const onPress = (event: Event) => {
    if (
      event instanceof PointerEvent &&
      (event.pointerType === "touch" || event.button !== 0)
    )
      return;
    held = true;
  };
  const onRelease = (event: Event) => {
    // The pointer of a finger that scrolls ends at once; its touch goes on.
    const isTouchPointer =
      event instanceof PointerEvent && event.pointerType === "touch";
    if (!held || isTouchPointer) return;
    held = false;
    const selection = document.getSelection();
    if (
      selection !== null &&
      !selection.isCollapsed &&
      column.contains(selection.anchorNode)
    )
      letGo();
    catchUp();
    settle();
    if (goal !== undefined && frame === 0) frame = requestAnimationFrame(step);
  };

  const sized = new ResizeObserver(settle);
  const changed = new MutationObserver(takeTurns);
  turnIds = idsOf(turns());
  watch();
  open();
  sized.observe(column);
  sized.observe(view);
  changed.observe(column, { childList: true });
  view.addEventListener("scroll", catchUp, { passive: true });
  view.addEventListener("wheel", onWheel, { passive: true });
  view.addEventListener("keydown", onKeyDown);
  column.addEventListener("pointerdown", onPress);
  window.addEventListener("pointerup", onRelease);
  window.addEventListener("pointercancel", onRelease);
  view.addEventListener("touchstart", onPress, { passive: true });
  view.addEventListener("touchend", onRelease);
  view.addEventListener("touchcancel", onRelease);

  return {
    toEnd: () => {
      following = follows();
      glideToEnd();
    },
    toMessage: (id) => {
      const item = [...items()].find((each) => each.dataset["message"] === id);
      if (item === undefined) return false;
      following = false;
      glide(
        () => Math.min(topOf(item), endOf(sizes())),
        () => {
          hold(item);
          item.tabIndex = -1;
          item.focus({ preventScroll: true });
          item.setAttribute("data-found", "");
          window.clearTimeout(foundTimer);
          foundTimer = window.setTimeout(
            () => item.removeAttribute("data-found"),
            foundMs,
          );
        },
      );
      return true;
    },
    stop: () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(foundTimer);
      sized.disconnect();
      changed.disconnect();
      near.disconnect();
      view.removeEventListener("scroll", catchUp);
      view.removeEventListener("wheel", onWheel);
      view.removeEventListener("keydown", onKeyDown);
      column.removeEventListener("pointerdown", onPress);
      window.removeEventListener("pointerup", onRelease);
      window.removeEventListener("pointercancel", onRelease);
      view.removeEventListener("touchstart", onPress);
      view.removeEventListener("touchend", onRelease);
      view.removeEventListener("touchcancel", onRelease);
    },
  };
}
