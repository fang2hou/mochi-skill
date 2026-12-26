"use client";

import { AlertDialog as BaseAlertDialog } from "@base-ui/react/alert-dialog";
import type { LucideIcon } from "lucide-react";
import {
  type ComponentProps,
  type CSSProperties,
  type ReactNode,
  useRef,
} from "react";
import { Button, type ButtonTone } from "./button";
import {
  DialogCloseButton,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogIcon,
  DialogTitle,
  useEasedHeight,
} from "./dialog";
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

export {
  DialogBody as AlertDialogBody,
  DialogClose as AlertDialogClose,
  DialogCloseButton as AlertDialogCloseButton,
  DialogDescription as AlertDialogDescription,
  DialogFooter as AlertDialogFooter,
  DialogHeader as AlertDialogHeader,
  DialogIcon as AlertDialogIcon,
  DialogTitle as AlertDialogTitle,
} from "./dialog";
import { classes } from "./part";

const texts: UiTexts<"cancel"> = {
  ja: { cancel: "キャンセル" },
  zh: { cancel: "取消" },
  "zh-Hant": { cancel: "取消" },
  ko: { cancel: "취소" },
  en: { cancel: "Cancel" },
};

export type AlertDialogProps = Readonly<
  ComponentProps<typeof BaseAlertDialog.Root>
> & {
  // Neither Escape nor a close button closes it; only `open` does.
  readonly locked?: boolean;
};

export function AlertDialog({
  locked = false,
  onOpenChange,
  ...rest
}: AlertDialogProps) {
  return (
    <TriggerHost>
      <BaseAlertDialog.Root
        onOpenChange={(open, details) => {
          if (locked && !open) {
            details.cancel();
            return;
          }
          onOpenChange?.(open, details);
        }}
        {...rest}
        {...useKeptClosed()}
      />
    </TriggerHost>
  );
}

export type AlertDialogTriggerProps = Readonly<
  ComponentProps<typeof BaseAlertDialog.Trigger>
>;

export function AlertDialogTrigger({ ref, ...rest }: AlertDialogTriggerProps) {
  return <BaseAlertDialog.Trigger ref={useTriggerRef(ref)} {...rest} />;
}

export type AlertDialogContentProps = Readonly<
  Omit<ComponentProps<typeof BaseAlertDialog.Popup>, "className">
> & {
  readonly className?: string;
  readonly container?: PortalContainer;
  readonly backdropClassName?: string;
};

export function AlertDialogContent({
  ref,
  className,
  container,
  backdropClassName,
  initialFocus,
  ...rest
}: AlertDialogContentProps) {
  const [hold, popup] = usePopupFocus(ref);
  return (
    <BaseAlertDialog.Portal container={usePortalContainer(container)}>
      <BaseAlertDialog.Backdrop
        forceRender
        className={classes("ui-dialog__backdrop", backdropClassName)}
      />
      <BaseAlertDialog.Popup
        ref={useEasedHeight(hold)}
        initialFocus={initialFocus ?? popup}
        className={classes("ui-dialog ui-dialog--small", className)}
        {...rest}
      />
    </BaseAlertDialog.Portal>
  );
}

export interface ConfirmDialogProps {
  readonly open: boolean;
  readonly title: ReactNode;
  readonly body?: ReactNode;
  readonly confirmLabel: ReactNode;
  readonly onConfirm: () => void;
  readonly onCancel: () => void;
  readonly icon?: LucideIcon;
  readonly tone?: Extract<ButtonTone, "primary" | "danger" | "warning">;
  readonly cancelLabel?: string;
  readonly closeLabel?: string;
  // While the confirmed work runs: nothing closes the dialog and its buttons rest.
  readonly locked?: boolean;
  readonly className?: string;
  readonly style?: CSSProperties;
  readonly container?: PortalContainer;
}

const iconToneByTone = {
  primary: "accent",
  danger: "danger",
  warning: "warning",
} as const;

export function ConfirmDialog({
  open,
  title,
  body,
  confirmLabel,
  onConfirm,
  onCancel,
  icon,
  tone = "primary",
  cancelLabel,
  closeLabel,
  locked = false,
  className,
  style,
  container,
}: ConfirmDialogProps) {
  const text = useUiText(texts, { cancel: cancelLabel });
  const cancel = useRef<HTMLButtonElement>(null);
  return (
    <AlertDialog
      open={open}
      locked={locked}
      onOpenChange={(next) => {
        if (!next) onCancel();
      }}
    >
      <AlertDialogContent
        className={className}
        style={style}
        container={container}
        initialFocus={cancel}
      >
        <DialogHeader>
          {icon && (
            <DialogIcon tone={iconToneByTone[tone]}>
              <Icon icon={icon} size={20} />
            </DialogIcon>
          )}
          <DialogTitle>{title}</DialogTitle>
          {body !== undefined && <DialogDescription>{body}</DialogDescription>}
          <DialogCloseButton label={closeLabel} disabled={locked} />
        </DialogHeader>
        <DialogFooter>
          <Button
            ref={cancel}
            tone="ghost"
            disabled={locked}
            onClick={onCancel}
          >
            {text.cancel}
          </Button>
          <Button
            tone={tone}
            leading={icon && <Icon icon={icon} />}
            disabled={locked}
            onClick={onConfirm}
          >
            {confirmLabel}
          </Button>
        </DialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
