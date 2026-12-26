"use client";

import { type CSSProperties, useRef } from "react";
import type { LucideIcon } from "lucide-react";
import { Badge } from "./badge";
import type { FieldSize } from "./field-box";
import type {
  OptionAlign,
  OptionColumnsProps,
  OptionSide,
} from "./option-list";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./select";

export interface SelectMenuOption<Value extends string> {
  readonly value: Value;
  readonly label: string;
  readonly icon?: LucideIcon;
  readonly tag?: string;
  readonly description?: string;
  readonly disabled?: boolean;
  // One figure for each of `columns`.
  readonly cells?: readonly string[];
}

export interface SelectMenuProps<Value extends string> {
  readonly label: string;
  readonly value: Value | undefined;
  readonly options: readonly SelectMenuOption<Value>[];
  // Also told when the option already chosen is chosen again.
  readonly onValueChange: (value: Value) => void;
  readonly placeholder?: string;
  // With these the menu is a table: what the figures are per, then the name of each figure.
  readonly columns?: OptionColumnsProps;
  readonly size?: FieldSize;
  readonly side?: OptionSide;
  readonly align?: OptionAlign;
  readonly sideOffset?: number;
  readonly disabled?: boolean;
  readonly className?: string;
  readonly style?: CSSProperties;
  readonly menuClassName?: string;
}

// A select from a list of data, for the usual case. `Select` and its parts are for everything else.
export function SelectMenu<Value extends string>({
  label,
  value,
  options,
  onValueChange,
  placeholder,
  columns,
  size,
  side,
  align,
  sideOffset,
  disabled = false,
  className,
  style,
  menuClassName,
}: SelectMenuProps<Value>) {
  const reported = useRef(false);
  const current = options.find((option) => option.value === value);
  return (
    <Select<Value>
      value={current?.value ?? null}
      disabled={disabled}
      onValueChange={(next) => {
        if (next === null) return;
        reported.current = true;
        onValueChange(next);
      }}
      onOpenChange={(open, { reason }) => {
        if (
          !open &&
          reason === "item-press" &&
          !reported.current &&
          current !== undefined
        )
          onValueChange(current.value);
        reported.current = false;
      }}
    >
      <SelectTrigger
        aria-label={label}
        size={size}
        className={className}
        style={style}
        disabled={disabled || options.length === 0}
      >
        <SelectValue>{current?.label ?? placeholder}</SelectValue>
      </SelectTrigger>
      <SelectContent
        aria-label={label}
        columns={columns}
        side={side}
        align={align}
        sideOffset={sideOffset}
        className={menuClassName}
      >
        {options.map((option) => (
          <SelectItem
            key={option.value}
            value={option.value}
            disabled={option.disabled}
            icon={option.icon}
            description={option.description}
            cells={option.cells}
            tag={
              option.tag === undefined ? undefined : (
                <Badge tone="neutral">{option.tag}</Badge>
              )
            }
          >
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
