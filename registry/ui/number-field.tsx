"use client";

import { NumberField as BaseNumberField } from "@base-ui/react/number-field";
import { Minus, Plus } from "lucide-react";
import type { ReactNode, Ref } from "react";
import { FieldBox, fieldIconSize, type FieldSize } from "./field-box";
import { Icon } from "./icon";
import { classes } from "./part";
import { pressClass } from "./press";
import { useUiText } from "./ui-text";
import "./number-field.css";

const texts = {
  ja: { decrease: "減らす", increase: "増やす" },
  zh: { decrease: "减少", increase: "增加" },
  "zh-Hant": { decrease: "減少", increase: "增加" },
  ko: { decrease: "줄이기", increase: "늘리기" },
  en: { decrease: "Decrease", increase: "Increase" },
};

export interface NumberFieldProps extends Omit<
  BaseNumberField.Root.Props,
  "className" | "children" | "ref"
> {
  // Its name where no `FieldLabel` gives one.
  readonly label?: string;
  readonly size?: FieldSize;
  readonly leading?: ReactNode;
  // Written behind the number: 分, 円, %, or a small field for the unit.
  readonly unit?: ReactNode;
  readonly steppers?: boolean;
  readonly placeholder?: string;
  readonly decreaseLabel?: string;
  readonly increaseLabel?: string;
  // The number itself; `className` and the rest go to the frame.
  readonly ref?: Ref<HTMLInputElement>;
  readonly className?: string;
}

export function NumberField({
  label,
  size = "regular",
  leading,
  unit,
  steppers = true,
  placeholder,
  decreaseLabel,
  increaseLabel,
  ref,
  className,
  ...rest
}: NumberFieldProps) {
  const text = useUiText(texts, {
    decrease: decreaseLabel,
    increase: increaseLabel,
  });
  return (
    <BaseNumberField.Root
      className={classes("ui-number-field", className)}
      {...rest}
    >
      <BaseNumberField.Group
        render={
          <FieldBox
            size={size}
            leading={leading}
            trailing={
              unit === undefined && !steppers ? undefined : (
                <>
                  {unit !== undefined && (
                    <span className="ui-number-field__unit">{unit}</span>
                  )}
                  {steppers && (
                    <span className="ui-number-field__steps">
                      <BaseNumberField.Decrement
                        className={`ui-number-field__step ui-field-box__plate ui-hover-fade ${pressClass}`}
                        aria-label={text.decrease}
                      >
                        <Icon icon={Minus} size={fieldIconSize[size]} />
                      </BaseNumberField.Decrement>
                      <BaseNumberField.Increment
                        className={`ui-number-field__step ui-field-box__plate ui-hover-fade ${pressClass}`}
                        aria-label={text.increase}
                      >
                        <Icon icon={Plus} size={fieldIconSize[size]} />
                      </BaseNumberField.Increment>
                    </span>
                  )}
                </>
              )
            }
          />
        }
      >
        <BaseNumberField.Input
          ref={ref}
          aria-label={label}
          placeholder={placeholder}
          className="ui-field-box__control ui-tabular"
        />
      </BaseNumberField.Group>
    </BaseNumberField.Root>
  );
}
