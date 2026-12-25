"use client";

import { ToggleGroup as BaseToggleGroup } from "@base-ui/react/toggle-group";
import { classes } from "./part";
import "./toggle-group.css";

export interface ToggleGroupProps<Value extends string> extends Omit<
  BaseToggleGroup.Props<Value>,
  "className"
> {
  readonly label: string;
  // On one shared ground, as in the toolbar of an editor; otherwise the toggles stand apart and wrap.
  readonly joined?: boolean;
  readonly className?: string;
}

export function ToggleGroup<Value extends string>({
  label,
  joined = false,
  className,
  ...rest
}: ToggleGroupProps<Value>) {
  return (
    <BaseToggleGroup<Value>
      aria-label={label}
      className={classes(
        "ui-toggle-group",
        joined && "ui-toggle-group--joined",
        className,
      )}
      {...rest}
    />
  );
}
