import type { ComponentType } from "react";
import { type LazyCode, lazyCode } from "../../registry/ui/lazy-code";

interface Module<Props> {
  readonly default: ComponentType<Props>;
}

// A page that cannot be loaded says so where it is drawn, in the boundary around it.
export const pageCode = <Props = object>(
  load: () => Promise<Module<Props>>,
): LazyCode<ComponentType<Props>> =>
  lazyCode(() =>
    load().then(
      (module) => module.default,
      (error: unknown) => {
        console.error(error);
        return () => {
          throw error;
        };
      },
    ),
  );

export const nothingToLoad: LazyCode<null> = {
  preload: () => Promise.resolve(),
  loaded: () => null,
};

// The pointer or the finger touches it, or the keyboard gets to it, a moment before it is pressed.
export const loadsAhead = (code: LazyCode<unknown>) => ({
  onPointerEnter: () => void code.preload(),
  onFocus: () => void code.preload(),
});

const settledMs = 2000;

export function loadWhenIdle(codes: readonly LazyCode<unknown>[]): () => void {
  const timer = window.setTimeout(() => {
    for (const code of codes) void code.preload();
  }, settledMs);
  return () => window.clearTimeout(timer);
}
