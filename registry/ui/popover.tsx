"use client";

import { Popover as BasePopover } from "@base-ui/react/popover";
import {
  type ComponentProps,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { viewportMargin } from "./floating-placement";
import "./popover.css";
import {
  type PortalContainer,
  TriggerHost,
  usePopupSide,
  usePortalContainer,
  useTriggerRef,
} from "./portal-host";
import { popMotion } from "./presence";
import { classes } from "./part";

type Styled<Props> = Readonly<Omit<Props, "className">> & {
  readonly className?: string;
};

export type PopoverProps = Readonly<ComponentProps<typeof BasePopover.Root>>;

export function Popover(props: PopoverProps) {
  return (
    <TriggerHost>
      <BasePopover.Root {...props} />
    </TriggerHost>
  );
}

export type PopoverTriggerProps = Readonly<
  ComponentProps<typeof BasePopover.Trigger>
>;

export function PopoverTrigger({ ref, ...rest }: PopoverTriggerProps) {
  return <BasePopover.Trigger ref={useTriggerRef(ref)} {...rest} />;
}

type PositionerProps = ComponentProps<typeof BasePopover.Positioner>;
type Side = NonNullable<PositionerProps["side"]>;

const sides: readonly string[] = [
  "top",
  "bottom",
  "left",
  "right",
  "inline-start",
  "inline-end",
];

const isSide = (value: string | undefined): value is Side =>
  value !== undefined && sides.includes(value);

type Placing = Readonly<
  Pick<
    PositionerProps,
    | "anchor"
    | "side"
    | "align"
    | "sideOffset"
    | "alignOffset"
    | "collisionAvoidance"
    | "collisionBoundary"
    | "collisionPadding"
    | "sticky"
  >
> & {
  // For a panel whose height changes while it is open: it stays on the side it opened on.
  readonly holdSide?: boolean;
  readonly positionerClassName?: string;
};

function Positioner({
  holdSide = false,
  side,
  collisionAvoidance,
  positionerClassName,
  sideOffset = 6,
  collisionPadding = viewportMargin,
  anchor,
  ...rest
}: Placing & Pick<PositionerProps, "children">) {
  const positioner = useRef<HTMLDivElement>(null);
  const [drawnOn, takeSide] = usePopupSide(anchor);
  const hold = useCallback(
    (element: HTMLDivElement | null) => {
      positioner.current = element;
      takeSide(element);
    },
    [takeSide],
  );
  const [held, setHeld] = useState<Side>();
  useEffect(() => {
    if (!holdSide) return undefined;
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => {
        const placed = positioner.current?.dataset["side"];
        if (isSide(placed)) setHeld(placed);
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [holdSide]);
  return (
    <BasePopover.Positioner
      ref={hold}
      anchor={anchor}
      className={classes(
        "ui-popover__positioner",
        positionerClassName,
        drawnOn,
      )}
      positionMethod="fixed"
      side={held ?? side}
      sideOffset={sideOffset}
      collisionPadding={collisionPadding}
      collisionAvoidance={
        held === undefined
          ? collisionAvoidance
          : { side: "none", align: "shift", fallbackAxisSide: "none" }
      }
      {...rest}
    />
  );
}

export type PopoverContentProps = Styled<
  ComponentProps<typeof BasePopover.Popup>
> &
  Placing & {
    readonly container?: PortalContainer;
    readonly keepMounted?: boolean;
    // Room for text and fields; without it the popup hugs rows 4 px in, like a menu.
    readonly padded?: boolean;
  };

export function PopoverContent({
  className,
  container,
  keepMounted,
  padded = false,
  anchor,
  side,
  align,
  sideOffset,
  alignOffset,
  collisionAvoidance,
  collisionBoundary,
  collisionPadding,
  sticky,
  holdSide,
  positionerClassName,
  ...rest
}: PopoverContentProps) {
  return (
    <BasePopover.Portal
      container={usePortalContainer(container)}
      keepMounted={keepMounted}
    >
      <Positioner
        anchor={anchor}
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        collisionAvoidance={collisionAvoidance}
        collisionBoundary={collisionBoundary}
        collisionPadding={collisionPadding}
        sticky={sticky}
        holdSide={holdSide}
        positionerClassName={positionerClassName}
      >
        <BasePopover.Popup
          className={classes(
            "ui-popover",
            padded && "ui-popover--padded",
            popMotion,
            className,
          )}
          {...rest}
        />
      </Positioner>
    </BasePopover.Portal>
  );
}

export type PopoverTitleProps = Styled<
  ComponentProps<typeof BasePopover.Title>
>;

export function PopoverTitle({ className, ...rest }: PopoverTitleProps) {
  return (
    <BasePopover.Title
      className={classes("ui-popover__title", className)}
      {...rest}
    />
  );
}

export type PopoverDescriptionProps = Styled<
  ComponentProps<typeof BasePopover.Description>
>;

export function PopoverDescription({
  className,
  ...rest
}: PopoverDescriptionProps) {
  return (
    <BasePopover.Description
      className={classes("ui-popover__description", className)}
      {...rest}
    />
  );
}

export type PopoverCloseProps = Readonly<
  ComponentProps<typeof BasePopover.Close>
>;

// Closes on press; give it a look with `render={<Button tone="ghost" />}`.
export function PopoverClose(props: PopoverCloseProps) {
  return <BasePopover.Close {...props} />;
}
