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

// Safari hands a slide over to its compositor some frames after it began; work that starts sooner holds it up.
const framesFirst = 4;
const unseenMs = 250;

// What was pressed is painted and on its way before the work it sets off begins. A page that is not seen paints
// nothing and does not wait for it.
export function afterPaint(work: () => void) {
  let begun = false;
  const begin = () => {
    if (begun) return;
    begun = true;
    work();
  };
  let left = framesFirst;
  const count = () => {
    left -= 1;
    if (left > 0) requestAnimationFrame(count);
    else window.setTimeout(begin);
  };
  requestAnimationFrame(count);
  window.setTimeout(begin, unseenMs);
}
