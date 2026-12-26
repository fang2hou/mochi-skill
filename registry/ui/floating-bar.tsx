import type { ComponentProps } from "react";
import { classes } from "./part";
import "./floating-bar.css";

export interface FloatingBarProps extends ComponentProps<"div"> {
  readonly open?: boolean;
  // Its parts lie on one surface instead of floating each on its own.
  readonly framed?: boolean;
}

// At the bottom centre of the window, above what scrolls. A `Page` with one as its child ends its content above it.
export function FloatingBar({
  open = true,
  framed = false,
  className,
  ...rest
}: FloatingBarProps) {
  return (
    <div
      className={classes("ui-floating-bar", framed && "ui-holder", className)}
      data-open={open || undefined}
      data-framed={framed || undefined}
      inert={!open}
      {...rest}
    />
  );
}

export function FloatingBarText({
  className,
  ...rest
}: ComponentProps<"span">) {
  return (
    <span
      className={classes("ui-floating-bar__text ui-chrome", className)}
      {...rest}
    />
  );
}
