"use client";

import { Radio as BaseRadio } from "@base-ui/react/radio";
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
import type { ComponentProps } from "react";
import { classes } from "./part";
import { pressClass } from "./press";
import "./radio-group.css";

export interface RadioGroupProps<Value> extends Omit<
  BaseRadioGroup.Props<Value>,
  "className"
> {
  readonly className?: string;
}

export function RadioGroup<Value>({
  className,
  ...rest
}: RadioGroupProps<Value>) {
  return (
    <BaseRadioGroup<Value>
      className={classes("ui-radio-group", className)}
      {...rest}
    />
  );
}

export interface RadioProps extends Omit<
  ComponentProps<typeof BaseRadio.Root>,
  "className"
> {
  // Its name where no visible text stands beside it in a `Choice`.
  readonly label?: string;
  readonly className?: string;
}

export function Radio({ label, className, ...rest }: RadioProps) {
  return (
    <BaseRadio.Root
      aria-label={label}
      className={classes("ui-radio", pressClass, className)}
      {...rest}
    />
  );
}
