import type { ComponentProps, MouseEvent, ReactNode } from "react";
import type { IconSize } from "./icon";
import { classes } from "./part";
import "./field-box.css";

export type FieldSize = "large" | "regular" | "small" | "compact";

export interface FieldBoxProps extends ComponentProps<"span"> {
  readonly size?: FieldSize;
  // An icon, or text such as a currency sign.
  readonly leading?: ReactNode;
  // A unit, a count or an icon button; buttons take their size from the field.
  readonly trailing?: ReactNode;
}

// The icon of a button in the field, in proportion to its plate.
export const fieldIconSize: Record<FieldSize, IconSize> = {
  large: 16,
  regular: 16,
  small: 14,
  compact: 12,
};

const fieldBoxClass = (size: FieldSize, className?: string) =>
  classes(
    "ui-field-box ui-lined ui-holder",
    `ui-field-box--${size}`,
    className,
  );

export const fieldTriggerClass = (size: FieldSize, className?: string) =>
  fieldBoxClass(size, classes("ui-field-trigger ui-touch", className));

const interactive = "button, a, input, textarea, select, [tabindex]";

// The frame of everything that takes text. A press on any part of it that does nothing else puts the caret in the field.
export function FieldBox({
  size = "regular",
  leading,
  trailing,
  className,
  children,
  onMouseDown,
  ...rest
}: FieldBoxProps) {
  const focusField = (event: MouseEvent<HTMLSpanElement>) => {
    onMouseDown?.(event);
    if (
      event.defaultPrevented ||
      !(event.target instanceof Element) ||
      event.target.closest(interactive) !== null
    )
      return;
    const field = event.currentTarget.querySelector<HTMLElement>(
      "input:not([type='hidden'], [aria-hidden='true']), textarea",
    );
    if (field === null) return;
    event.preventDefault();
    field.focus();
  };
  return (
    <span
      className={fieldBoxClass(size, className)}
      onMouseDown={focusField}
      {...rest}
    >
      {leading !== undefined && (
        <span className="ui-field-box__side ui-chrome">{leading}</span>
      )}
      {children}
      {trailing !== undefined && (
        <span className="ui-field-box__side ui-field-box__side--end ui-chrome">
          {trailing}
        </span>
      )}
    </span>
  );
}
