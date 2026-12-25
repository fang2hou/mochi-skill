"use client";

import {
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

// A region is read when its text changes after it has come into the page, so the words follow it a moment later.
const sayAfterMs = 100;
// Gone again once it is read, so nobody who walks through the page meets it twice.
const clearAfterMs = 3000;

// A sentence for a screen reader, said politely: put `region` into the part once and call `announce`. Only the last
// of several in quick succession is said.
export function useAnnouncement(): {
  readonly region: ReactNode;
  readonly announce: (text: string) => void;
} {
  const [text, setText] = useState("");
  const timers = useRef<readonly number[]>([]);
  const stop = () => {
    for (const timer of timers.current) window.clearTimeout(timer);
  };
  useEffect(() => stop, []);
  const announce = useCallback((next: string) => {
    stop();
    timers.current = [
      window.setTimeout(() => setText(next), sayAfterMs),
      window.setTimeout(() => setText(""), clearAfterMs),
    ];
  }, []);
  const region = useMemo(
    () => (
      <span role="status" className="ui-spoken" data-unspoken>
        {text}
      </span>
    ),
    [text],
  );
  return { region, announce };
}
