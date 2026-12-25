import type { UiLanguage } from "./ui-text";

export interface Month {
  readonly year: number;
  readonly month: number;
}

export interface Day extends Month {
  readonly day: number;
}

export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6;

const isoPattern = /^(\d{4})-(\d{2})-(\d{2})$/;

const weekStarts: Readonly<Record<UiLanguage, Weekday>> = {
  ja: 0,
  zh: 1,
  ko: 0,
  en: 0,
};

// The days a printed calendar of the language sets in red.
const redWeekdays: Readonly<Record<UiLanguage, readonly number[]>> = {
  ja: [0],
  zh: [0, 6],
  ko: [0],
  en: [],
};

export function weekStartOf(language: UiLanguage): Weekday {
  return weekStarts[language];
}

export function isRedWeekday(weekday: number, language: UiLanguage): boolean {
  return redWeekdays[language].includes(weekday);
}

export function isoDate(year: number, month: number, day: number): string {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

export function isoOf({ year, month, day }: Day): string {
  return isoDate(year, month, day);
}

export function parseIso(value: string): Day | undefined {
  const match = isoPattern.exec(value);
  if (match === null) return undefined;
  return {
    year: Number(match[1]),
    month: Number(match[2]) - 1,
    day: Number(match[3]),
  };
}

export function dayOf(date: Date): Day {
  return {
    year: date.getFullYear(),
    month: date.getMonth(),
    day: date.getDate(),
  };
}

export function today(): Day {
  return dayOf(new Date());
}

export function shiftMonth({ year, month }: Month, delta: number): Month {
  const shifted = new Date(year, month + delta, 1);
  return { year: shifted.getFullYear(), month: shifted.getMonth() };
}

export function daysIn({ year, month }: Month): number {
  return new Date(year, month + 1, 0).getDate();
}

export function sameMonth(a: Month, b: Month): boolean {
  return a.year === b.year && a.month === b.month;
}

export function monthsBetween(from: Month, to: Month): number {
  return (to.year - from.year) * 12 + to.month - from.month;
}

export function blanksBefore(shown: Month, weekStart: Weekday): number {
  return (new Date(shown.year, shown.month, 1).getDay() - weekStart + 7) % 7;
}

function plusDays({ year, month, day }: Day, delta: number): Day {
  return dayOf(new Date(year, month, day + delta));
}

function plusMonths(from: Day, delta: number): Day {
  const month = shiftMonth(from, delta);
  return { ...month, day: Math.min(from.day, daysIn(month)) };
}

export function movedDay(
  key: string,
  from: Day,
  weekStart: Weekday,
): Day | undefined {
  const inWeek =
    (new Date(from.year, from.month, from.day).getDay() - weekStart + 7) % 7;
  switch (key) {
    case "ArrowLeft":
      return plusDays(from, -1);
    case "ArrowRight":
      return plusDays(from, 1);
    case "ArrowUp":
      return plusDays(from, -7);
    case "ArrowDown":
      return plusDays(from, 7);
    case "Home":
      return plusDays(from, -inWeek);
    case "End":
      return plusDays(from, 6 - inWeek);
    case "PageUp":
      return plusMonths(from, -1);
    case "PageDown":
      return plusMonths(from, 1);
    default:
      return undefined;
  }
}
