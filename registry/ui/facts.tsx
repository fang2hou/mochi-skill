"use client";

import { type ComponentProps, Fragment, type ReactNode } from "react";
import { classes } from "./part";
import "./facts.css";

// The space written between two facts keeps them two words for a screen reader and in copied text.

export interface FactsProps extends Omit<ComponentProps<"span">, "children"> {
  readonly items: readonly ReactNode[];
}

// Facts that stand side by side: the first leads in bold, the others follow lighter.
export function Facts({ items, className, ...rest }: FactsProps) {
  return (
    <span className={classes("ui-facts", className)} {...rest}>
      {items.map((item, index) => (
        <Fragment key={index}>
          {index > 0 && " "}
          <span className="ui-fact">{item}</span>
        </Fragment>
      ))}
    </span>
  );
}

export interface TalliesProps extends Omit<ComponentProps<"span">, "children"> {
  readonly items: readonly (readonly [label: string, value: ReactNode])[];
}

// Figures of equal rank, each a light label with its value in bold.
export function Tallies({ items, className, ...rest }: TalliesProps) {
  return (
    <span className={classes("ui-tallies ui-tabular", className)} {...rest}>
      {items.map(([label, value], index) => (
        <Fragment key={label}>
          {index > 0 && " "}
          <span className="ui-tally">
            {label} <strong>{value}</strong>
          </span>
        </Fragment>
      ))}
    </span>
  );
}
