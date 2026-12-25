import type { ComponentProps, CSSProperties } from "react";
import { classes, type PartProps, usePart } from "./part";
import "./page.css";

// A screen as tall as its window. It never scrolls up and down itself; each pane in it does.
export function Page({ className, ...rest }: ComponentProps<"div">) {
  return <div className={classes("ui-page", className)} {...rest} />;
}

export interface PageBodyProps extends PartProps<"div"> {
  // The panes side by side, as `grid-template-columns`.
  readonly columns?: string;
}

export function PageBody({
  columns = "minmax(0, 1fr)",
  style,
  render = <main />,
  ...rest
}: PageBodyProps) {
  return usePart("main", "ui-page__body", {
    ...rest,
    render,
    style: { "--page-columns": columns, ...style } as CSSProperties,
  } as PartProps<"div">);
}

// Cards or other parts one above the other in one pane; one marked `data-fill` takes the room left.
export function PageColumn({ className, ...rest }: ComponentProps<"div">) {
  return <div className={classes("ui-page__column", className)} {...rest} />;
}

// One card in the middle: signing in, a missing page, a screen that broke.
export function EntryPage({ className, ...rest }: ComponentProps<"main">) {
  return <main className={classes("ui-entry-page", className)} {...rest} />;
}
