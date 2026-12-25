"use client";

import { PreviewCard as BasePreviewCard } from "@base-ui/react/preview-card";
import type { ComponentProps } from "react";
import { viewportMargin } from "./floating-placement";
import {
  type PortalContainer,
  TriggerHost,
  usePopupSide,
  usePortalContainer,
  useTriggerRef,
} from "./portal-host";
import { popMotion } from "./presence";
import "./preview-card.css";
import { classes } from "./part";

export type PreviewCardProps = Readonly<
  ComponentProps<typeof BasePreviewCard.Root>
>;

export function PreviewCard(props: PreviewCardProps) {
  return (
    <TriggerHost>
      <BasePreviewCard.Root {...props} />
    </TriggerHost>
  );
}

export type PreviewCardTriggerProps = Readonly<
  Omit<ComponentProps<typeof BasePreviewCard.Trigger>, "className">
> & { readonly className?: string };

export function PreviewCardTrigger({
  ref,
  className,
  ...rest
}: PreviewCardTriggerProps) {
  return (
    <BasePreviewCard.Trigger
      ref={useTriggerRef(ref)}
      className={classes("ui-preview-card__trigger ui-touch", className)}
      {...rest}
    />
  );
}

type PositionerProps = ComponentProps<typeof BasePreviewCard.Positioner>;

export type PreviewCardContentProps = Readonly<
  Omit<ComponentProps<typeof BasePreviewCard.Popup>, "className">
> & {
  readonly className?: string;
  readonly side?: PositionerProps["side"];
  readonly align?: PositionerProps["align"];
  readonly sideOffset?: PositionerProps["sideOffset"];
  readonly alignOffset?: PositionerProps["alignOffset"];
  readonly anchor?: PositionerProps["anchor"];
  readonly container?: PortalContainer | null;
};

export function PreviewCardContent({
  className,
  side = "bottom",
  align = "start",
  sideOffset = 6,
  alignOffset,
  anchor,
  container,
  ...rest
}: PreviewCardContentProps) {
  const [drawnOn, hold] = usePopupSide(anchor);
  return (
    <BasePreviewCard.Portal container={usePortalContainer(container)}>
      <BasePreviewCard.Positioner
        ref={hold}
        className={classes("ui-preview-card__positioner", drawnOn)}
        positionMethod="fixed"
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        anchor={anchor}
        collisionPadding={viewportMargin}
      >
        <BasePreviewCard.Popup
          className={classes("ui-preview-card", popMotion, className)}
          {...rest}
        />
      </BasePreviewCard.Positioner>
    </BasePreviewCard.Portal>
  );
}
