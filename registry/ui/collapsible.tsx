"use client";

import { Collapsible as Primitive } from "@base-ui/react/collapsible";
import { ChevronDown } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { Icon } from "./icon";
import { classes } from "./part";
import "./collapsible.css";

type Part<T extends React.ElementType> = Omit<
  ComponentProps<T>,
  "className"
> & { readonly className?: string };

export function Collapsible({
  className,
  ...rest
}: Part<typeof Primitive.Root>) {
  return (
    <Primitive.Root
      className={classes("ui-collapsible", className)}
      {...rest}
    />
  );
}

interface CollapsibleTriggerProps extends Part<typeof Primitive.Trigger> {
  // At the end of the line, such as a count.
  readonly trailing?: ReactNode;
}

// With `render` any button of yours opens the part, drawn as it is.
export function CollapsibleTrigger({
  trailing,
  className,
  render,
  children,
  ...rest
}: CollapsibleTriggerProps) {
  if (render !== undefined)
    return (
      <Primitive.Trigger render={render} className={className} {...rest}>
        {children}
      </Primitive.Trigger>
    );
  return (
    <Primitive.Trigger
      className={classes("ui-collapsible__trigger", className)}
      {...rest}
    >
      <span className="ui-collapsible__chevron">
        <Icon icon={ChevronDown} />
      </span>
      <span className="ui-collapsible__label">{children}</span>
      {trailing !== undefined && (
        <span className="ui-collapsible__trailing">{trailing}</span>
      )}
    </Primitive.Trigger>
  );
}

export function CollapsiblePanel({
  className,
  children,
  ...rest
}: Part<typeof Primitive.Panel>) {
  return (
    <Primitive.Panel
      className={classes("ui-collapsible__panel", className)}
      {...rest}
    >
      <div className="ui-collapsible__content">{children}</div>
    </Primitive.Panel>
  );
}
