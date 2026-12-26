"use client";

import type { ComponentProps, KeyboardEvent, PointerEvent } from "react";
import type { LineHand } from "./line-hand";
import type { LineLimits, LinePlace } from "./panel-sizes";
import { classes } from "./part";
import "./panel-line.css";

export type PanelsOrientation = "horizontal" | "vertical";

const stepPx = 8;
const largeStepPx = 32;
// A hand that has moved less may be about to click twice, which is asked of the line itself.
const movedPx = 3;

const isRightToLeft = (element: Element) =>
  getComputedStyle(element).direction === "rtl";

// Lies over the whole window while a line is held: no text is marked, nothing below answers the pointer, a frame of
// another page does not swallow it, and the cursor stays.
function layVeil(page: Document, orientation: PanelsOrientation): HTMLElement {
  const veil = page.createElement("div");
  veil.className = "ui-panel-line__veil";
  veil.dataset["panels"] = orientation;
  page.body.append(veil);
  return veil;
}

function followHand(
  event: PointerEvent<HTMLElement>,
  orientation: PanelsOrientation,
  hand: LineHand,
  onHeldChange: ((held: boolean) => void) | undefined,
) {
  const line: HTMLElement = event.currentTarget;
  const across = orientation === "horizontal";
  const { pointerId } = event;
  const start = across ? event.clientX : event.clientY;
  const sign = across && isRightToLeft(line) ? -1 : 1;
  const hold = hand.take();
  const listening = new AbortController();
  const options = { signal: listening.signal };
  let veil: HTMLElement | undefined;
  let by = 0;
  let frame = 0;
  // Once in a frame: a pointer says more often where it is, and Safari lays the page out each time to find what is
  // below it.
  const draw = () => {
    frame = 0;
    hold.draw(by * sign);
  };
  line.setPointerCapture(pointerId);
  line.setAttribute("data-drawn", "");
  onHeldChange?.(true);
  line.addEventListener(
    "pointermove",
    (moved) => {
      if (moved.pointerId !== pointerId) return;
      by = (across ? moved.clientX : moved.clientY) - start;
      if (Math.abs(by) > movedPx)
        veil ??= layVeil(line.ownerDocument, orientation);
      if (frame === 0) frame = requestAnimationFrame(draw);
    },
    options,
  );
  const drop = (ended: globalThis.PointerEvent) => {
    if (ended.pointerId !== pointerId) return;
    listening.abort();
    if (frame !== 0) {
      cancelAnimationFrame(frame);
      draw();
    }
    veil?.remove();
    line.removeAttribute("data-drawn");
    hold.drop();
    onHeldChange?.(false);
  };
  for (const type of ["pointerup", "pointercancel", "lostpointercapture"])
    line.addEventListener(type, drop as EventListener, options);
}

const signs: Readonly<
  Record<PanelsOrientation, Readonly<Record<string, number>>>
> = {
  horizontal: { ArrowLeft: -1, ArrowRight: 1 },
  vertical: { ArrowUp: -1, ArrowDown: 1 },
};

function moveByKey(
  event: KeyboardEvent<HTMLElement>,
  orientation: PanelsOrientation,
  hand: LineHand,
): boolean {
  if (event.altKey || event.ctrlKey || event.metaKey) return false;
  const sign = signs[orientation][event.key];
  if (sign !== undefined) {
    const turned =
      orientation === "horizontal" && isRightToLeft(event.currentTarget);
    const px = event.shiftKey ? largeStepPx : stepPx;
    hand.step(sign * px * (turned ? -1 : 1));
    return true;
  }
  if (event.key === "Home") hand.toEnd("least");
  else if (event.key === "End") hand.toEnd("most");
  else if (event.key === "Enter") hand.toggle();
  else return false;
  return true;
}

// Where the line stands, for a screen reader.
export function sayPlace(
  line: HTMLElement,
  { least, most, foldsAt = {} }: LineLimits,
  { size }: LinePlace,
): void {
  const values = {
    "aria-valuemin": foldsAt.before ?? least,
    "aria-valuemax": foldsAt.after ?? most,
    "aria-valuenow": size,
  };
  for (const [name, value] of Object.entries(values))
    line.setAttribute(name, `${Math.round(value)}`);
  line.setAttribute("aria-valuetext", `${Math.round(size)} px`);
}

export interface PanelLineProps extends Omit<
  ComponentProps<"div">,
  "children" | "role"
> {
  readonly hand: () => LineHand | undefined;
  // How the panels lie: side by side, or one above the other.
  readonly orientation?: PanelsOrientation;
  // Off where the grounds of the panels part them already.
  readonly ruled?: boolean;
  readonly disabled?: boolean;
  readonly onHeldChange?: (held: boolean) => void;
}

// The line between two panels, by hand and by key. It knows nothing of the panels; `hand` does.
export function PanelLine({
  hand,
  orientation = "horizontal",
  ruled = true,
  disabled = false,
  onHeldChange,
  className,
  onPointerDown,
  onMouseDown,
  onKeyDown,
  onDoubleClick,
  ...rest
}: PanelLineProps) {
  return (
    <div
      role="separator"
      tabIndex={disabled ? undefined : 0}
      aria-orientation={
        orientation === "horizontal" ? "vertical" : "horizontal"
      }
      aria-disabled={disabled || undefined}
      data-panels={orientation}
      data-ruled={ruled || undefined}
      className={classes("ui-panel-line", className)}
      onPointerDown={(event) => {
        onPointerDown?.(event);
        const mover = hand();
        if (disabled || event.button !== 0 || !event.isPrimary || !mover)
          return;
        followHand(event, orientation, mover, onHeldChange);
      }}
      onMouseDown={(event) => {
        onMouseDown?.(event);
        // Neither text is marked from here nor does a field lose the focus.
        event.preventDefault();
      }}
      onDoubleClick={(event) => {
        onDoubleClick?.(event);
        if (!disabled) hand()?.toNormal();
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        const mover = hand();
        if (disabled || event.defaultPrevented || !mover) return;
        if (moveByKey(event, orientation, mover)) event.preventDefault();
      }}
      {...rest}
    >
      <span aria-hidden className="ui-panel-line__grip" />
    </div>
  );
}
