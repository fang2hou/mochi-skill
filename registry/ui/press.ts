// Every control gives way by the same few pixels: a share of its size would be too little for a small button and too
// much for a wide row.
const givePx = 3;
const leastScale = 0.9;

export const pressScale = (width: number, height: number): number =>
  Math.max(leastScale, 1 - givePx / Math.max(width, height, 1));

// For `className` of a control that can be pressed; the rule is in `base.css`.
export const pressClass = "ui-press";

// For a label that answers for the control in it: a press anywhere on it, by mouse, finger or space bar, marks both of
// them with `data-held`, and one that is disabled or read only marks neither.
export const pressWholeClass = "ui-press-whole";

const toggles = ':is([role="radio"], [role="checkbox"], [role="switch"])';
const locked = ":is([data-disabled], [data-readonly])";

// All that gives way or changes its shade under this press.
function pressedAt(target: Pick<Element, "closest">): readonly HTMLElement[] {
  const whole = target.closest<HTMLElement>(`.${pressWholeClass}`);
  if (whole === null) {
    const control = target.closest<HTMLElement>(`.${pressClass}`);
    return control === null ? [] : [control];
  }
  // A button or a link in the text of the label is pressed for itself.
  const inner = target.closest<HTMLElement>(`.${pressClass}, button, a`);
  if (inner !== null && inner !== whole && !inner.matches(toggles))
    return inner.classList.contains(pressClass) ? [inner] : [];
  if (whole.querySelector(locked) !== null) return [];
  return [whole, ...whole.querySelectorAll<HTMLElement>(toggles)];
}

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

const beforeHoldMs = 50;
const leastHeldMs = 90;
const scrollPx = 8;

// Marks the controls and returns how to let them go, which waits until the press could be seen.
function hold(controls: readonly HTMLElement[]) {
  const since = performance.now();
  for (const control of controls) control.setAttribute("data-held", "");
  const release = () => {
    for (const control of controls) control.removeAttribute("data-held");
  };
  const releaseOnceSeen = () => {
    const left = leastHeldMs - (performance.now() - since);
    if (left > 0) setTimeout(release, left);
    else release();
  };
  return { release, releaseOnceSeen };
}

// The browser drops `:active` as soon as a menu opens under the press and takes the focus; the hand is still down.
function holdUnderMouse(controls: readonly HTMLElement[], page: Document) {
  const ends = ["pointerup", "pointercancel", "dragend"];
  const { release, releaseOnceSeen } = hold(controls);
  const end = () => {
    if (controls.length > 1) releaseOnceSeen();
    else release();
    for (const type of ends) page.removeEventListener(type, end, true);
  };
  for (const type of ends) page.addEventListener(type, end, true);
}

// No browser matches `:active` on a toggle that is not a button of HTML while the space bar is down.
function holdUnderKey(controls: readonly HTMLElement[], page: Document) {
  const listening = new AbortController();
  const options = { signal: listening.signal, capture: true, passive: true };
  const { releaseOnceSeen } = hold(controls);
  const end = () => {
    listening.abort();
    releaseOnceSeen();
  };
  page.addEventListener(
    "keyup",
    ({ key }) => {
      if (key === " ") end();
    },
    options,
  );
  page.addEventListener("focusout", end, options);
  page.defaultView?.addEventListener("blur", end, options);
}

// A finger may be about to scroll: the control gives way once it has rested for a moment, and a tap shorter than that
// is still seen.
function holdUnderFinger(
  controls: readonly HTMLElement[],
  page: Document,
  down: PointerEvent,
) {
  const listening = new AbortController();
  const options = { signal: listening.signal, capture: true, passive: true };
  let held: ReturnType<typeof hold> | undefined;
  const give = () => {
    held = hold(controls);
  };
  const waiting = setTimeout(give, beforeHoldMs);
  const stop = () => {
    clearTimeout(waiting);
    listening.abort();
  };
  const lift = ({ pointerId }: PointerEvent) => {
    if (pointerId !== down.pointerId) return;
    stop();
    if (held === undefined) give();
    held?.releaseOnceSeen();
  };
  const cancel = ({ pointerId }: PointerEvent) => {
    if (pointerId !== down.pointerId) return;
    stop();
    held?.release();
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
  if (target?.closest === undefined) return;
  const controls = pressedAt(target as Element);
  const [first] = controls;
  if (first === undefined) return;
  for (const control of controls) {
    if (!control.classList.contains(pressClass)) continue;
    const scale = pressScale(control.offsetWidth, control.offsetHeight);
    control.style.setProperty("--press-scale", scale.toFixed(4));
    reportRestingBox(control);
  }
  const page = first.ownerDocument;
  if ("key" in event) {
    if (!event.repeat && target.matches?.(toggles))
      holdUnderKey(controls, page);
    return;
  }
  if (event.button !== 0) return;
  if (event.pointerType === "mouse") holdUnderMouse(controls, page);
  else holdUnderFinger(controls, page, event);
}

export function watchPresses(page: Document): void {
  for (const type of ["pointerdown", "keydown"] as const)
    page.addEventListener(type, begin, { capture: true, passive: true });
  // Safari on a phone matches `:active` only on a page that listens to touches.
  page.addEventListener("touchstart", () => undefined, { passive: true });
}

if (typeof document !== "undefined") watchPresses(document);
