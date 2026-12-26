import type { ComponentProps } from "react";
import { ChangingText, type ChangingTextProps } from "./changing-text";
import { classes } from "./part";
import "./stable-text.css";

export interface StableTextProps extends Omit<
  ComponentProps<"span">,
  "children"
> {
  readonly current: string;
  readonly variants: readonly string[];
  readonly align?: "start" | "center" | "end";
  readonly carried?: ChangingTextProps["carried"];
}

export function StableText({
  current,
  variants,
  align = "start",
  carried,
  className,
  ...rest
}: StableTextProps) {
  return (
    <span
      {...rest}
      className={classes("ui-stable-text", className)}
      data-align={align}
    >
      <ChangingText text={current} carried={carried} />
      {[...new Set(variants)].map((text) => (
        <span key={text} className="ui-stable-text__room" aria-hidden>
          {text}
        </span>
      ))}
    </span>
  );
}
