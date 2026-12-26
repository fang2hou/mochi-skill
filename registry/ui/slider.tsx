"use client";

import { Slider as BaseSlider } from "@base-ui/react/slider";
import type { ReactNode } from "react";
import { classes } from "./part";
import "./slider.css";

type SliderValue = number | readonly number[];

export interface SliderProps<Value extends SliderValue> extends Omit<
  BaseSlider.Root.Props<Value>,
  "className" | "children"
> {
  // Stands over the slider; without it give an `aria-label` or put the slider in a `Field`.
  readonly label?: ReactNode;
  // Shows the value at the end of the label's line: as `format` writes it, or as this function does.
  readonly showValue?:
    | boolean
    | ((formatted: readonly string[], values: readonly number[]) => ReactNode);
  // The names of the thumbs of a range, in order.
  readonly thumbLabels?: readonly string[];
  readonly className?: string;
}

const countOf = (value: SliderValue | undefined) =>
  typeof value === "object" ? value.length : 1;

export function Slider<Value extends SliderValue>({
  label,
  showValue = false,
  thumbLabels,
  className,
  "aria-label": name,
  ...rest
}: SliderProps<Value>) {
  const thumbs = countOf(rest.value ?? rest.defaultValue);
  const joined = (formatted: readonly string[]) => formatted.join(" – ");
  return (
    <BaseSlider.Root
      thumbAlignment="edge"
      className={classes("ui-slider ui-chrome", className)}
      {...rest}
    >
      {(label !== undefined || showValue !== false) && (
        <div className="ui-slider__head">
          {label !== undefined && (
            <BaseSlider.Label className="ui-slider__label">
              {label}
            </BaseSlider.Label>
          )}
          {showValue !== false && (
            <BaseSlider.Value className="ui-slider__value ui-tabular">
              {showValue === true ? joined : showValue}
            </BaseSlider.Value>
          )}
        </div>
      )}
      <BaseSlider.Control className="ui-slider__control ui-touch">
        <BaseSlider.Track className="ui-slider__track">
          <BaseSlider.Indicator className="ui-slider__fill" />
          {Array.from({ length: thumbs }, (_, index) => (
            <BaseSlider.Thumb
              key={index}
              index={index}
              aria-label={thumbLabels?.[index] ?? name}
              className="ui-slider__thumb"
            />
          ))}
        </BaseSlider.Track>
      </BaseSlider.Control>
    </BaseSlider.Root>
  );
}
