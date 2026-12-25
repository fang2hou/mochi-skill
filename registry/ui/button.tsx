"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import type { ReactNode } from "react";
import "./button.css";

export type ButtonTone =
  | "primary"
  | "secondary"
  | "ghost"
  | "quiet"
  | "plain"
  | "danger"
  | "danger-soft"
  | "danger-tint"
  | "warning"
  | "warning-soft"
  | "surface"
  | "ai";
export type ButtonSize = "regular" | "small" | "compact" | "tiny";

type BaseButtonProps = Readonly<
  Omit<React.ComponentProps<typeof BaseButton>, "className">
>;

export interface ButtonProps extends BaseButtonProps {
  readonly tone: ButtonTone;
  readonly size?: ButtonSize;
  readonly leading?: ReactNode;
  readonly trailing?: ReactNode;
  readonly className?: string;
}

const join = (...classes: readonly (string | undefined)[]) =>
  classes.filter(Boolean).join(" ");

export function Button({
  tone,
  size = "regular",
  leading,
  trailing,
  children,
  className,
  ...rest
}: ButtonProps) {
  return (
    <BaseButton
      className={join(
        "ui-button",
        `ui-button--${tone}`,
        `ui-button--${size}`,
        className,
      )}
      {...rest}
    >
      {leading}
      {children}
      {trailing}
    </BaseButton>
  );
}

export type IconButtonTone =
  "quiet" | "plain" | "ghost" | "secondary" | "danger" | "success";

export interface IconButtonProps extends BaseButtonProps {
  readonly label: string;
  readonly size?: ButtonSize;
  readonly tone?: IconButtonTone;
  readonly tooltip?: boolean;
  readonly tooltipAlign?: "center" | "end";
  readonly tooltipSide?: "bottom" | "top";
  readonly className?: string;
  readonly children: ReactNode;
}

export function IconButton({
  label,
  size = "regular",
  tone = "quiet",
  tooltip = true,
  tooltipAlign = "center",
  tooltipSide = "bottom",
  className,
  children,
  ...rest
}: IconButtonProps) {
  return (
    <BaseButton
      aria-label={label}
      data-tooltip={tooltip ? label : undefined}
      data-tooltip-align={tooltipAlign === "end" ? "end" : undefined}
      data-tooltip-side={tooltipSide === "top" ? "top" : undefined}
      className={join(
        "ui-icon-button",
        `ui-icon-button--${size}`,
        `ui-icon-button--${tone}`,
        className,
      )}
      {...rest}
    >
      {children}
    </BaseButton>
  );
}
