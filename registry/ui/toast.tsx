"use client";

import { Toast as BaseToast } from "@base-ui/react/toast";
import { CircleAlert, CircleCheck, X } from "lucide-react";
import {
  type ComponentProps,
  createContext,
  type PointerEvent,
  type ReactNode,
  use,
  useEffect,
  useId,
  useRef,
} from "react";
import { Button, IconButton } from "./button";
import { confirmGlow } from "./confirm-glow";
import { Icon } from "./icon";
import { type PortalContainer, usePortalContainer } from "./portal-host";
import "./toast.css";
import { type UiTexts, useUiText } from "./ui-text";
import { classes } from "./part";

const texts: UiTexts<"close"> = {
  ja: { close: "通知を閉じる" },
  zh: { close: "关闭通知" },
  "zh-Hant": { close: "關閉通知" },
  ko: { close: "알림 닫기" },
  en: { close: "Dismiss notification" },
};

export type ToastTone = "neutral" | "success" | "danger";

export interface ToastData {
  // Anything in place of the one action button, such as a button of the app's own.
  readonly action?: ReactNode;
  readonly closable?: boolean;
}

export type ToastOptions = Parameters<
  ReturnType<typeof BaseToast.useToastManager<ToastData>>["add"]
>[0];

export const useToast = () => BaseToast.useToastManager<ToastData>();

// For code outside React: pass the result to `ToastProvider` as `toastManager`.
export const createToaster = BaseToast.createToastManager;

const marks = {
  success: CircleCheck,
  danger: CircleAlert,
  error: CircleAlert,
} as const;

const markOf = (type: string | undefined) =>
  type !== undefined && type in marks
    ? marks[type as keyof typeof marks]
    : undefined;

const arrivedMs = 240;

// The browser knows whether the user has just done something; a toast that comes by itself does not glow.
function SuccessMark() {
  const place = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (place.current !== null && navigator.userActivation?.isActive)
      confirmGlow(place.current, { after: arrivedMs });
  }, []);
  return (
    <span ref={place} className="ui-toast__mark">
      <Icon icon={CircleCheck} />
    </span>
  );
}

// A mouse marks the words, a finger on them pushes the toast away.
const leaveWordsToMouse = (event: PointerEvent<HTMLElement>) =>
  event.currentTarget.toggleAttribute(
    "data-base-ui-swipe-ignore",
    event.pointerType === "mouse",
  );

function Toasts({ closeLabel }: { readonly closeLabel: string | undefined }) {
  const { toasts } = useToast();
  const text = useUiText(texts, { close: closeLabel });
  return toasts.map((toast) => {
    const mark = markOf(toast.type);
    return (
      <BaseToast.Root key={toast.id} toast={toast} className="ui-toast">
        <BaseToast.Content className="ui-toast__content">
          {mark === undefined ? null : mark === CircleCheck ? (
            <SuccessMark />
          ) : (
            <Icon icon={mark} className="ui-toast__mark" />
          )}
          <div
            className="ui-toast__text"
            onPointerDownCapture={leaveWordsToMouse}
          >
            <BaseToast.Title className="ui-toast__title" />
            <BaseToast.Description className="ui-toast__message" />
          </div>
          {toast.data?.action}
          {toast.actionProps === undefined ? null : (
            <BaseToast.Action
              className="ui-toast__action"
              render={<Button tone="ghost" size="compact" />}
            />
          )}
          {toast.data?.closable === false ? null : (
            <BaseToast.Close
              render={
                <IconButton
                  label={text.close}
                  tone="ghost"
                  size="compact"
                  tooltipSide="top"
                  tooltipAlign="end"
                >
                  <Icon icon={X} />
                </IconButton>
              }
            />
          )}
        </BaseToast.Content>
      </BaseToast.Root>
    );
  });
}

const InsideProvider = createContext(false);

export type ToastProviderProps = Readonly<
  ComponentProps<typeof BaseToast.Provider>
> & {
  readonly className?: string;
  readonly closeLabel?: string;
  readonly container?: PortalContainer | null;
};

export function ToastProvider({
  children,
  className,
  closeLabel,
  container,
  ...rest
}: ToastProviderProps) {
  return (
    <BaseToast.Provider {...rest}>
      <InsideProvider value>{children}</InsideProvider>
      <BaseToast.Portal container={usePortalContainer(container)}>
        <BaseToast.Viewport className={classes("ui-toast-stack", className)}>
          <Toasts closeLabel={closeLabel} />
        </BaseToast.Viewport>
      </BaseToast.Portal>
    </BaseToast.Provider>
  );
}

export interface ToastStackProps {
  readonly children: ReactNode;
  readonly container?: PortalContainer | null;
}

// Works with no provider above it; under one, its toasts join that stack and never lie over it.
export function ToastStack({ children, container }: ToastStackProps) {
  const inside = use(InsideProvider);
  if (inside && container === undefined) return children;
  return <ToastProvider container={container}>{children}</ToastProvider>;
}

export interface ToastProps {
  readonly children: ReactNode;
  readonly title?: ReactNode;
  readonly tone?: ToastTone;
  readonly urgent?: boolean;
  readonly action?: ReactNode;
  // Without it the toast has no close button and stays as long as it is rendered.
  readonly onClose?: () => void;
}

// A toast that is shown for as long as it is rendered.
export function Toast({
  children,
  title,
  tone = "neutral",
  urgent = false,
  action,
  onClose,
}: ToastProps) {
  const id = useId();
  const manager = useToast();
  const latest = useRef({ manager, onClose });
  const shown = useRef(false);
  const closable = onClose !== undefined;

  useEffect(() => {
    latest.current = { manager, onClose };
  });

  useEffect(() => {
    const options = {
      title,
      description: children,
      type: tone === "neutral" ? undefined : tone,
      priority: urgent ? "high" : "low",
      data: { action, closable },
    } as const;
    if (shown.current) {
      latest.current.manager.update(id, options);
      return;
    }
    shown.current = true;
    latest.current.manager.add({
      ...options,
      id,
      timeout: 0,
      onClose: () => {
        if (shown.current) latest.current.onClose?.();
      },
    });
  }, [id, title, children, tone, urgent, action, closable]);

  useEffect(
    () => () => {
      shown.current = false;
      latest.current.manager.close(id);
    },
    [id],
  );

  return null;
}
