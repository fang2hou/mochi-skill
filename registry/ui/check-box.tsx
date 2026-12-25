"use client";

import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import { CheckboxGroup as BaseCheckboxGroup } from "@base-ui/react/checkbox-group";
import { type ComponentProps, useRef } from "react";
import { confirmGlow } from "./confirm-glow";
import { classes } from "./part";
import { pressClass } from "./press";
import "./check-box.css";

export interface CheckBoxProps extends Omit<
  ComponentProps<typeof BaseCheckbox.Root>,
  "className"
> {
  // Its name where no visible text stands beside it in a `Choice` or a `Field`.
  readonly label?: string;
  readonly className?: string;
}

const checkDrawnMs = 160;

export function CheckBox({
  label,
  className,
  onCheckedChange,
  ...rest
}: CheckBoxProps) {
  const mark = useRef<SVGSVGElement>(null);
  return (
    <BaseCheckbox.Root
      aria-label={label}
      className={classes("ui-check-box", pressClass, className)}
      onCheckedChange={(checked, details) => {
        onCheckedChange?.(checked, details);
        const box = mark.current?.parentElement;
        if (checked && box)
          confirmGlow(box, { after: checkDrawnMs, holds: "[data-checked]" });
      }}
      {...rest}
    >
      <svg
        ref={mark}
        className="ui-check-box__mark"
        viewBox="0 0 16 16"
        aria-hidden
      >
        <path
          className="ui-check-box__check"
          pathLength={1}
          d="M3.75 8.125 6.5 10.875l5.75-5.75"
        />
        <path className="ui-check-box__dash" pathLength={1} d="M4.5 8h7" />
      </svg>
    </BaseCheckbox.Root>
  );
}

export interface CheckBoxGroupProps extends Omit<
  ComponentProps<typeof BaseCheckboxGroup>,
  "className"
> {
  readonly className?: string;
}

// Holds the chosen values. A `CheckBox` with `parent` in it stands for all of `allValues`.
export function CheckBoxGroup({ className, ...rest }: CheckBoxGroupProps) {
  return (
    <BaseCheckboxGroup
      className={classes("ui-check-box-group", className)}
      {...rest}
    />
  );
}
