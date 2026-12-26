"use client";

import { Drawer as BaseDrawer } from "@base-ui/react/drawer";
import { X } from "lucide-react";
import { type ComponentProps, createContext, type ReactNode, use } from "react";
import { IconButton } from "./button";
import "./drawer.css";
import { Icon } from "./icon";
import {
  type PortalContainer,
  TriggerHost,
  usePopupFocus,
  useKeptClosed,
  usePortalContainer,
  useTriggerRef,
} from "./portal-host";
import { type UiTexts, useUiText } from "./ui-text";
import { classes } from "./part";

type Styled<Props> = Readonly<Omit<Props, "className">> & {
  readonly className?: string;
};

const texts: UiTexts<"close"> = {
  ja: { close: "閉じる" },
  zh: { close: "关闭" },
  "zh-Hant": { close: "關閉" },
  ko: { close: "닫기" },
  en: { close: "Close" },
};

export type DrawerSide = "right" | "left" | "bottom" | "top";

const swipeBySide = {
  right: "right",
  left: "left",
  bottom: "down",
  top: "up",
} as const;

const SideContext = createContext<DrawerSide>("right");

export type DrawerProps = Readonly<
  Omit<ComponentProps<typeof BaseDrawer.Root>, "children" | "swipeDirection">
> & {
  // The edge it comes from and is swiped back to; "bottom" is the sheet.
  readonly side?: DrawerSide;
  readonly children?: ReactNode;
};

export function Drawer({ side = "right", children, ...rest }: DrawerProps) {
  return (
    <BaseDrawer.Root
      swipeDirection={swipeBySide[side]}
      {...rest}
      {...useKeptClosed()}
    >
      <TriggerHost>
        <SideContext value={side}>{children}</SideContext>
      </TriggerHost>
    </BaseDrawer.Root>
  );
}

export type DrawerTriggerProps = Readonly<
  ComponentProps<typeof BaseDrawer.Trigger>
>;

export function DrawerTrigger({ ref, ...rest }: DrawerTriggerProps) {
  return <BaseDrawer.Trigger ref={useTriggerRef(ref)} {...rest} />;
}

export type DrawerSize = "regular" | "large";

export type DrawerContentProps = Styled<
  ComponentProps<typeof BaseDrawer.Popup>
> & {
  // `large` for a record with its form or a table; at the side 640 px instead of 420, as a sheet 960 instead of 640.
  readonly size?: DrawerSize;
  readonly container?: PortalContainer;
  readonly backdropClassName?: string;
};

export function DrawerContent({
  ref,
  size = "regular",
  container,
  className,
  backdropClassName,
  initialFocus,
  children,
  ...rest
}: DrawerContentProps) {
  const [hold, popup] = usePopupFocus(ref);
  const side = use(SideContext);
  const sheet = side === "bottom" || side === "top";
  return (
    <BaseDrawer.Portal container={usePortalContainer(container)}>
      <BaseDrawer.Backdrop
        className={classes("ui-drawer__backdrop", backdropClassName)}
      />
      <BaseDrawer.Viewport
        className={`ui-drawer__viewport ui-drawer__viewport--${side}`}
      >
        <BaseDrawer.Popup
          ref={hold}
          initialFocus={initialFocus ?? popup}
          className={classes(
            "ui-drawer ui-lined",
            `ui-drawer--${side}`,
            size === "large" && "ui-drawer--large",
            className,
          )}
          {...rest}
        >
          {sheet && <span aria-hidden className="ui-drawer__handle" />}
          <BaseDrawer.Content className="ui-drawer__content">
            {children}
          </BaseDrawer.Content>
        </BaseDrawer.Popup>
      </BaseDrawer.Viewport>
    </BaseDrawer.Portal>
  );
}

export type DrawerHeaderProps = Readonly<ComponentProps<"header">>;

export function DrawerHeader({ className, ...rest }: DrawerHeaderProps) {
  return (
    <header className={classes("ui-drawer__header", className)} {...rest} />
  );
}

export type DrawerTitleProps = Styled<ComponentProps<typeof BaseDrawer.Title>>;

export function DrawerTitle({ className, ...rest }: DrawerTitleProps) {
  return (
    <BaseDrawer.Title
      className={classes("ui-drawer__title", className)}
      {...rest}
    />
  );
}

export type DrawerDescriptionProps = Styled<
  ComponentProps<typeof BaseDrawer.Description>
>;

export function DrawerDescription({
  className,
  ...rest
}: DrawerDescriptionProps) {
  return (
    <BaseDrawer.Description
      className={classes("ui-drawer__description", className)}
      {...rest}
    />
  );
}

export type DrawerBodyProps = Readonly<ComponentProps<"div">>;

export function DrawerBody({ className, ...rest }: DrawerBodyProps) {
  return <div className={classes("ui-drawer__body", className)} {...rest} />;
}

export type DrawerFooterProps = Readonly<ComponentProps<"footer">>;

export function DrawerFooter({ className, ...rest }: DrawerFooterProps) {
  return (
    <footer className={classes("ui-drawer__footer", className)} {...rest} />
  );
}

export type DrawerCloseProps = Styled<
  ComponentProps<typeof BaseDrawer.Close>
> & {
  // The name of the icon button; with `render` the button is yours and so is its text.
  readonly label?: string;
};

export function DrawerClose({
  label,
  render,
  className,
  children,
  ...rest
}: DrawerCloseProps) {
  const text = useUiText(texts, { close: label });
  if (render !== undefined)
    return (
      <BaseDrawer.Close render={render} className={className} {...rest}>
        {children}
      </BaseDrawer.Close>
    );
  return (
    <BaseDrawer.Close
      render={
        <IconButton label={text.close} tone="plain" tooltipAlign="end">
          {children ?? <Icon icon={X} size={20} />}
        </IconButton>
      }
      className={classes("ui-drawer__close", className)}
      {...rest}
    />
  );
}
