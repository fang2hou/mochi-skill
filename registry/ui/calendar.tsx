"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  type ComponentProps,
  type KeyboardEvent,
  type Ref,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { Button, IconButton } from "./button";
import {
  blanksBefore,
  type Day,
  daysIn,
  isoOf,
  isRedWeekday,
  type Month,
  monthsBetween,
  movedDay,
  parseIso,
  sameMonth,
  shiftMonth,
  today,
  type Weekday,
  weekStartOf,
} from "./calendar-days";
import { Icon } from "./icon";
import { classes } from "./part";
import { pressClass } from "./press";
import {
  formatDate,
  formatDigits,
  formatMonth,
  weekdayName,
} from "./time-format";
import { useUiLocale, useUiText } from "./ui-text";
import "./calendar.css";

export interface CalendarProps extends Omit<
  ComponentProps<"div">,
  "children" | "defaultValue" | "onChange"
> {
  // Dates are written "2026-12-07"; an empty string is no date.
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly min?: string;
  readonly max?: string;
  readonly clearable?: boolean;
  readonly weekStart?: Weekday;
  // For a part in another language than the page; without it the language of the page holds.
  readonly locale?: string;
  // The one day the Tab key reaches, for whoever opens the calendar and moves the focus into it.
  readonly dayRef?: Ref<HTMLButtonElement>;
  readonly previousLabel?: string;
  readonly nextLabel?: string;
  readonly todayLabel?: string;
  readonly clearLabel?: string;
}

interface Shown {
  readonly month: Month;
  readonly direction: "none" | "back" | "forward";
}

export function Calendar({
  value,
  onChange,
  min,
  max,
  clearable = true,
  weekStart: givenWeekStart,
  locale: givenLocale,
  dayRef,
  previousLabel,
  nextLabel,
  todayLabel,
  clearLabel,
  className,
  ...rest
}: CalendarProps) {
  const locale = useUiLocale(givenLocale);
  const text = useUiText(
    {
      ja: {
        previous: "前の月",
        next: "次の月",
        today: "今日",
        clear: "クリア",
      },
      zh: { previous: "上个月", next: "下个月", today: "今天", clear: "清除" },
      "zh-Hant": {
        previous: "上個月",
        next: "下個月",
        today: "今天",
        clear: "清除",
      },
      ko: {
        previous: "이전 달",
        next: "다음 달",
        today: "오늘",
        clear: "지우기",
      },
      en: {
        previous: "Previous month",
        next: "Next month",
        today: "Today",
        clear: "Clear",
      },
    },
    {
      previous: previousLabel,
      next: nextLabel,
      today: todayLabel,
      clear: clearLabel,
    },
    locale,
  );
  const weekStart = givenWeekStart ?? weekStartOf(locale);
  const selected = parseIso(value);
  const now = today();

  const [shown, setShown] = useState<Shown>(() => ({
    month: selected ?? within(now, min, max),
    direction: "none",
  }));
  const [active, setActive] = useState<Day>();
  const [received, setReceived] = useState(value);
  const days = useRef<HTMLDivElement>(null);
  const takesFocus = useRef(false);

  const show = (month: Month) => {
    const distance = monthsBetween(shown.month, month);
    if (distance === 0) return;
    setShown({ month, direction: distance < 0 ? "back" : "forward" });
  };

  if (value !== received) {
    setReceived(value);
    if (selected !== undefined) show(selected);
  }

  const { month } = shown;
  const inMonth = (day: Day | undefined) =>
    day !== undefined && sameMonth(day, month) ? day.day : undefined;
  const allowed = (iso: string) =>
    (min === undefined || iso >= min) && (max === undefined || iso <= max);
  const firstAllowed = within({ ...month, day: 1 }, min, max);
  const focusDay =
    inMonth(active) ??
    inMonth(selected) ??
    (allowed(isoOf(now)) ? inMonth(now) : undefined) ??
    inMonth(firstAllowed) ??
    1;

  // A day in another month exists only once that month is drawn.
  useLayoutEffect(() => {
    if (!takesFocus.current) return;
    takesFocus.current = false;
    days.current
      ?.querySelector<HTMLElement>(`[data-day="${active?.day}"]`)
      ?.focus();
  }, [active]);

  const moveFocus = (event: KeyboardEvent<HTMLDivElement>) => {
    const moved = movedDay(
      event.key,
      { ...month, day: focusDay },
      weekStart,
      getComputedStyle(event.currentTarget).direction === "rtl",
    );
    if (moved === undefined) return;
    event.preventDefault();
    takesFocus.current = true;
    const next = within(moved, min, max);
    setActive(next);
    show(next);
  };

  const pick = (day: Day) => {
    const iso = isoOf(day);
    if (!allowed(iso)) return;
    show(day);
    onChange(iso);
  };

  const beforeMonth = isoOf({ ...month, day: 1 });
  const afterMonth = isoOf({ ...month, day: daysIn(month) });

  return (
    <div
      lang={givenLocale}
      {...rest}
      className={classes("ui-calendar ui-chrome", className)}
    >
      <div className="ui-calendar__head">
        <IconButton
          label={text.previous}
          size="compact"
          tone="plain"
          disabled={min !== undefined && beforeMonth <= min}
          onClick={() => show(shiftMonth(month, -1))}
        >
          <Icon icon={ChevronLeft} />
        </IconButton>
        <strong className="ui-calendar__title ui-tabular" aria-live="polite">
          {formatMonth(month.year, month.month, locale)}
        </strong>
        <IconButton
          label={text.next}
          size="compact"
          tone="plain"
          tooltipAlign="end"
          disabled={max !== undefined && afterMonth >= max}
          onClick={() => show(shiftMonth(month, 1))}
        >
          <Icon icon={ChevronRight} />
        </IconButton>
      </div>
      <div className="ui-calendar__weekdays" aria-hidden>
        {Array.from({ length: 7 }, (_, index) => {
          const weekday = (weekStart + index) % 7;
          return (
            <span
              key={weekday}
              className="ui-calendar__weekday"
              data-red={isRedWeekday(weekday, locale) || undefined}
            >
              {weekdayName(weekday, locale)}
            </span>
          );
        })}
      </div>
      <div
        key={`${month.year}-${month.month}`}
        ref={days}
        className="ui-calendar__days"
        data-direction={shown.direction}
        onKeyDown={moveFocus}
      >
        {Array.from({ length: blanksBefore(month, weekStart) }, (_, index) => (
          <span key={`blank-${index}`} aria-hidden />
        ))}
        {Array.from({ length: daysIn(month) }, (_, index) => {
          const day: Day = { ...month, day: index + 1 };
          const iso = isoOf(day);
          const date = new Date(day.year, day.month, day.day);
          return (
            <button
              key={day.day}
              ref={day.day === focusDay ? dayRef : undefined}
              type="button"
              className={`ui-calendar__day ui-hover-fade ui-tabular ${pressClass}`}
              aria-label={formatDate(date.getTime(), locale, {
                year: true,
                month: "long",
                weekday: true,
              })}
              aria-pressed={iso === value}
              aria-current={iso === isoOf(now) ? "date" : undefined}
              disabled={!allowed(iso)}
              tabIndex={day.day === focusDay ? 0 : -1}
              data-day={day.day}
              data-red={isRedWeekday(date.getDay(), locale) || undefined}
              onClick={() => pick(day)}
              onFocus={() => setActive(day)}
            >
              {formatDigits(day.day, locale)}
            </button>
          );
        })}
      </div>
      <div className="ui-calendar__foot">
        <Button
          tone="plain"
          size="compact"
          disabled={!allowed(isoOf(now))}
          onClick={() => pick(now)}
        >
          {text.today}
        </Button>
        {clearable && (
          <Button tone="plain" size="compact" onClick={() => onChange("")}>
            {text.clear}
          </Button>
        )}
      </div>
    </div>
  );
}

function within(day: Day, min?: string, max?: string): Day {
  const iso = isoOf(day);
  if (min !== undefined && iso < min) return parseIso(min) ?? day;
  if (max !== undefined && iso > max) return parseIso(max) ?? day;
  return day;
}
