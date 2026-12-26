"use client";

import { type RefObject, useEffect, useRef } from "react";

// For a mode that takes the place of what one was doing, such as dictating: it has the focus while it is there, Escape
// leaves it, and the focus goes back to where it was unless the page has given it to something else.
export function useTakeover(
  root: RefObject<HTMLElement | null>,
  onLeave: () => void,
): void {
  const leave = useRef(onLeave);
  useEffect(() => {
    leave.current = onLeave;
  });
  const before = useRef<Element>(null);
  useEffect(() => {
    const page = document;
    before.current ??= page.activeElement;
    root.current?.focus({ preventScroll: true });
    // A press beside it leaves the focus on the page itself; Escape still means this.
    const onKeyDown = (event: KeyboardEvent) => {
      const { activeElement } = page;
      const isOurs =
        activeElement === page.body ||
        root.current?.contains(activeElement) === true;
      if (
        event.key !== "Escape" ||
        event.defaultPrevented ||
        event.isComposing ||
        !isOurs
      )
        return;
      event.preventDefault();
      leave.current();
    };
    page.addEventListener("keydown", onKeyDown);
    return () => {
      page.removeEventListener("keydown", onKeyDown);
      if (page.activeElement === page.body && before.current?.isConnected)
        (before.current as HTMLElement).focus?.({ preventScroll: true });
    };
  }, [root]);
}
