import { useLayoutEffect, useRef, type ReactNode } from "react";
import { Card } from "../../registry/ui/card";
import { evenOut } from "./row-sums";
import "./wall.css";

const mostAdded = 14;

export const wait = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

const pixels = (value: string) => Number.parseFloat(value) || 0;

// A grid of rows one pixel high: each piece spans as many as it is tall, in the column that is chosen for it, so the
// pieces can stand in the document in the order in which they are read.
function arrange(wall: HTMLElement, added: Map<Element, number>, all: boolean) {
  const style = getComputedStyle(wall);
  const count = style.gridTemplateColumns.split(" ").length;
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
      column: Number(getComputedStyle(piece).gridColumnStart) - 1,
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
  for (const { piece, height } of measured)
    piece.style.setProperty(
      "--rows",
      String(height + (added.get(piece) ?? 0) + gap),
    );
}

export function Wall({ children }: { readonly children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const wall = ref.current;
    if (wall === null) return;
    const added = new Map<Element, number>();
    let width = wall.offsetWidth;
    arrange(wall, added, true);
    // A card that grows or shrinks by itself moves only what stands below it.
    const observer = new ResizeObserver(() => {
      const wider = wall.offsetWidth !== width;
      width = wall.offsetWidth;
      arrange(wall, added, wider);
    });
    observer.observe(wall);
    for (const content of wall.querySelectorAll(".pv-piece__content"))
      observer.observe(content);
    let gone = false;
    void document.fonts.ready.then(() => {
      if (!gone) arrange(wall, added, true);
    });
    return () => {
      gone = true;
      observer.disconnect();
    };
  }, []);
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
