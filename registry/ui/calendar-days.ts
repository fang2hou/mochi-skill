import { hasOwnWords, languageOf, localeOf } from "./locale";

export interface Month {
  readonly year: number;
  readonly month: number;
}

export interface Day extends Month {
  readonly day: number;
}

export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6;

const isoPattern = /^(\d{4})-(\d{2})-(\d{2})$/;

interface WeekInfo {
  // 1 is Monday and 7 is Sunday, as `Intl` counts them.
  readonly firstDay: number;
  readonly weekend: readonly number[];
}

interface LocaleWithWeek extends Pick<Intl.Locale, "maximize"> {
  readonly getWeekInfo?: () => WeekInfo;
  readonly weekInfo?: WeekInfo;
}

const sundayStarts =
  "AG AS BD BR BS BT BW BZ CA CO DM DO ET GT GU HK HN ID IL IN IS JM JP KE KH KR LA MH MM MO MT MX MZ NI NP PA PE PH PK PR PT PY SA SG SV TH TT TW UM US VE VI WS YE ZA ZW";
const saturdayStarts = "AF BH DJ DZ EG IQ IR JO KW LY OM QA SD SY";
const fridayWeekends = "BH DZ EG IL IQ JO KW LY OM QA SA SD SY YE";

const lists = (regions: string, region: string) =>
  regions.split(" ").includes(region);

function firstDayIn(region: string): number {
  if (region === "MV") return 5;
  if (lists(saturdayStarts, region)) return 6;
  return lists(sundayStarts, region) ? 7 : 1;
}

function weekendIn(region: string): readonly number[] {
  if (region === "AF") return [4, 5];
  if (region === "IR") return [5];
  if (region === "IN" || region === "UG") return [7];
  return lists(fridayWeekends, region) ? [5, 6] : [6, 7];
}

const weeks = new Map<string, WeekInfo>();

// The weeks of the CLDR data, for a browser whose `Intl` does not tell them.
export function weekOfRegion(region: string): WeekInfo {
  return { firstDay: firstDayIn(region), weekend: weekendIn(region) };
}

function weekOf(tag: string): WeekInfo {
  const known = weeks.get(tag);
  if (known !== undefined) return known;
  const locale: LocaleWithWeek = new Intl.Locale(localeOf(tag));
  const region = locale.maximize().region ?? "";
  // Browsers disagree on mainland China; its printed calendars start on Monday.
  const week =
    (region === "CN"
      ? undefined
      : (locale.getWeekInfo?.() ?? locale.weekInfo)) ?? weekOfRegion(region);
  weeks.set(tag, week);
  return week;
}

export function weekStartOf(locale: string): Weekday {
  return (weekOf(locale).firstDay % 7) as Weekday;
}

// The days a printed calendar of the locale sets in red: the days off, but Sunday alone in
// Japanese and Korean and none in English.
export function isRedWeekday(weekday: number, locale: string): boolean {
  const language = languageOf(locale);
  if (language === "ja" || language === "ko") return weekday === 0;
  if (language === "en" && hasOwnWords(locale)) return false;
  return weekOf(locale).weekend.includes(weekday === 0 ? 7 : weekday);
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
  rightToLeft = false,
): Day | undefined {
  const inWeek =
    (new Date(from.year, from.month, from.day).getDay() - weekStart + 7) % 7;
  switch (key) {
    case "ArrowLeft":
      return plusDays(from, rightToLeft ? 1 : -1);
    case "ArrowRight":
      return plusDays(from, rightToLeft ? -1 : 1);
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
