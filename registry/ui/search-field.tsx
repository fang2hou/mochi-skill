"use client";

import { Search, X } from "lucide-react";
import { useRef, useState } from "react";
import { type FieldSize, fieldIconSize } from "./field-box";
import { Icon, type IconSize } from "./icon";
import { Input, type InputProps } from "./input";
import { isComposing } from "./is-composing";
import { classes } from "./part";
import { pressClass } from "./press";
import { useUiText } from "./ui-text";
import "./search-field.css";

const texts = {
  ja: { label: "検索", clear: "検索語を消去" },
  zh: { label: "搜索", clear: "清除搜索词" },
  "zh-Hant": { label: "搜尋", clear: "清除搜尋字詞" },
  ko: { label: "검색", clear: "검색어 지우기" },
  en: { label: "Search", clear: "Clear search" },
};

const glassSize: Record<FieldSize, IconSize> = {
  large: 20,
  regular: 16,
  small: 16,
  compact: 14,
};

export interface SearchFieldProps extends Omit<
  InputProps,
  | "type"
  | "leading"
  | "trailing"
  | "value"
  | "defaultValue"
  | "onValueChange"
  | "ref"
> {
  readonly label?: string;
  readonly clearLabel?: string;
  readonly value?: string;
  readonly defaultValue?: string;
  readonly onValueChange?: (value: string) => void;
}

// Escape empties it first and is left to the dialog or page around it only when there is nothing to empty.
export function SearchField({
  label,
  clearLabel,
  placeholder,
  value,
  defaultValue = "",
  onValueChange,
  onKeyDown,
  size = "large",
  className,
  ...rest
}: SearchFieldProps) {
  const text = useUiText(texts, { label, clear: clearLabel });
  const field = useRef<HTMLInputElement>(null);
  const [own, setOwn] = useState(defaultValue);
  const current = value ?? own;
  const change = (next: string) => {
    setOwn(next);
    onValueChange?.(next);
  };
  const clear = () => {
    change("");
    field.current?.focus();
  };
  return (
    <Input
      ref={field}
      type="search"
      role="searchbox"
      size={size}
      className={classes("ui-search-field", className)}
      aria-label={text.label}
      placeholder={placeholder ?? text.label}
      value={current}
      onValueChange={change}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (event.key !== "Escape" || event.defaultPrevented) return;
        if (isComposing(event) || current === "") return;
        event.preventDefault();
        event.stopPropagation();
        change("");
      }}
      leading={<Icon icon={Search} size={glassSize[size]} />}
      trailing={
        <button
          type="button"
          className={`ui-search-field__clear ui-field-box__plate ui-hover-fade ${pressClass}`}
          aria-label={text.clear}
          tabIndex={-1}
          data-shown={current === "" ? undefined : ""}
          onClick={clear}
        >
          <Icon icon={X} size={fieldIconSize[size]} />
        </button>
      }
      {...rest}
    />
  );
}
