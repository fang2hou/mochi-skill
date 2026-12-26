import type { ReactNode } from "react";
import { classes, type PartProps, usePart } from "./part";
import "./badge.css";

export type BadgeTone =
  | "neutral"
  | "accent"
  | "warning"
  | "danger"
  | "danger-strong"
  | "success"
  | "ai";

export interface BadgeProps extends PartProps<"span"> {
  readonly tone?: BadgeTone;
  readonly size?: "regular" | "row";
  readonly leading?: ReactNode;
}

export function Badge({
  tone = "neutral",
  size = "regular",
  leading,
  children,
  ...rest
}: BadgeProps) {
  const props = {
    ...rest,
    children: (
      <>
        {leading}
        <span className="ui-tabular">{children}</span>
      </>
    ),
  };
  return usePart(
    "span",
    classes("ui-badge ui-word", `ui-badge--${tone}`, `ui-badge--${size}`),
    props,
  );
}
