"use client";

import { Calendar as CalendarGlyph } from "lucide-react";
import { type ComponentProps, useRef, useState } from "react";
import { Calendar } from "./calendar";
import { parseIso, type Weekday } from "./calendar-days";
import { Icon } from "./icon";
import { type ByLanguage, textIn } from "./locale";
import { classes } from "./part";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import { formatDate } from "./time-format";
import { useUiLocale, useUiText } from "./ui-text";
import "./date-picker.css";

const calendarName: ByLanguage<(label: string) => string> = {
  ja: (label) => `${label}のカレンダー`,
  zh: (label) => `${label}日历`,
  "zh-Hant": (label) => `${label}日曆`,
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
  // For a part in another language than the page; without it the language of the page holds.
  readonly locale?: string;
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
  locale: givenLocale,
  placeholder,
  className,
  ...rest
}: DatePickerProps) {
  const locale = useUiLocale(givenLocale);
  const text = useUiText(
    {
      ja: { placeholder: "日付を選択" },
      zh: { placeholder: "选择日期" },
      "zh-Hant": { placeholder: "選擇日期" },
      ko: { placeholder: "날짜 선택" },
      en: { placeholder: "Select a date" },
    },
    { placeholder },
    locale,
  );
  const [open, setOpen] = useState(false);
  const [direction, setDirection] = useState<string>();
  const day = useRef<HTMLButtonElement>(null);
  const selected = parseIso(value);
  const shown =
    selected === undefined
      ? text.placeholder
      : formatDate(
          new Date(selected.year, selected.month, selected.day).getTime(),
          locale,
          { year: true },
        );

  return (
    <Popover
      open={open}
      onOpenChange={(next, { trigger }) => {
        setOpen(next);
        // The popup is drawn elsewhere on the page and would lose the direction around the field.
        if (next && trigger !== undefined)
          setDirection(getComputedStyle(trigger).direction);
      }}
    >
      <PopoverTrigger
        lang={givenLocale}
        aria-label={`${label} ${shown}`}
        {...rest}
        className={classes(
          "ui-date-trigger",
          "ui-lined ui-hover-fade ui-touch",
          className,
        )}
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
        dir={direction}
        aria-label={textIn(calendarName, locale)(label)}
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
          locale={givenLocale}
          dayRef={day}
        />
      </PopoverContent>
    </Popover>
  );
}
