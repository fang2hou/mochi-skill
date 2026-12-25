import type { ComponentProps } from "react";
import { classes } from "./part";
import "./stable-text.css";

export interface StableTextProps extends Omit<
  ComponentProps<"span">,
  "children"
> {
  readonly current: string;
  readonly variants: readonly string[];
  readonly align?: "start" | "center" | "end";
}

export function StableText({
  current,
  variants,
  align = "start",
  className,
  ...rest
}: StableTextProps) {
  const all = [...new Set([...variants, current])];
  return (
    <span
      {...rest}
      className={classes("ui-stable-text", className)}
      data-align={align}
    >
      {all.map((text) => (
        <span
          key={text}
          className="ui-stable-text__item"
          data-current={text === current || undefined}
          aria-hidden={text === current ? undefined : true}
        >
          {text}
        </span>
      ))}
    </span>
  );
}
