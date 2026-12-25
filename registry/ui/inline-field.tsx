"use client";

import {
  type KeyboardEvent,
  type Ref,
  useEffect,
  useRef,
  useState,
} from "react";
import { isComposing } from "./is-composing";
import { classes } from "./part";
import "./inline-field.css";

export interface InlineFieldProps {
  readonly id?: string;
  readonly label?: string;
  readonly initial: string;
  readonly placeholder?: string;
  readonly maxLength?: number;
  readonly focusOnMount?: boolean;
  readonly selectAll?: boolean;
  readonly singleLine?: boolean;
  readonly saveOnBlur?: boolean;
  readonly className?: string;
  readonly ref?: Ref<HTMLTextAreaElement>;
  readonly onValueChange?: (value: string) => void;
  readonly onSave?: (value: string) => void;
  readonly onCancel?: () => void;
}

interface Selected {
  readonly start: number;
  readonly end: number;
}

// The field paints its own selection behind the text, because a native selection cannot have rounded corners.
// The mirror holds the same text with the same wrapping, so it also sets the field's height.
export function InlineField({
  id,
  label,
  initial,
  placeholder,
  maxLength,
  focusOnMount = true,
  selectAll = false,
  singleLine = false,
  saveOnBlur = true,
  className,
  ref,
  onValueChange,
  onSave,
  onCancel,
}: InlineFieldProps) {
  const field = useRef<HTMLTextAreaElement>(null);
  const mirror = useRef<HTMLSpanElement>(null);
  const settled = useRef(false);
  const [value, setValue] = useState(initial);
  const [selected, setSelected] = useState<Selected>();

  useEffect(() => {
    const element = field.current;
    if (element === null || !focusOnMount) return;
    element.focus();
    if (selectAll) element.select();
    else element.setSelectionRange(element.value.length, element.value.length);
    if (element.selectionStart !== element.selectionEnd)
      setSelected({ start: element.selectionStart, end: element.selectionEnd });
  }, [focusOnMount, selectAll]);

  const trackSelection = () => {
    const element = field.current;
    if (
      element === null ||
      document.activeElement !== element ||
      element.selectionStart === element.selectionEnd
    )
      setSelected(undefined);
    else
      setSelected({ start: element.selectionStart, end: element.selectionEnd });
    followScroll();
  };

  const followScroll = () => {
    if (mirror.current !== null && field.current !== null)
      mirror.current.scrollLeft = field.current.scrollLeft;
  };

  const settle = (save: boolean) => {
    if (settled.current) return;
    settled.current = true;
    if (save) onSave?.(field.current?.value ?? value);
    else onCancel?.();
  };

  const handleKey = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (isComposing(event)) return;
    if (event.key === "Enter") {
      event.preventDefault();
      if (saveOnBlur) settle(true);
      else onSave?.(event.currentTarget.value);
    } else if (event.key === "Escape" && onCancel !== undefined) {
      event.preventDefault();
      settle(false);
    }
  };

  return (
    <span
      className={classes(
        "ui-inline-field",
        singleLine && "ui-inline-field--single",
        className,
      )}
    >
      <span ref={mirror} className="ui-inline-field__mirror" aria-hidden>
        {selected === undefined ? (
          value || placeholder
        ) : (
          <>
            {value.slice(0, selected.start)}
            <span className="ui-inline-field__selection">
              {value.slice(selected.start, selected.end)}
            </span>
            {value.slice(selected.end)}
          </>
        )}
        {"\u200b"}
      </span>
      <textarea
        ref={(element) => {
          field.current = element;
          if (typeof ref === "function") ref(element);
          else if (ref) ref.current = element;
        }}
        id={id}
        rows={1}
        autoComplete="off"
        className="ui-inline-field__input"
        aria-label={label}
        value={value}
        placeholder={placeholder}
        maxLength={maxLength}
        onChange={(event) => {
          const next = event.target.value.replace(/\r?\n/g, " ");
          setValue(next);
          onValueChange?.(next);
          trackSelection();
        }}
        onSelect={trackSelection}
        onScroll={followScroll}
        onKeyDown={handleKey}
        onBlur={() => {
          setSelected(undefined);
          if (saveOnBlur) settle(true);
        }}
      />
    </span>
  );
}
