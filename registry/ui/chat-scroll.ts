import {
  changeOfTurns,
  endOf,
  followsAfter,
  isEndHidden,
  mayMove,
  quietMs,
  roomBelow,
  type ThreadSizes,
  withinReach,
} from "./chat-follow";
import { still } from "./glide";

export type ChatThreadStart = "last-turn" | "end" | "start";

export interface ChatScroll {
  readonly toEnd: () => void;
  // False when there is no such message in the thread.
  readonly toMessage: (id: string) => boolean;
  readonly stay: () => void;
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
  // Where the view stood then.
  readonly top: number;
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
  // From the first touch to the end of the glide after it. Until then the reader alone moves the view.
  let moving = false;
  const fingers = new Set<number>();
  let dragged = false;
  let scrolled = false;
  let ended = false;
  let lastMove = 0;
  let lastTop = 0;
  let restTimer = 0;
  // What has changed above the lines being read meanwhile, taken back by a margin until the view may move.
  let pushed = 0;
  // The end this movement has reached. The answer may have grown since, while the view still springs back to there.
  let reached = Infinity;
  let afterwards: (() => void) | undefined;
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
  const topOf = (item: HTMLElement) =>
    Math.max(0, item.offsetTop + pushed - peek);
  const lowest = () => view.scrollHeight - view.clientHeight;
  const place = () => withinReach(view.scrollTop, lowest());
  const sizes = (): ThreadSizes => ({
    view: view.clientHeight,
    content: column.offsetHeight + pushed,
    turnTop: turn === undefined ? undefined : topOf(turn),
  });
  const offsetOf = (element: Element) =>
    element.getBoundingClientRect().top - view.getBoundingClientRect().top;

  const moveTo = (top: number) => {
    at = top;
    view.scrollTop = top;
  };
  const push = (by: number) => {
    pushed = by;
    column.style.marginBlockStart = by === 0 ? "" : `${by}px`;
  };
  const report = () => {
    const next = !following && goal === undefined && isEndHidden(sizes(), at);
    if (next === away) return;
    away = next;
    onAway(next);
  };

  const hold = (element: Element | null | undefined) => {
    mark = element
      ? { element, offset: offsetOf(element), top: view.scrollTop }
      : undefined;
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
    if (moving) {
      const grown = shift + view.scrollTop - mark.top;
      if (Math.abs(grown) > 0.5) push(pushed - grown);
    } else if (Math.abs(shift) > 0.5) moveTo(view.scrollTop + shift);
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
    if (goal === undefined || held || moving) return;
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
  // The goal is asked anew in every frame, because an answer grows meanwhile.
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
    at = place();
    holdPlace();
    report();
  };

  // Takes over where the reader has moved the view.
  const catchUp = () => {
    const top = place();
    if (moving && top >= lowest() - 1) reached = Math.min(reached, top);
    if (Math.abs(top - at) <= ownMove) return;
    const isCutShort = top < at && top >= lowest() - 1;
    if (moving && !isCutShort) keepPlace();
    if (!isCutShort)
      following =
        follows() &&
        followsAfter(following, at, top, Math.min(endOf(sizes()), reached));
    if (!following) halt();
    at = top;
    holdPlace();
    report();
  };

  const settle = () => {
    if (turn?.isConnected === false) turn = undefined;
    const top = place();
    const isCutShort = top < at - ownMove && top >= lowest() - 1;
    room.style.height = `${roomBelow(sizes())}px`;
    if (moving) {
      if (!isCutShort) keepPlace();
      catchUp();
      report();
      return;
    }
    // The room may have made up for what the content has lost.
    if (isCutShort && !held) moveTo(Math.min(at, lowest()));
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
    push(0);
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

  // What the reader has asked for by a press waits for the end of the glide as well.
  const whenStill = (act: () => void) => {
    if (moving) afterwards = act;
    else act();
  };

  const takeTurns = () => {
    const all = turns();
    const ids = idsOf(all);
    const change = changeOfTurns(turnIds, ids);
    turnIds = ids;
    if (change === "opened") {
      // Another text altogether: it shows its own place at once, even in the middle of a glide.
      halt();
      afterwards = undefined;
      open();
      return;
    }
    if (change === "asked") {
      turn = all.at(-1);
      if (moving) settle();
      whenStill(() => {
        following = follows();
        settle();
        glideToEnd();
      });
      return;
    }
    if (following && goal === undefined) {
      if (moving) keepPlace();
      hold([...items()].at(-1));
    }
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
  const release = () => {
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
  // A selection being drawn: the text stands still until it is over.
  const onPress = (event: PointerEvent) => {
    if (event.pointerType !== "touch" && event.button === 0) held = true;
  };
  const onRelease = (event: PointerEvent) => {
    // The pointer of a finger that scrolls ends at once; its touch goes on.
    if (!held || event.pointerType === "touch") return;
    held = false;
    release();
  };

  // The margin and the place change in one frame, so nothing is seen of it.
  const rest = () => {
    catchUp();
    keepPlace();
    window.clearTimeout(restTimer);
    moving = false;
    reached = Infinity;
    if (pushed !== 0) {
      const top = view.scrollTop - pushed;
      push(0);
      moveTo(top);
    }
    at = place();
    holdPlace();
    release();
    const act = afterwards;
    afterwards = undefined;
    act?.();
  };
  const restIfStill = () => {
    if (!moving) return;
    window.clearTimeout(restTimer);
    // Read here as well: on a busy page this can run before the event of a scroll that has happened.
    if (view.scrollTop !== lastTop) {
      lastTop = view.scrollTop;
      lastMove = performance.now();
    }
    const isStill = mayMove({
      fingers: fingers.size,
      dragged,
      scrolled,
      ended,
      tellsEnd: "onscrollend" in window,
      quiet: performance.now() - lastMove,
      top: view.scrollTop,
      lowest: lowest(),
    });
    if (isStill) rest();
    else if (fingers.size === 0)
      restTimer = window.setTimeout(restIfStill, quietMs);
  };
  const onScroll = () => {
    if (moving) {
      scrolled = true;
      ended = false;
    }
    catchUp();
    restIfStill();
  };
  const onScrollEnd = () => {
    ended = true;
    restIfStill();
  };
  const onTouchMove = () => {
    dragged = true;
  };
  const onTouchEnd = (event: TouchEvent) => {
    for (const { identifier } of event.changedTouches)
      fingers.delete(identifier);
    lastMove = performance.now();
    restIfStill();
  };
  const onTouchStart = (event: TouchEvent) => {
    // An answer being written may replace the element under the finger, and then only that element hears the end.
    for (const type of ["touchend", "touchcancel"] as const)
      event.target?.addEventListener(type, onTouchEnd as EventListener, {
        once: true,
      });
    for (const { identifier } of event.changedTouches) fingers.add(identifier);
    window.clearTimeout(restTimer);
    if (!moving) {
      catchUp();
      holdPlace();
    }
    moving = true;
    dragged = false;
    scrolled = false;
    ended = false;
    lastTop = view.scrollTop;
    reached = Infinity;
    catchUp();
    afterwards = undefined;
  };

  const sized = new ResizeObserver(settle);
  const changed = new MutationObserver(takeTurns);
  turnIds = idsOf(turns());
  open();
  sized.observe(column);
  sized.observe(view);
  changed.observe(column, { childList: true });
  view.addEventListener("scroll", onScroll, { passive: true });
  view.addEventListener("scrollend", onScrollEnd);
  view.addEventListener("wheel", onWheel, { passive: true });
  view.addEventListener("keydown", onKeyDown);
  column.addEventListener("pointerdown", onPress);
  window.addEventListener("pointerup", onRelease);
  window.addEventListener("pointercancel", onRelease);
  view.addEventListener("touchstart", onTouchStart, { passive: true });
  view.addEventListener("touchmove", onTouchMove, { passive: true });

  return {
    toEnd: () =>
      whenStill(() => {
        following = follows();
        glideToEnd();
      }),
    toMessage: (id) => {
      const item = [...items()].find((each) => each.dataset["message"] === id);
      if (item === undefined) return false;
      const showFound = () => {
        hold(item);
        item.tabIndex = -1;
        item.focus({ preventScroll: true });
        item.setAttribute("data-found", "");
        window.clearTimeout(foundTimer);
        foundTimer = window.setTimeout(
          () => item.removeAttribute("data-found"),
          foundMs,
        );
      };
      whenStill(() => {
        following = false;
        glide(() => Math.min(topOf(item), endOf(sizes())), showFound);
      });
      return true;
    },
    stay: () => {
      following = false;
      halt();
      at = place();
      holdPlace();
      report();
    },
    stop: () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(foundTimer);
      window.clearTimeout(restTimer);
      moving = false;
      sized.disconnect();
      changed.disconnect();
      view.removeEventListener("scroll", onScroll);
      view.removeEventListener("scrollend", onScrollEnd);
      view.removeEventListener("wheel", onWheel);
      view.removeEventListener("keydown", onKeyDown);
      column.removeEventListener("pointerdown", onPress);
      window.removeEventListener("pointerup", onRelease);
      window.removeEventListener("pointercancel", onRelease);
      view.removeEventListener("touchstart", onTouchStart);
      view.removeEventListener("touchmove", onTouchMove);
    },
  };
}
