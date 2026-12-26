// Where the pointer is for a hidden sidebar: at the edge or on the button that call it in, in the sheet that has come,
// or neither.
export type PointerAt = "edge" | "inside" | "away";

export interface Peek {
  readonly shown: boolean;
  readonly pointer: PointerAt;
  // Something in it is at work: a line that is drawn, a word in the search field, a menu it has opened.
  readonly held: boolean;
  // It was sent away while the pointer was at the edge, which has to leave before it can call again.
  readonly spent: boolean;
}

export interface Turn {
  readonly shown: boolean;
  readonly afterMs: number;
}

// So that a pointer on its way to somewhere else does not call it.
const callMs = 100;
const leaveMs = 250;

export function nextTurn({
  shown,
  pointer,
  held,
  spent,
}: Peek): Turn | undefined {
  if (shown)
    return pointer === "away" && !held
      ? { shown: false, afterMs: leaveMs }
      : undefined;
  return pointer === "edge" && !spent
    ? { shown: true, afterMs: callMs }
    : undefined;
}

export interface SheetFrame {
  readonly top: number;
  readonly bottom: number;
  // How far the sheet reaches from the edge.
  readonly reach: number;
  // The edge is that of the window, so it calls over its whole height.
  readonly atWindow: boolean;
}

export interface PointerSpot {
  // From the edge into the page.
  readonly along: number;
  readonly y: number;
}

const strip = 12;

export function pointerAt(
  { along, y }: PointerSpot,
  { top, bottom, reach, atWindow }: SheetFrame,
  shown: boolean,
): PointerAt {
  const isBeside = y >= top && y <= bottom;
  if (along < 0) return "away";
  if (shown && isBeside && along <= reach) return "inside";
  return along <= strip && (isBeside || atWindow) ? "edge" : "away";
}

// Whether a pointer that has left the window went out at the side of the sidebar.
export function leftAtSide(
  { along, y }: PointerSpot,
  width: number,
  height: number,
): boolean {
  return along <= Math.min(width - along, y, height - y);
}

export interface PeekWatch {
  readonly places: () => readonly HTMLElement[];
  readonly triggers: () => readonly HTMLElement[];
  readonly onChange: (shown: boolean) => void;
}

export interface PeekHand {
  // For the keyboard: it stays until the focus has left it.
  readonly call: () => void;
  readonly sendAway: () => void;
  // Goes unless the pointer is in it.
  readonly letGo: () => void;
  readonly setDrawn: (drawn: boolean) => void;
  readonly stop: () => void;
}

const isField = (element: Element): element is HTMLInputElement =>
  element.matches("input, textarea");

// Watches the pointer and the focus while a sidebar is hidden, and says when its sheet comes and goes.
export function watchPeek(
  { places, triggers, onChange }: PeekWatch,
  startsSpent: boolean,
): PeekHand {
  const page = document;
  let shown = false;
  let pointer: PointerAt = "away";
  let spent = startsSpent;
  let drawn = false;
  let called = false;
  let before: Element | null = null;
  let timer = 0;
  let due: Turn | undefined;

  const focused = () => {
    const { activeElement } = page;
    return activeElement !== null &&
      places().some((place) => place.contains(activeElement))
      ? activeElement
      : undefined;
  };
  const hasOpened = () =>
    places().some((place) => place.querySelector("[data-popup-open]") !== null);
  const isHeld = () => {
    if (drawn || hasOpened()) return true;
    const own = focused();
    if (own === undefined) return false;
    if (called) return true;
    return isField(own) ? own.value !== "" : own.matches(":focus-visible");
  };

  const show = (next: boolean) => {
    window.clearTimeout(timer);
    due = undefined;
    if (shown === next) return;
    shown = next;
    if (!next) {
      const own = focused();
      const back = called ? before : null;
      called = false;
      if (own instanceof HTMLElement) own.blur();
      if (back instanceof HTMLElement && back.isConnected)
        back.focus({ preventScroll: true });
    }
    onChange(next);
    look();
  };

  const look = () => {
    const next = nextTurn({ shown, pointer, held: isHeld(), spent });
    if (next?.shown === due?.shown) return;
    window.clearTimeout(timer);
    due = next;
    if (next !== undefined)
      timer = window.setTimeout(() => show(next.shown), next.afterMs);
  };

  const point = (next: PointerAt) => {
    pointer = next;
    if (next === "away") spent = false;
    look();
  };

  const spotOf = ({ clientX, clientY }: MouseEvent, place: HTMLElement) => {
    const { left, right, top, bottom } = place.getBoundingClientRect();
    const isRight = getComputedStyle(place).direction === "rtl";
    const width = page.documentElement.clientWidth;
    const sheet = place.firstElementChild;
    const frame = {
      top,
      bottom,
      reach: (sheet instanceof HTMLElement ? sheet.offsetWidth : 0) + 2 * strip,
      atWindow: (isRight ? width - right : left) < 1,
    };
    const along = isRight ? right - clientX : clientX - left;
    return { frame, spot: { along, y: clientY } };
  };

  const onMove = (event: PointerEvent) => {
    if (event.pointerType === "touch" || drawn) return;
    const place = places().at(-1);
    if (place === undefined) return;
    const { target } = event;
    if (
      target instanceof Node &&
      triggers().some((trigger) => trigger.contains(target))
    ) {
      point("edge");
      return;
    }
    const { spot, frame } = spotOf(event, place);
    point(pointerAt(spot, frame, shown));
  };
  // Past the edge of the window at its side the pointer is still with it.
  const onLeave = (event: MouseEvent) => {
    const place = places().at(-1);
    if (place === undefined || drawn) return;
    const { clientWidth, clientHeight } = page.documentElement;
    const { spot, frame } = spotOf(event, place);
    const stays =
      shown && frame.atWindow && leftAtSide(spot, clientWidth, clientHeight);
    point(stays ? "inside" : "away");
  };
  const onFocus = () =>
    // While the focus moves it is nowhere.
    queueMicrotask(() => {
      if (focused() === undefined && !hasOpened()) called = false;
      look();
    });
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "Escape" || !shown || drawn) return;
    if (event.defaultPrevented || event.isComposing || hasOpened()) return;
    spent = true;
    show(false);
  };

  const listening = new AbortController();
  const options = { signal: listening.signal, passive: true };
  page.addEventListener("pointermove", onMove, options);
  // A frame of another page takes the moves, but says that the pointer has come to it.
  page.addEventListener("pointerover", onMove, options);
  page.documentElement.addEventListener("mouseleave", onLeave, options);
  page.addEventListener("focusin", onFocus, options);
  page.addEventListener("focusout", onFocus, options);
  page.addEventListener("input", look, options);
  page.addEventListener("keydown", onKeyDown, options);
  const popups = new MutationObserver(look);
  for (const place of places())
    popups.observe(place, {
      subtree: true,
      attributeFilter: ["data-popup-open"],
    });

  return {
    call: () => {
      if (!shown) before = page.activeElement;
      called = true;
      show(true);
    },
    sendAway: () => {
      spent = true;
      show(false);
    },
    letGo: () => {
      called = false;
      if (pointer === "away") show(false);
    },
    setDrawn: (next) => {
      drawn = next;
      look();
    },
    stop: () => {
      window.clearTimeout(timer);
      listening.abort();
      popups.disconnect();
    },
  };
}
