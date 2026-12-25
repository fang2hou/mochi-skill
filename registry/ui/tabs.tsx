"use client";

import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import type { ComponentProps } from "react";
import { plainText } from "./option-list";
import { classes } from "./part";
import { segmentClass, segmentedClass, type SegmentedSize } from "./segmented";
import { SelectionThumb } from "./selection-thumb";
import "./tabs.css";

type Styled<Props> = Omit<Props, "className"> & { readonly className?: string };

export interface TabsProps<Value extends string> extends Styled<
  Omit<
    ComponentProps<typeof BaseTabs.Root>,
    "value" | "defaultValue" | "onValueChange"
  >
> {
  readonly value?: Value;
  readonly defaultValue?: Value;
  readonly onValueChange?: (value: Value) => void;
}

export function Tabs<Value extends string>({
  className,
  onValueChange,
  ...rest
}: TabsProps<Value>) {
  return (
    <BaseTabs.Root
      className={classes("ui-tabs", className)}
      onValueChange={(next: Value | null) => {
        if (next !== null) onValueChange?.(next);
      }}
      {...rest}
    />
  );
}

export interface TabsListProps extends Styled<
  ComponentProps<typeof BaseTabs.List>
> {
  readonly label: string;
  readonly size?: SegmentedSize;
  readonly fill?: boolean;
  // Lists with the same name on different screens let the background glide from one to the other.
  readonly thumbGroup?: string;
}

export function TabsList({
  label,
  size,
  fill,
  thumbGroup,
  activateOnFocus = true,
  className,
  children,
  ...rest
}: TabsListProps) {
  return (
    <BaseTabs.List
      className={segmentedClass({ size, fill, className })}
      aria-label={label}
      activateOnFocus={activateOnFocus}
      {...rest}
    >
      <SelectionThumb group={thumbGroup} />
      {children}
    </BaseTabs.List>
  );
}

export type TabsTabProps = Styled<ComponentProps<typeof BaseTabs.Tab>>;

export function TabsTab({ className, children, ...rest }: TabsTabProps) {
  const text = plainText(children);
  return (
    <BaseTabs.Tab className={segmentClass(className)} {...rest}>
      {text === undefined ? (
        children
      ) : (
        <span
          className="ui-segmented__label ui-bold-room ui-ground-ink"
          data-text={text}
        >
          {text}
        </span>
      )}
    </BaseTabs.Tab>
  );
}

export type TabsPanelProps = Styled<ComponentProps<typeof BaseTabs.Panel>>;

export function TabsPanel({ className, ...rest }: TabsPanelProps) {
  return (
    <BaseTabs.Panel
      className={classes("ui-tabs__panel", className)}
      {...rest}
    />
  );
}
