"use client";

import { Toolbar as Primitive } from "@base-ui/react/toolbar";
import type { LucideIcon } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { IconButton } from "./button";
import { Icon } from "./icon";
import { classes } from "./part";
import "./toolbar.css";

type Part<T extends React.ElementType> = Omit<
  ComponentProps<T>,
  "className"
> & { readonly className?: string };

// One stop for the Tab key; the arrow keys move between its parts.
export function Toolbar({ className, ...rest }: Part<typeof Primitive.Root>) {
  return (
    <Primitive.Root className={classes("ui-toolbar", className)} {...rest} />
  );
}

export function ToolbarGroup({
  className,
  ...rest
}: Part<typeof Primitive.Group>) {
  return (
    <Primitive.Group
      className={classes("ui-toolbar__group", className)}
      {...rest}
    />
  );
}

export function ToolbarSeparator({
  className,
  ...rest
}: Part<typeof Primitive.Separator>) {
  return (
    <Primitive.Separator
      className={classes("ui-toolbar__separator", className)}
      {...rest}
    />
  );
}

interface ToolbarIconButtonProps extends Omit<
  Part<typeof Primitive.Button>,
  "children" | "render"
> {
  readonly icon: LucideIcon;
  readonly label: string;
  // For a tool that is on or off; leave it out for one that only acts.
  readonly pressed?: boolean;
}

export function ToolbarIconButton({
  icon,
  label,
  pressed,
  className,
  ...rest
}: ToolbarIconButtonProps) {
  return (
    <Primitive.Button
      aria-pressed={pressed}
      render={
        <IconButton
          label={label}
          tone="plain"
          size="small"
          className={classes("ui-toolbar__tool", className)}
        >
          <Icon icon={icon} />
        </IconButton>
      }
      {...rest}
    />
  );
}

interface ToolbarButtonProps extends Part<typeof Primitive.Button> {
  readonly leading?: ReactNode;
  readonly trailing?: ReactNode;
}

// A tool with its name. With `render` it is a trigger of yours, such as that of a menu or a select.
export function ToolbarButton({
  leading,
  trailing,
  className,
  children,
  ...rest
}: ToolbarButtonProps) {
  return (
    <Primitive.Button
      className={classes("ui-toolbar__button ui-press", className)}
      {...rest}
    >
      {leading}
      {children}
      {trailing}
    </Primitive.Button>
  );
}

export function ToolbarLink({
  className,
  ...rest
}: Part<typeof Primitive.Link>) {
  return (
    <Primitive.Link
      className={classes("ui-toolbar__button ui-press", className)}
      {...rest}
    />
  );
}

export function ToolbarInput({
  className,
  ...rest
}: Part<typeof Primitive.Input>) {
  return (
    <Primitive.Input
      className={classes("ui-toolbar__input", className)}
      {...rest}
    />
  );
}
