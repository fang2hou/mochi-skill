"use client";

import { Field as BaseField } from "@base-ui/react/field";
import {
  type ComponentProps,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
  useState,
} from "react";
import { FieldBox } from "./field-box";
import { isComposing } from "./is-composing";
import { classes } from "./part";
import { ScrollArea } from "./scroll-area";
import "./textarea.css";

export interface TextareaProps extends Omit<
  ComponentProps<"textarea">,
  "rows" | "className" | "style" | "defaultValue" | "value" | "onSubmit"
> {
  readonly value?: string;
  readonly defaultValue?: string;
  readonly onValueChange?: (value: string) => void;
  // Grows with its text from `minRows` to `maxRows`, then scrolls.
  readonly minRows?: number;
  readonly maxRows?: number;
  // Over the text, such as the files that go with it.
  readonly head?: ReactNode;
  // Shown in the place of the text, line for line, while the field itself is `inert`.
  readonly cover?: ReactNode;
  // A row under the text for a count, a hint or buttons.
  readonly foot?: ReactNode;
  // Ctrl+Enter or ⌘+Enter, never while an input method is converting.
  readonly onSubmit?: (value: string) => void;
  readonly className?: string;
  readonly style?: CSSProperties;
  readonly inputClassName?: string;
}

export function Textarea({
  minRows = 3,
  maxRows = 10,
  head,
  cover,
  foot,
  onSubmit,
  className,
  style,
  inputClassName,
  onKeyDown,
  onValueChange,
  value,
  defaultValue,
  placeholder,
  ...rest
}: TextareaProps) {
  const [written, setWritten] = useState(defaultValue ?? "");
  const submitOnEnter = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    onKeyDown?.(event);
    if (
      onSubmit === undefined ||
      event.key !== "Enter" ||
      !(event.metaKey || event.ctrlKey) ||
      event.defaultPrevented ||
      isComposing(event)
    )
      return;
    event.preventDefault();
    onSubmit(event.currentTarget.value);
  };
  return (
    <FieldBox
      className={classes("ui-textarea", className)}
      style={
        {
          "--textarea-min-rows": minRows,
          "--textarea-max-rows": maxRows,
          ...style,
        } as CSSProperties
      }
    >
      {head}
      <ScrollArea className="ui-textarea__scroll">
        <BaseField.Control
          value={value}
          defaultValue={defaultValue}
          onValueChange={(next) => {
            setWritten(next);
            onValueChange?.(next);
          }}
          render={
            <textarea
              rows={minRows}
              placeholder={placeholder}
              className={classes("ui-textarea__input", inputClassName)}
              onKeyDown={submitOnEnter}
              {...rest}
            />
          }
        />
        <div
          aria-hidden
          className="ui-textarea__measure ui-typed"
          data-of="placeholder"
        >
          {placeholder}
        </div>
        <div
          aria-hidden
          className="ui-textarea__measure ui-typed"
          data-of="text"
        >
          {/* A last line without a letter counts too. */}
          {`${value ?? written}\u200b`}
        </div>
        {cover !== undefined && cover !== false && (
          <div className="ui-textarea__cover ui-typed">{cover}</div>
        )}
      </ScrollArea>
      {foot !== undefined && <span className="ui-textarea__foot">{foot}</span>}
    </FieldBox>
  );
}
