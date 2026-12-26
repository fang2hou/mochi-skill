"use client";

import { Accordion as Primitive } from "@base-ui/react/accordion";
import { ChevronDown } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { Icon } from "./icon";
import { classes } from "./part";
import { pressClass } from "./press";
import "./accordion.css";

type Part<T extends React.ElementType> = Omit<
  ComponentProps<T>,
  "className"
> & { readonly className?: string };

interface AccordionProps extends Part<typeof Primitive.Root> {
  // Each item on a surface of its own, or rows with lines between them inside a card.
  readonly variant?: "surfaces" | "lines";
  // Any number stays open. With `false` opening one closes the other, and what stands below that one moves.
  readonly multiple?: boolean;
}

export function Accordion({
  variant = "surfaces",
  multiple = true,
  className,
  ...rest
}: AccordionProps) {
  return (
    <Primitive.Root
      className={classes("ui-accordion", className)}
      data-variant={variant}
      multiple={multiple}
      {...rest}
    />
  );
}

export function AccordionItem({
  className,
  ...rest
}: Part<typeof Primitive.Item>) {
  return (
    <Primitive.Item
      className={classes("ui-accordion__item", className)}
      {...rest}
    />
  );
}

interface AccordionTriggerProps extends Part<typeof Primitive.Trigger> {
  readonly leading?: ReactNode;
  readonly trailing?: ReactNode;
}

export function AccordionTrigger({
  leading,
  trailing,
  className,
  children,
  ...rest
}: AccordionTriggerProps) {
  return (
    <Primitive.Header className="ui-accordion__header">
      <Primitive.Trigger
        className={classes("ui-accordion__trigger", pressClass, className)}
        {...rest}
      >
        {leading}
        <span className="ui-accordion__label">{children}</span>
        {trailing}
        <span className="ui-accordion__chevron">
          <Icon icon={ChevronDown} />
        </span>
      </Primitive.Trigger>
    </Primitive.Header>
  );
}

export function AccordionPanel({
  className,
  children,
  ...rest
}: Part<typeof Primitive.Panel>) {
  return (
    <Primitive.Panel
      className={classes("ui-accordion__panel", className)}
      {...rest}
    >
      <div className="ui-accordion__content">{children}</div>
    </Primitive.Panel>
  );
}
