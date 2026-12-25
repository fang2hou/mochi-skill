import type { ComponentProps } from "react";
import { dayOf, isoOf } from "./calendar-days";
import { classes } from "./part";
import { formatDate, weekdayName } from "./time-format";
import { useUiLanguage } from "./ui-text";
import "./day-label.css";

export interface DayLabelProps extends Omit<
  ComponentProps<"time">,
  "children" | "dateTime"
> {
  readonly at: number;
  readonly size?: "regular" | "small";
  readonly year?: boolean;
}

export function DayLabel({
  at,
  size = "regular",
  year = false,
  className,
  ...rest
}: DayLabelProps) {
  const language = useUiLanguage();
  const date = new Date(at);
  return (
    <time
      {...rest}
      dateTime={isoOf(dayOf(date))}
      className={classes("ui-day-label", `ui-day-label--${size}`, className)}
    >
      <span className="ui-tabular">{formatDate(at, language, { year })}</span>
      <WeekdayBadge weekday={date.getDay()} size={size} />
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
}

export function WeekdayBadge({
  weekday,
  size = "regular",
  className,
  ...rest
}: WeekdayBadgeProps) {
  const language = useUiLanguage();
  return (
    <span
      {...rest}
      className={classes(
        "ui-weekday-badge",
        `ui-weekday-badge--${size}`,
        className,
      )}
      data-language={language}
    >
      {weekdayName(weekday, language)}
    </span>
  );
}
