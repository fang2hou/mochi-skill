"use client";

import { type MouseEvent, useRef } from "react";

const dragPx = 3;

// For words that are pressed and can be marked all the same, such as a title edited in place: tells the end of a drag over them from a press. The
// marks alone do not say it, for a press on marked words takes them away only after its click.
export function useMarking() {
  const from = useRef({ x: 0, y: 0 });
  return {
    noteStart: ({ clientX, clientY }: MouseEvent) => {
      from.current = { x: clientX, y: clientY };
    },
    hasMarked: ({ clientX, clientY }: MouseEvent, words: Element): boolean => {
      const { x, y } = from.current;
      const selection = words.ownerDocument.getSelection();
      return (
        Math.hypot(clientX - x, clientY - y) > dragPx &&
        selection !== null &&
        !selection.isCollapsed &&
        selection.containsNode(words, true)
      );
    },
  };
}
