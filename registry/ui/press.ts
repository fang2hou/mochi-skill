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

// A sheet cannot read the size of an element, so it is measured when the press begins.
function begin(event: PointerEvent | KeyboardEvent) {
  if ("key" in event && event.key !== " ") return;
  const target = event.composedPath()[0] as Partial<Element> | undefined;
  const control = target?.closest?.<HTMLElement>(`.${pressClass}`);
  if (!control) return;
  const scale = pressScale(control.offsetWidth, control.offsetHeight);
  control.style.setProperty("--press-scale", scale.toFixed(4));
  reportRestingBox(control);
  // A finger may be about to scroll, which only the browser knows.
  if ("pointerType" in event && event.pointerType === "mouse")
    if (event.button === 0) hold(control);
}

export function watchPresses(page: Document): void {
  for (const type of ["pointerdown", "keydown"] as const)
    page.addEventListener(type, begin, { capture: true, passive: true });
}

if (typeof document !== "undefined") watchPresses(document);
