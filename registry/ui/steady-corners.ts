"use client";

import { type Ref, type RefCallback, useCallback, useState } from "react";

interface Corners {
  readonly borderTopLeftRadius: number;
  readonly borderTopRightRadius: number;
  readonly borderBottomRightRadius: number;
  readonly borderBottomLeftRadius: number;
}

const cornerKeys = [
  "borderTopLeftRadius",
  "borderTopRightRadius",
  "borderBottomRightRadius",
  "borderBottomLeftRadius",
] as const;

function readCorners(element: Element): Corners | undefined {
  const style = (element.ownerDocument.defaultView ?? window).getComputedStyle(
    element,
  );
  const [topLeft, topRight, bottomRight, bottomLeft] = cornerKeys.map((key) =>
    Number.parseFloat(style[key]),
  );
  const corners = {
    borderTopLeftRadius: topLeft ?? 0,
    borderTopRightRadius: topRight ?? 0,
    borderBottomRightRadius: bottomRight ?? 0,
    borderBottomLeftRadius: bottomLeft ?? 0,
  };
  return cornerKeys.some((key) => corners[key] > 0) ? corners : undefined;
}

const sameCorners = (a: Corners | undefined, b: Corners | undefined) =>
  a === b ||
  (a !== undefined &&
    b !== undefined &&
    cornerKeys.every((key) => a[key] === b[key]));

// A layout animation scales the box, and Motion counter-scales only the radii it holds as pixel values, so
// the radius the stylesheet resolved is handed to it; otherwise the corners stretch and snap back at the end.
// Give it to a ground that holds no text: what is in a scaled box is scaled with it, and scaled back it trembles. The
// text lies over the ground, in a box that is not animated, and what is added is uncovered by a `clipPath`.
export function useSteadyCorners<T extends Element>(
  forwarded?: Ref<T>,
): { readonly ref: RefCallback<T>; readonly style: Corners | undefined } {
  const [corners, setCorners] = useState<Corners>();
  const ref = useCallback(
    (element: T | null) => {
      if (typeof forwarded === "function") forwarded(element);
      else if (forwarded !== undefined && forwarded !== null)
        forwarded.current = element;
      if (element === null) return;
      const next = readCorners(element);
      setCorners((current) => (sameCorners(current, next) ? current : next));
    },
    [forwarded],
  );
  return { ref, style: corners };
}
