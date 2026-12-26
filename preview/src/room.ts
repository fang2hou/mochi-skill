import { type RefObject, useLayoutEffect } from "react";
import { together, type Step, watchSize } from "../../registry/ui/together";

const lengthOf = (value: string) => Number.parseFloat(value) || 0;

// Says on the element which of these widths it is below, in `data-below`. A container query asks the same, but Safari
// works out the styles of everything in a container anew in each frame in which its width changes, and that is too much
// where it holds a whole page.
export function useRoom(
  ref: RefObject<HTMLElement | null>,
  widths: readonly number[],
) {
  useLayoutEffect(() => {
    const element = ref.current;
    if (element === null) return undefined;
    const say: Step = () => {
      const { width, paddingLeft, paddingRight } = getComputedStyle(element);
      const room =
        lengthOf(width) - lengthOf(paddingLeft) - lengthOf(paddingRight);
      const below = widths.filter((each) => room < each).join(" ");
      return () => {
        if (element.dataset["below"] !== below)
          element.dataset["below"] = below;
        return undefined;
      };
    };
    together([say]);
    const watch = watchSize(say);
    // What stands on the page changes its height in answer, and that is no news here.
    watch.observe(element.closest(".ui-scroll-area__viewport") ?? element);
    return watch.disconnect;
  }, [ref, widths]);
}
