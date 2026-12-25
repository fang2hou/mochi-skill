import type { ButtonHTMLAttributes, ReactNode, Ref } from "react";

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

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  readonly ref?: Ref<HTMLButtonElement>;
  readonly tone: ButtonTone;
  readonly size?: ButtonSize;
  readonly leading?: ReactNode;
  readonly trailing?: ReactNode;
}

export function Button({
  tone,
  size = "regular",
  leading,
  trailing,
  children,
  className,
  ...rest
}: ButtonProps) {
  const classes = ["button", `button--${tone}`, `button--${size}`, className]
    .filter(Boolean)
    .join(" ");
  return (
    <button type="button" className={classes} {...rest}>
      {leading}
      {children}
      {trailing}
    </button>
  );
}

export type IconButtonTone =
  "quiet" | "plain" | "ghost" | "secondary" | "danger" | "success";

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  readonly ref?: Ref<HTMLButtonElement>;
  readonly label: string;
  readonly size?: ButtonSize;
  readonly tone?: IconButtonTone;
  readonly tooltipAlign?: "center" | "end";
  readonly children: ReactNode;
}

export function IconButton({
  label,
  size = "regular",
  tone = "quiet",
  tooltipAlign = "center",
  className,
  children,
  ...rest
}: IconButtonProps) {
  const classes = [
    "icon-button",
    `icon-button--${size}`,
    `icon-button--${tone}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <button
      type="button"
      aria-label={label}
      data-tooltip={label}
      data-tooltip-align={tooltipAlign === "end" ? "end" : undefined}
      className={classes}
      {...rest}
    >
      {children}
    </button>
  );
}
