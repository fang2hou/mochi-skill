import { useLayoutEffect, useRef, type ReactNode } from "react";
import { Card } from "../../registry/ui/card";
import { type Step, together, watchSize } from "../../registry/ui/together";
import { evenOut } from "./row-sums";
import "./wall.css";

const mostAdded = 14;

export const wait = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

const pixels = (value: string) => Number.parseFloat(value) || 0;

// Each piece stands below the one before it in the column that the sheet chooses for it, so the pieces can stand in the
// document in the order in which they are read.
function arrange(
  wall: HTMLElement,
  added: Map<Element, number>,
  count: number,
  all: boolean,
  then: Step,
): Step {
  const style = getComputedStyle(wall);
  const gap = pixels(style.columnGap);
  const pieces = [...wall.children].filter(
    (piece): piece is HTMLElement =>
      piece instanceof HTMLElement && piece.getClientRects().length > 0,
  );
  const measured = pieces.map((piece) => {
    const card = piece.firstElementChild;
    const content = card?.firstElementChild;
    if (!(card instanceof HTMLElement) || !(content instanceof HTMLElement))
      return { piece, column: 0, height: 0 };
    const { paddingTop, paddingBottom, minHeight } = getComputedStyle(card);
    return {
      piece,
      column: Number(getComputedStyle(piece).getPropertyValue("--column")) - 1,
      height: Math.ceil(
        Math.max(
          content.getBoundingClientRect().height +
            pixels(paddingTop) +
            pixels(paddingBottom),
          pixels(minHeight),
        ),
      ),
    };
  });
  if (all) {
    const columns = Array.from({ length: count }, (_, column) =>
      measured.filter((each) => each.column === column),
    );
    const shares = evenOut(
      columns.map((pieces) => pieces.map(({ height }) => height)),
      gap,
      mostAdded,
    );
    for (const [column, cards] of columns.entries())
      for (const [index, { piece }] of cards.entries())
        added.set(piece, shares[column]?.[index] ?? 0);
  }
  return () => {
    const ends = Array.from({ length: count }, () => 0);
    for (const { piece, column, height } of measured) {
      const top = ends[column] ?? 0;
      const whole = height + (added.get(piece) ?? 0);
      piece.style.top = `${top}px`;
      piece.style.height = `${whole}px`;
      ends[column] = top + whole + gap;
    }
    const height = `${Math.max(...ends) - gap}px`;
    if (wall.style.height === height) return undefined;
    wall.style.height = height;
    return then;
  };
}

interface WallProps {
  // Asked once the pieces stand, in the same frame.
  readonly onArranged: Step;
  readonly children: ReactNode;
}

export function Wall({ onArranged, children }: WallProps) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const wall = ref.current;
    if (wall === null) return;
    const added = new Map<Element, number>();
    let width = 0;
    let count = 0;
    // A card that grows or shrinks by itself moves only what stands below it.
    const answer: Step = () => {
      // Out of view it waits until the sidebar has come to rest; its cards call then.
      if (
        wall.firstElementChild?.firstElementChild?.checkVisibility() === false
      )
        return undefined;
      const before = { width, count };
      width = wall.offsetWidth;
      count = Number(getComputedStyle(wall).getPropertyValue("--columns"));
      const isOther = width !== before.width || count !== before.count;
      return arrange(wall, added, count, isOther, onArranged);
    };
    together([answer]);
    // The page says how much room there is, which decides on the columns, in the same step in which the pieces are
    // placed. Where it says something else than before, they are placed once more right after it.
    const page = wall.closest<HTMLElement>(".pv-opening");
    const observer = watchSize(() => {
      const room = page?.dataset["below"];
      const placed = answer();
      return () => {
        const then = placed?.();
        return () => (page?.dataset["below"] === room ? then?.() : answer());
      };
    });
    observer.observe(wall);
    for (const content of wall.querySelectorAll(".pv-piece__content"))
      observer.observe(content);
    const seen = new IntersectionObserver(
      (entries) =>
        wall.toggleAttribute("data-far", !entries.at(-1)?.isIntersecting),
      { root: wall.closest(".ui-scroll-area__viewport"), rootMargin: "100px" },
    );
    seen.observe(wall);
    let gone = false;
    const evenOutWithFonts = async () => {
      // Fonts that the first of them brings along are asked for only in the next frame.
      do {
        await document.fonts.ready;
        await new Promise(requestAnimationFrame);
      } while (document.fonts.status === "loading");
      width = 0;
      if (!gone) together([answer]);
    };
    void evenOutWithFonts();
    return () => {
      gone = true;
      seen.disconnect();
      observer.disconnect();
    };
  }, [onArranged]);
  return (
    <div ref={ref} className="pv-wall">
      {children}
    </div>
  );
}

export type PieceTone = "white" | "cream" | "gold" | "ink";

interface PieceProps {
  readonly name: string;
  readonly label: string;
  readonly tone?: PieceTone;
  readonly children: ReactNode;
}

export function Piece({ name, label, tone = "white", children }: PieceProps) {
  return (
    <section className="pv-piece" data-piece={name} aria-label={label}>
      <Card
        render={<div />}
        className={`pv-piece__card${tone === "gold" ? " ui-gold-ground" : ""}`}
        data-paint={tone}
        tone={tone === "cream" ? "subtle" : "surface"}
        outlined={tone === "white"}
      >
        <div className="pv-piece__content">{children}</div>
      </Card>
    </section>
  );
}
