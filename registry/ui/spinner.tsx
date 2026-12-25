import type { ComponentProps } from "react";
import type { IconSize } from "./icon";
import { classes } from "./part";
import "./spinner.css";

export interface SpinnerProps extends Omit<ComponentProps<"svg">, "children"> {
  readonly size?: IconSize;
  // Only where no words beside it say what is being waited for.
  readonly label?: string;
}

export function Spinner({
  size = 16,
  label,
  className,
  ...rest
}: SpinnerProps) {
  return (
    <svg
      {...(label === undefined
        ? { "aria-hidden": true }
        : { role: "progressbar", "aria-label": label })}
      {...rest}
      className={classes("ui-icon", "ui-spinner", className)}
      width={size}
      height={size}
      viewBox="0 0 24 24"
    >
      <circle className="ui-spinner__track" cx="12" cy="12" r="9" />
      <g className="ui-spinner__turn">
        <circle
          className="ui-spinner__dough"
          cx="12"
          cy="12"
          r="9"
          pathLength={100}
        />
      </g>
    </svg>
  );
}
