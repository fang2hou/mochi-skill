"use client";

import { Separator as BaseSeparator } from "@base-ui/react/separator";
import { classes } from "./part";
import "./separator.css";

export interface SeparatorProps extends Omit<BaseSeparator.Props, "className"> {
  readonly className?: string;
}

export function Separator({ className, children, ...rest }: SeparatorProps) {
  const labelled = children !== undefined && children !== null;
  return (
    <BaseSeparator
      aria-label={typeof children === "string" ? children : undefined}
      {...rest}
      className={classes("ui-separator ui-chrome", className)}
      data-labelled={labelled || undefined}
    >
      {labelled && <span className="ui-separator__label">{children}</span>}
    </BaseSeparator>
  );
}
