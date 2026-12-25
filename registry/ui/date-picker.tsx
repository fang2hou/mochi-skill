"use client";

import { Calendar as CalendarGlyph } from "lucide-react";
import { type ComponentProps, useRef, useState } from "react";
import { Calendar } from "./calendar";
import { parseIso, type Weekday } from "./calendar-days";
import { Icon } from "./icon";
import { classes } from "./part";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import { formatDate } from "./time-format";
import { type UiLanguage, useUiLanguage, useUiText } from "./ui-text";
import "./date-picker.css";

const calendarName: Readonly<Record<UiLanguage, (label: string) => string>> = {
  ja: (label) => `${label}のカレンダー`,
  zh: (label) => `${label}日历`,
  ko: (label) => `${label} 달력`,
  en: (label) => `${label} calendar`,
};

export interface DatePickerProps extends Omit<
  ComponentProps<"button">,
  "children" | "onChange" | "value"
> {
  readonly label: string;
  // Dates are written "2026-12-07"; an empty string is no date.
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly min?: string;
  readonly max?: string;
  readonly clearable?: boolean;
  readonly weekStart?: Weekday;
  readonly placeholder?: string;
}

export function DatePicker({
  label,
  value,
  onChange,
  min,
  max,
  clearable,
  weekStart,
  placeholder,
  className,
  ...rest
}: DatePickerProps) {
  const language = useUiLanguage();
  const text = useUiText(
    {
      ja: { placeholder: "日付を選択" },
      zh: { placeholder: "选择日期" },
      ko: { placeholder: "날짜 선택" },
      en: { placeholder: "Select a date" },
    },
    { placeholder },
  );
  const [open, setOpen] = useState(false);
  const day = useRef<HTMLButtonElement>(null);
  const selected = parseIso(value);
  const shown =
    selected === undefined
      ? text.placeholder
      : formatDate(
          new Date(selected.year, selected.month, selected.day).getTime(),
          language,
          { year: true },
        );

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        aria-label={`${label} ${shown}`}
        {...rest}
        className={classes("ui-date-trigger", "ui-hover-fade", className)}
      >
        <span
          className="ui-date-trigger__value ui-tabular"
          data-placeholder={selected === undefined || undefined}
        >
          {shown}
        </span>
        <Icon icon={CalendarGlyph} />
      </PopoverTrigger>
      <PopoverContent
        align="start"
        initialFocus={day}
        aria-label={calendarName[language](label)}
      >
        <Calendar
          value={value}
          onChange={(next) => {
            onChange(next);
            setOpen(false);
          }}
          min={min}
          max={max}
          clearable={clearable}
          weekStart={weekStart}
          dayRef={day}
        />
      </PopoverContent>
    </Popover>
  );
}
