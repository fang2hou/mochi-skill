// Every control gives way by the same few pixels: a share of its size would be too little for a small button and too
// much for a wide row.
const givePx = 3;
const leastScale = 0.9;

export const pressScale = (width: number, height: number): number =>
  Math.max(leastScale, 1 - givePx / Math.max(width, height, 1));

// For `className` of a control that can be pressed; the rule is in `base.css`.
export const pressClass = "ui-press";

// What is placed beside the control, such as its menu, asks for its box at any moment of the press. It gets the one
// the control has at rest, or the menu would move along.
function reportRestingBox(control: HTMLElement) {
  control.getBoundingClientRect = () => {
    const box = Element.prototype.getBoundingClientRect.call(control);
    const scale = Number.parseFloat(getComputedStyle(control).scale) || 1;
    const width = box.width / scale;
    const height = box.height / scale;
    return new DOMRect(
      box.x - (width - box.width) / 2,
      box.y - (height - box.height) / 2,
      width,
      height,
    );
  };
}

// The browser drops `:active` as soon as a menu opens under the press and takes the focus; the hand is still down.
function hold(control: HTMLElement) {
  const page = control.ownerDocument;
  const ends = ["pointerup", "pointercancel", "dragend"];
  const release = () => {
    control.removeAttribute("data-held");
    for (const type of ends) page.removeEventListener(type, release, true);
  };
  control.setAttribute("data-held", "");
  for (const type of ends) page.addEventListener(type, release, true);
}

const beforeHoldMs = 50;
const leastHeldMs = 90;
const scrollPx = 8;

// A finger may be about to scroll: the control gives way once it has rested for a moment, and a tap shorter than that
// is still seen.
function holdUnderFinger(control: HTMLElement, down: PointerEvent) {
  const page = control.ownerDocument;
  const listening = new AbortController();
  const options = { signal: listening.signal, capture: true, passive: true };
  let since: number | undefined;
  const give = () => {
    since = performance.now();
    control.setAttribute("data-held", "");
  };
  const waiting = setTimeout(give, beforeHoldMs);
  const release = () => control.removeAttribute("data-held");
  const stop = () => {
    clearTimeout(waiting);
    listening.abort();
  };
  const lift = ({ pointerId }: PointerEvent) => {
    if (pointerId !== down.pointerId) return;
    stop();
    if (since === undefined) give();
    setTimeout(release, leastHeldMs - (performance.now() - (since ?? 0)));
  };
  const cancel = ({ pointerId }: PointerEvent) => {
    if (pointerId !== down.pointerId) return;
    stop();
    release();
  };
  const move = (event: PointerEvent) => {
    const { clientX, clientY } = event;
    if (Math.hypot(clientX - down.clientX, clientY - down.clientY) > scrollPx)
      cancel(event);
  };
  page.addEventListener("pointerup", lift, options);
  page.addEventListener("pointercancel", cancel, options);
  page.addEventListener("pointermove", move, options);
}

// A sheet cannot read the size of an element, so it is measured when the press begins.
function begin(event: PointerEvent | KeyboardEvent) {
  if ("key" in event && event.key !== " ") return;
  const target = event.composedPath()[0] as Partial<Element> | undefined;
  const control = target?.closest?.<HTMLElement>(`.${pressClass}`);
  if (!control) return;
  const scale = pressScale(control.offsetWidth, control.offsetHeight);
  control.style.setProperty("--press-scale", scale.toFixed(4));
  reportRestingBox(control);
  if (!("pointerType" in event) || event.button !== 0) return;
  if (event.pointerType === "mouse") hold(control);
  else holdUnderFinger(control, event);
}

export function watchPresses(page: Document): void {
  for (const type of ["pointerdown", "keydown"] as const)
    page.addEventListener(type, begin, { capture: true, passive: true });
  // Safari on a phone matches `:active` only on a page that listens to touches.
  page.addEventListener("touchstart", () => undefined, { passive: true });
}

if (typeof document !== "undefined") watchPresses(document);
