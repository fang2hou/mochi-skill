"use client";

import {
  autoUpdate,
  computePosition,
  flip,
  offset,
  type Placement,
  type ReferenceElement,
  shift,
  size,
  type SizeOptions,
} from "@floating-ui/dom";
import { type RefObject, useLayoutEffect } from "react";

export const viewportMargin = 12;

export function viewportSize({
  matchWidth = false,
  capHeight = true,
} = {}): SizeOptions {
  return {
    padding: viewportMargin,
    apply({
      placement,
      availableWidth,
      availableHeight,
      rects,
      elements: { floating },
    }) {
      const view = floating.ownerDocument.defaultView ?? window;
      const vertical =
        placement.startsWith("top") || placement.startsWith("bottom");
      const width = vertical
        ? view.innerWidth - viewportMargin * 2
        : availableWidth;
      const height = vertical
        ? availableHeight
        : view.innerHeight - viewportMargin * 2;
      if (matchWidth)
        floating.style.width = `${Math.round(rects.reference.width)}px`;
      floating.style.maxWidth = `${Math.floor(width)}px`;
      if (!capHeight) return;
      floating.style.maxHeight = `${Math.floor(height)}px`;
      floating.style.overflowY = floating.scrollHeight > height ? "auto" : "";
    },
  };
}

export interface FloatingOptions {
  readonly placement?: Placement;
  readonly gap?: number;
  readonly matchWidth?: boolean;
  // For a panel whose height changes while it is open: it stays on the side it opened on.
  readonly holdSide?: boolean;
}

export function placeFloating(
  reference: ReferenceElement,
  floating: HTMLElement,
  {
    placement = "bottom-end",
    gap = 6,
    matchWidth = false,
    holdSide = false,
  }: FloatingOptions = {},
): () => void {
  let held: Placement | undefined;
  const place = async () => {
    const result = await computePosition(reference, floating, {
      strategy: "fixed",
      placement: held ?? placement,
      middleware: [
        offset(gap),
        ...(held === undefined ? [flip({ padding: viewportMargin })] : []),
        shift({ padding: viewportMargin }),
        size(viewportSize({ matchWidth })),
      ],
    });
    if (holdSide) held = result.placement;
    Object.assign(floating.style, {
      position: "fixed",
      inset: "auto",
      left: `${Math.round(result.x)}px`,
      top: `${Math.round(result.y)}px`,
    });
    const side = result.placement.split("-")[0] ?? "bottom";
    floating.style.transformOrigin = originAt(
      reference.getBoundingClientRect(),
      floating,
      side,
      result,
    );
    floating.dataset["side"] = side;
    floating.dataset["placed"] = "true";
  };
  return autoUpdate(reference, floating, () => void place());
}

function clamp(value: number, max: number): number {
  return Math.round(Math.min(max, Math.max(0, value)));
}

function originAt(
  trigger: { left: number; top: number; width: number; height: number },
  floating: HTMLElement,
  side: string,
  at: { x: number; y: number },
): string {
  const width = floating.offsetWidth;
  const height = floating.offsetHeight;
  const x =
    side === "left"
      ? width
      : side === "right"
        ? 0
        : clamp(trigger.left + trigger.width / 2 - at.x, width);
  const y =
    side === "top"
      ? height
      : side === "bottom"
        ? 0
        : clamp(trigger.top + trigger.height / 2 - at.y, height);
  return `${x}px ${y}px`;
}

export function useAnchoredPopover(
  anchor: RefObject<HTMLElement | null>,
  panel: RefObject<HTMLElement | null>,
  open: boolean,
  { placement, gap, matchWidth }: FloatingOptions = {},
): void {
  useLayoutEffect(() => {
    const reference = anchor.current;
    const floating = panel.current;
    if (!open || reference === null || floating === null) return undefined;
    return placeFloating(reference, floating, { placement, gap, matchWidth });
  }, [anchor, panel, open, placement, gap, matchWidth]);
}
