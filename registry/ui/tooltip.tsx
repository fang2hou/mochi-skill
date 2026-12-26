"use client";

import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import type {
  ComponentProps,
  CSSProperties,
  ReactElement,
  ReactNode,
} from "react";
import { viewportMargin } from "./floating-placement";
import {
  type PortalContainer,
  TriggerHost,
  usePopupSide,
  usePortalContainer,
  useTriggerRef,
} from "./portal-host";
import "./tooltip.css";
import { classes } from "./part";

const hoverDelay = 400;

export type TooltipProviderProps = Readonly<
  ComponentProps<typeof BaseTooltip.Provider>
>;

// Around a row of buttons: once one tooltip has shown, its neighbours answer without the wait.
export function TooltipProvider({
  delay = hoverDelay,
  ...rest
}: TooltipProviderProps) {
  return <BaseTooltip.Provider delay={delay} {...rest} />;
}

export type TooltipRootProps = Readonly<
  ComponentProps<typeof BaseTooltip.Root>
>;

export function TooltipRoot(props: TooltipRootProps) {
  return (
    <TriggerHost>
      <BaseTooltip.Root {...props} />
    </TriggerHost>
  );
}

export type TooltipTriggerProps = Readonly<
  Omit<ComponentProps<typeof BaseTooltip.Trigger>, "className">
> & { readonly className?: string };

export function TooltipTrigger({
  ref,
  delay = hoverDelay,
  ...rest
}: TooltipTriggerProps) {
  return (
    <BaseTooltip.Trigger ref={useTriggerRef(ref)} delay={delay} {...rest} />
  );
}

type PositionerProps = ComponentProps<typeof BaseTooltip.Positioner>;

export type TooltipSide = NonNullable<PositionerProps["side"]>;
export type TooltipAlign = NonNullable<PositionerProps["align"]>;

export type TooltipContentProps = Readonly<
  Omit<ComponentProps<typeof BaseTooltip.Popup>, "className">
> & {
  readonly className?: string;
  readonly side?: TooltipSide;
  readonly align?: TooltipAlign;
  readonly sideOffset?: PositionerProps["sideOffset"];
  readonly alignOffset?: PositionerProps["alignOffset"];
  readonly anchor?: PositionerProps["anchor"];
  readonly container?: PortalContainer | null;
};

export function TooltipContent({
  className,
  side = "bottom",
  align = "center",
  sideOffset = 8,
  alignOffset,
  anchor,
  container,
  ...rest
}: TooltipContentProps) {
  const [drawnOn, hold] = usePopupSide(anchor);
  return (
    <BaseTooltip.Portal container={usePortalContainer(container)}>
      <BaseTooltip.Positioner
        ref={hold}
        className={classes("ui-tooltip__positioner", drawnOn)}
        positionMethod="fixed"
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        anchor={anchor}
        collisionPadding={viewportMargin}
      >
        <BaseTooltip.Popup
          className={classes("ui-tooltip ui-chrome", className)}
          {...rest}
        />
      </BaseTooltip.Positioner>
    </BaseTooltip.Portal>
  );
}

export function TooltipShortcut({
  className,
  ...rest
}: Readonly<ComponentProps<"span">>) {
  return (
    <span className={classes("ui-tooltip__shortcut", className)} {...rest} />
  );
}

export interface TooltipProps {
  readonly label: ReactNode;
  // The element the tooltip describes; it becomes the trigger and keeps its own props.
  readonly children: ReactElement<Record<string, unknown>>;
  readonly shortcut?: ReactNode;
  readonly side?: TooltipSide;
  readonly align?: TooltipAlign;
  readonly delay?: number;
  readonly disabled?: boolean;
  readonly open?: boolean;
  readonly defaultOpen?: boolean;
  readonly onOpenChange?: TooltipRootProps["onOpenChange"];
  readonly className?: string;
  readonly style?: CSSProperties;
  readonly container?: PortalContainer | null;
}

export function Tooltip({
  label,
  children,
  shortcut,
  side,
  align,
  delay,
  disabled,
  open,
  defaultOpen,
  onOpenChange,
  className,
  style,
  container,
}: TooltipProps) {
  return (
    <TooltipRoot
      disabled={disabled}
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
    >
      <TooltipTrigger delay={delay} render={children} />
      <TooltipContent
        side={side}
        align={align}
        className={className}
        style={style}
        container={container}
      >
        {label}
        {shortcut === undefined ? null : (
          <TooltipShortcut>{shortcut}</TooltipShortcut>
        )}
      </TooltipContent>
    </TooltipRoot>
  );
}
