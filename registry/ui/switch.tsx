"use client";

import { Switch as BaseSwitch } from "@base-ui/react/switch";
import type { ComponentProps } from "react";
import { classes } from "./part";
import { pressClass } from "./press";
import "./switch.css";

export interface SwitchProps extends Omit<
  ComponentProps<typeof BaseSwitch.Root>,
  "className"
> {
  // Its name where no visible text stands beside it in a `Choice` or a `Field`.
  readonly label?: string;
  readonly size?: "regular" | "small";
  readonly className?: string;
}

export function Switch({
  label,
  size = "regular",
  className,
  ...rest
}: SwitchProps) {
  return (
    <BaseSwitch.Root
      aria-label={label}
      className={classes(
        "ui-switch ui-holder",
        pressClass,
        `ui-switch--${size}`,
        className,
      )}
      {...rest}
    >
      <BaseSwitch.Thumb className="ui-switch__thumb" />
    </BaseSwitch.Root>
  );
}
