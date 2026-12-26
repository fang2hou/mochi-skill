import type { ReactNode } from "react";
import { classes, type PartProps, usePart } from "./part";
import "./chip.css";

export type ChipTone =
  | "neutral"
  | "quiet"
  | "accent"
  | "danger"
  | "warning"
  | "success"
  | "ai"
  | "white";

export interface ChipProps extends PartProps<"span"> {
  readonly tone?: ChipTone;
  readonly leading?: ReactNode;
  readonly trailing?: ReactNode;
}

export function Chip({
  tone = "neutral",
  leading,
  trailing,
  children,
  ...rest
}: ChipProps) {
  const props = {
    ...rest,
    children: (
      <>
        {leading}
        <span className="ui-tabular">{children}</span>
        {trailing}
      </>
    ),
  };
  return usePart("span", classes("ui-chip ui-word", `ui-chip--${tone}`), props);
}
