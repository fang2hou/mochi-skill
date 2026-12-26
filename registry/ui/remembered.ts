"use client";

import { useCallback, useState, useSyncExternalStore } from "react";

// What the storage refuses lasts as long as the page.
const refused = new Map<string, string>();
const listeners = new Set<() => void>();

export function recall(key: string): string | undefined {
  const own = refused.get(key);
  if (own !== undefined) return own;
  try {
    return localStorage.getItem(key) ?? undefined;
  } catch {
    return undefined;
  }
}

export function remember(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
    refused.delete(key);
  } catch {
    refused.set(key, value);
  }
  for (const listener of listeners) listener();
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
const never = () => () => undefined;
const nothing = () => undefined;

// A text kept under a key, there at the first paint. HTML from a server knows nothing of it, and React puts it right
// before that HTML is painted anew. Without a key it lasts as long as the part.
export function useRemembered(
  key: string | undefined,
): readonly [string | undefined, (value: string) => void] {
  const [own, setOwn] = useState<string>();
  const kept = useSyncExternalStore(
    key === undefined ? never : subscribe,
    key === undefined ? nothing : () => recall(key),
    nothing,
  );
  const keep = useCallback(
    (value: string) => {
      if (key === undefined) setOwn(value);
      else remember(key, value);
    },
    [key],
  );
  return [key === undefined ? own : kept, keep];
}
