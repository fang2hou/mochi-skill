"use client";

import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import {
  type ComponentProps,
  type ReactNode,
  type Ref,
  type RefCallback,
  useCallback,
} from "react";
import { IconButton } from "./button";
import "./dialog.css";
import { Icon } from "./icon";
import {
  type PortalContainer,
  TriggerHost,
  usePopupFocus,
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

const milliseconds = (token: string) =>
  Number.parseFloat(token) * (token.trim().endsWith("ms") ? 1 : 1000);

// A dialog whose content changes while it is open eases to its new height instead of jumping.
export function useEasedHeight<Target extends HTMLElement>(
  ref: Ref<Target> | undefined,
): RefCallback<Target> {
  return useCallback(
    (element: Target | null) => {
      const pass = (value: Target | null) => {
        if (typeof ref === "function") ref(value);
        else if (ref) ref.current = value;
      };
      pass(element);
      if (element === null) return undefined;
      const view = element.ownerDocument.defaultView ?? window;
      let settled: number | undefined;
      let easing = false;
      const observer = new view.ResizeObserver(([entry]) => {
        const height = entry?.borderBoxSize[0]?.blockSize;
        if (height === undefined || easing) return;
        const from = settled;
        settled = height;
        if (
          from === undefined ||
          Math.abs(height - from) < 1 ||
          view.matchMedia("(prefers-reduced-motion: reduce)").matches
        )
          return;
        const style = view.getComputedStyle(element);
        easing = true;
        const motion = element.animate(
          { height: [`${from}px`, `${height}px`], overflow: ["clip", "clip"] },
          {
            duration: milliseconds(
              style.getPropertyValue("--duration-screen") || "240ms",
            ),
            easing: style.getPropertyValue("--ease-out").trim() || "ease-out",
          },
        );
        const done = () => {
          easing = false;
        };
        motion.addEventListener("finish", done);
        motion.addEventListener("cancel", done);
      });
      observer.observe(element);
      return () => {
        observer.disconnect();
        pass(null);
      };
    },
    [ref],
  );
}

export type DialogProps = Readonly<ComponentProps<typeof BaseDialog.Root>> & {
  // Neither Escape, a press outside nor a close button closes it; only `open` does.
  readonly locked?: boolean;
};

export function Dialog({
  locked = false,
  disablePointerDismissal = true,
  onOpenChange,
  ...rest
}: DialogProps) {
  return (
    <TriggerHost>
      <BaseDialog.Root
        disablePointerDismissal={disablePointerDismissal}
        onOpenChange={(open, details) => {
          if (locked && !open) {
            details.cancel();
            return;
          }
          onOpenChange?.(open, details);
        }}
        {...rest}
      />
    </TriggerHost>
  );
}

export type DialogTriggerProps = Readonly<
  ComponentProps<typeof BaseDialog.Trigger>
>;

export function DialogTrigger({ ref, ...rest }: DialogTriggerProps) {
  return <BaseDialog.Trigger ref={useTriggerRef(ref)} {...rest} />;
}

export type DialogContentProps = Styled<
  ComponentProps<typeof BaseDialog.Popup>
> & {
  readonly container?: PortalContainer;
  readonly keepMounted?: boolean;
  readonly backdropClassName?: string;
};

export function DialogContent({
  ref,
  className,
  container,
  keepMounted,
  backdropClassName,
  initialFocus,
  ...rest
}: DialogContentProps) {
  const [hold, popup] = usePopupFocus(ref);
  return (
    <BaseDialog.Portal
      container={usePortalContainer(container)}
      keepMounted={keepMounted}
    >
      <BaseDialog.Backdrop
        forceRender
        className={classes("ui-dialog__backdrop", backdropClassName)}
      />
      <BaseDialog.Popup
        ref={useEasedHeight(hold)}
        initialFocus={initialFocus ?? popup}
        className={classes("ui-dialog", className)}
        {...rest}
      />
    </BaseDialog.Portal>
  );
}

export type DialogHeaderProps = Styled<ComponentProps<"header">>;

// Lays out an optional DialogIcon, the title with its description, and the close button.
export function DialogHeader({ className, ...rest }: DialogHeaderProps) {
  return (
    <header className={classes("ui-dialog__header", className)} {...rest} />
  );
}

export type DialogIconProps = Styled<ComponentProps<"span">> & {
  readonly tone?: "accent" | "ai" | "danger" | "warning";
};

export function DialogIcon({
  tone = "accent",
  className,
  ...rest
}: DialogIconProps) {
  return (
    <span
      className={classes(
        "ui-dialog__icon",
        `ui-dialog__icon--${tone}`,
        className,
      )}
      {...rest}
    />
  );
}

export type DialogTitleProps = Styled<
  ComponentProps<typeof BaseDialog.Title>
> & {
  readonly size?: "regular" | "large";
};

export function DialogTitle({
  size = "regular",
  className,
  ...rest
}: DialogTitleProps) {
  return (
    <BaseDialog.Title
      className={classes(
        "ui-dialog__title",
        size === "large" && "ui-dialog__title--large",
        className,
      )}
      {...rest}
    />
  );
}

export type DialogDescriptionProps = Styled<
  ComponentProps<typeof BaseDialog.Description>
>;

export function DialogDescription({
  className,
  ...rest
}: DialogDescriptionProps) {
  return (
    <BaseDialog.Description
      className={classes("ui-dialog__description", className)}
      {...rest}
    />
  );
}

export type DialogBodyProps = Styled<ComponentProps<"div">>;

// The part that gives way when the dialog is taller than the window.
export function DialogBody({ className, ...rest }: DialogBodyProps) {
  return <div className={classes("ui-dialog__body", className)} {...rest} />;
}

export type DialogFooterProps = Styled<ComponentProps<"footer">>;

export function DialogFooter({ className, ...rest }: DialogFooterProps) {
  return (
    <footer className={classes("ui-dialog__footer", className)} {...rest} />
  );
}

export type DialogCloseProps = Readonly<
  ComponentProps<typeof BaseDialog.Close>
>;

// Closes on press; give it a look with `render={<Button tone="ghost" />}`.
export function DialogClose(props: DialogCloseProps) {
  return <BaseDialog.Close {...props} />;
}

export type DialogCloseButtonProps = Styled<
  Omit<ComponentProps<typeof BaseDialog.Close>, "render">
> & {
  readonly label?: string;
  readonly children?: ReactNode;
};

export function DialogCloseButton({
  label,
  className,
  children,
  ...rest
}: DialogCloseButtonProps) {
  const text = useUiText(texts, { close: label });
  return (
    <BaseDialog.Close
      render={
        <IconButton label={text.close} tone="plain" tooltipAlign="end">
          {children ?? <Icon icon={X} size={20} />}
        </IconButton>
      }
      className={classes("ui-dialog__close", className)}
      {...rest}
    />
  );
}
