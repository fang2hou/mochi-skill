import type { Step } from "../../registry/ui/together";

// Where the first of these places in view has gone.
export function movedBy(
  before: ReadonlyMap<unknown, number>,
  now: ReadonlyMap<unknown, number>,
  scrolled: number,
): number {
  let first: { readonly mark: unknown; readonly top: number } | undefined;
  for (const [mark, top] of before)
    if (top >= scrolled && now.has(mark) && top < (first?.top ?? Infinity))
      first = { mark, top };
  return first === undefined ? 0 : (now.get(first.mark) ?? 0) - first.top;
}

// Keeps what one reads where it is when something above it gets higher or lower, in the frame in which it does. Safari
// does so by itself only now and then where a page settles in more than one pass.
export function samePlace(page: HTMLElement, marks: string): Step {
  const view = page.closest(".ui-scroll-area__viewport");
  let known: ReadonlyMap<Element, number> = new Map();
  let height = 0;
  return () => {
    if (view === null || page.offsetHeight === height) return undefined;
    height = page.offsetHeight;
    const { scrollTop } = view;
    const origin = view.getBoundingClientRect().top - scrollTop;
    const now = new Map(
      [...page.querySelectorAll(marks)].map((mark) => [
        mark,
        mark.getBoundingClientRect().top - origin,
      ]),
    );
    const moved = scrollTop > 0 ? movedBy(known, now, scrollTop) : 0;
    known = now;
    return () => {
      // Safari cuts off a fraction, and the page would creep.
      if (Math.abs(moved) >= 1) view.scrollTop = Math.round(scrollTop + moved);
      return undefined;
    };
  };
}
