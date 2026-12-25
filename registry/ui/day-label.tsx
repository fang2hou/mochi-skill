import type { ComponentProps } from "react";
import { dayOf, isoOf } from "./calendar-days";
import { classes } from "./part";
import { formatDate, weekdayLetters, weekdayName } from "./time-format";
import { useUiLocale } from "./ui-text";
import "./day-label.css";

export interface DayLabelProps extends Omit<
  ComponentProps<"time">,
  "children" | "dateTime"
> {
  readonly at: number;
  readonly size?: "regular" | "small";
  readonly year?: boolean;
  // For a part in another language than the page; without it the language of the page holds.
  readonly locale?: string;
}

export function DayLabel({
  at,
  size = "regular",
  year = false,
  locale: givenLocale,
  className,
  ...rest
}: DayLabelProps) {
  const locale = useUiLocale(givenLocale);
  const date = new Date(at);
  return (
    <time
      lang={givenLocale}
      {...rest}
      dateTime={isoOf(dayOf(date))}
      className={classes("ui-day-label", `ui-day-label--${size}`, className)}
    >
      <span className="ui-day-label__date ui-tabular">
        {formatDate(at, locale, { year })}
      </span>
      <WeekdayBadge weekday={date.getDay()} size={size} locale={givenLocale} />
    </time>
  );
}

export interface WeekdayBadgeProps extends Omit<
  ComponentProps<"span">,
  "children"
> {
  // 0 is Sunday, as in `Date.getDay()`.
  readonly weekday: number;
  readonly size?: "regular" | "small";
  // For a part in another language than the page; without it the language of the page holds.
  readonly locale?: string;
}

export function WeekdayBadge({
  weekday,
  size = "regular",
  locale: givenLocale,
  className,
  ...rest
}: WeekdayBadgeProps) {
  const locale = useUiLocale(givenLocale);
  return (
    <span
      lang={givenLocale}
      {...rest}
      className={classes(
        "ui-weekday-badge",
        `ui-weekday-badge--${size}`,
        className,
      )}
      data-letters={weekdayLetters(locale)}
    >
      {weekdayName(weekday, locale)}
    </span>
  );
}
