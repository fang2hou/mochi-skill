"use client";

import { Progress } from "@base-ui/react/progress";
import { classes } from "./part";
import "./progress-bar.css";

export type ProgressTone = "success" | "accent" | "warning" | "danger" | "ai";

export interface ProgressBarProps extends Omit<
  Progress.Root.Props,
  "className"
> {
  readonly className?: string;
  readonly label?: string;
  readonly tone?: ProgressTone;
}

export function ProgressBar({
  value,
  min = 0,
  max = 100,
  label,
  tone = "success",
  className,
  children,
  ...rest
}: ProgressBarProps) {
  return (
    <Progress.Root
      aria-label={label}
      {...rest}
      value={value}
      min={min}
      max={max}
      className={classes("ui-progress", `ui-progress--${tone}`, className)}
    >
      {children}
      <Progress.Track className="ui-progress__track">
        <Progress.Indicator
          className="ui-progress__fill"
          style={
            value === null
              ? undefined
              : {
                  width: "100%",
                  translate: `${(shareOf(value, min, max) - 1) * 100}% 0`,
                }
          }
        />
      </Progress.Track>
    </Progress.Root>
  );
}

function shareOf(value: number, min: number, max: number): number {
  return max <= min ? 0 : Math.min(1, Math.max(0, (value - min) / (max - min)));
}

export function ProgressLabel({
  className,
  ...rest
}: Omit<Progress.Label.Props, "className"> & { readonly className?: string }) {
  return (
    <Progress.Label
      {...rest}
      className={classes("ui-progress__label", className)}
    />
  );
}

export function ProgressValue({
  className,
  ...rest
}: Omit<Progress.Value.Props, "className"> & { readonly className?: string }) {
  return (
    <Progress.Value
      {...rest}
      className={classes("ui-progress__value", "ui-tabular", className)}
    />
  );
}
