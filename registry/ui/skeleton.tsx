"use client";

import { type ComponentProps, type CSSProperties, useEffect } from "react";
import { classes } from "./part";
import "./skeleton.css";

export interface SkeletonProps extends Omit<
  ComponentProps<"span">,
  "children"
> {
  // A number is pixels; a string is any CSS length.
  readonly width?: number | string;
  readonly height?: number;
  // The line box the bar stands in for, so a skeleton line is exactly as tall as the text it replaces.
  readonly line?: number;
  readonly radius?: "text" | "tag" | "button" | "full";
}

export function Skeleton({
  width = "100%",
  height = 10,
  line,
  radius = "text",
  className,
  style,
  ...rest
}: SkeletonProps) {
  // The bar is drawn inside the line: margins around it would collapse between two lines and pull them together.
  const size = {
    width: typeof width === "number" ? `${width}px` : width,
    height: `${line ?? height}px`,
    "--skeleton-bar": `${height}px`,
  } as CSSProperties;
  return (
    <span
      aria-hidden
      {...rest}
      className={classes("ui-skeleton", `ui-skeleton--${radius}`, className)}
      style={{ ...size, ...style }}
    />
  );
}

const settleMs = 400;
let settling = 0;

// While a skeleton is up, and briefly after, an editor replacing it crossfades from the skeleton instead of appearing
// blank.
export function useSettling() {
  useEffect(() => {
    const root = document.documentElement;
    settling += 1;
    root.dataset["settling"] = "";
    return () => {
      window.setTimeout(() => {
        settling -= 1;
        if (settling === 0) delete root.dataset["settling"];
      }, settleMs);
    };
  }, []);
}

export const replacesSkeleton = () =>
  document.documentElement.dataset["settling"] !== undefined;
