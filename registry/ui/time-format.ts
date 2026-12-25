import {
  type ByLanguage,
  hasOwnWords,
  languageOf,
  localeOf,
  textIn,
} from "./locale";

interface TimeUnits {
  readonly hourOfDay: string;
  readonly minuteOfHour: string;
  readonly hours: string;
  readonly minutes: string;
  readonly minutesAfterHours: string;
  readonly seconds: string;
  readonly gap: string;
}

const units: ByLanguage<TimeUnits> = {
  ja: {
    hourOfDay: "時",
    minuteOfHour: "分",
    hours: "時間",
    minutes: "分",
    minutesAfterHours: "分",
    seconds: "秒",
    gap: "",
  },
  zh: {
    hourOfDay: "点",
    minuteOfHour: "分",
    hours: "小时",
    minutes: "分钟",
    minutesAfterHours: "分",
    seconds: "秒",
    gap: "",
  },
  "zh-Hant": {
    hourOfDay: "點",
    minuteOfHour: "分",
    hours: "小時",
    minutes: "分鐘",
    minutesAfterHours: "分",
    seconds: "秒",
    gap: "",
  },
  ko: {
    hourOfDay: "시",
    minuteOfHour: "분",
    hours: "시간",
    minutes: "분",
    minutesAfterHours: "분",
    seconds: "초",
    gap: " ",
  },
  en: {
    hourOfDay: "",
    minuteOfHour: "",
    hours: " h",
    minutes: " min",
    minutesAfterHours: " min",
    seconds: " s",
    gap: " ",
  },
};

const minuteMs = 60_000;

// Building a formatter costs far more than using it, and a list draws one date per row.
function kept<Options, Format>(
  build: (locale: string, options: Options) => Format,
) {
  const formats = new Map<string, Format>();
  return (tag: string, options: Options): Format => {
    const locale = localeOf(tag);
    const key = `${locale} ${JSON.stringify(options)}`;
    const known = formats.get(key);
    if (known !== undefined) return known;
    const format = build(locale, options);
    formats.set(key, format);
    return format;
  };
}

const dateFormat = kept(
  (locale, options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(locale, { ...options, calendar: "gregory" }),
);

const numberFormat = kept(
  (locale, options: Intl.NumberFormatOptions) =>
    new Intl.NumberFormat(locale, { ...options, useGrouping: false }),
);

// The digits of the locale: 7, or ٧ in Egypt.
export function formatDigits(value: number, locale: string, width = 1): string {
  return numberFormat(locale, { minimumIntegerDigits: width }).format(value);
}

const weekdayNames = new Map<string, readonly string[]>();

// A name has the width of three letters: a longer short form (niedz., Thứ 2) gives way to the
// narrow one (N, T2), and marks above and below the letters take no width.
const isShort = (name: string) =>
  [...name.replaceAll(/\p{M}/gu, "")].length <= 3;

function weekdaysIn(locale: string): readonly string[] {
  const known = weekdayNames.get(locale);
  if (known !== undefined) return known;
  const named = (weekday: "short" | "narrow") => {
    const format = dateFormat(locale, { weekday });
    return Array.from({ length: 7 }, (_, day) =>
      // 1 February 2026 is a Sunday.
      format.format(new Date(2026, 1, 1 + day)).replace(/\.$/, ""),
    );
  };
  const short = named("short");
  const names =
    languageOf(locale) !== "zh" && short.every(isShort)
      ? short
      : named("narrow");
  weekdayNames.set(locale, names);
  return names;
}

export function weekdayName(weekday: number, locale: string): string {
  return weekdaysIn(locale)[weekday] ?? "";
}

export function weekdayLetters(locale: string): number {
  return Math.max(...weekdaysIn(locale).map((name) => [...name].length));
}

export function formatClock(epochMs: number, locale = "en"): string {
  const date = new Date(epochMs);
  return `${formatDigits(date.getHours(), locale, 2)}:${formatDigits(date.getMinutes(), locale, 2)}`;
}

export function formatSpokenClock(epochMs: number, locale = "ja"): string {
  const { hourOfDay, minuteOfHour, gap } = textIn(units, locale);
  if (hourOfDay === "") return formatClock(epochMs, locale);
  const date = new Date(epochMs);
  const hour = `${date.getHours()}${hourOfDay}`;
  const minutes = date.getMinutes();
  return minutes === 0 ? hour : `${hour}${gap}${minutes}${minuteOfHour}`;
}

export function formatElapsed(ms: number, locale = "en"): string {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  return `${formatDigits(Math.floor(totalSeconds / 60), locale, 2)}:${formatDigits(totalSeconds % 60, locale, 2)}`;
}

const inUnit = (
  value: number,
  unit: "hour" | "minute" | "second",
  locale: string,
) =>
  numberFormat(locale, { style: "unit", unit, unitDisplay: "short" }).format(
    value,
  );

export function formatMinutes(ms: number, locale = "ja"): string {
  const minutes = Math.max(0, Math.floor(ms / minuteMs));
  return hasOwnWords(locale)
    ? `${minutes}${textIn(units, locale).minutes}`
    : inUnit(minutes, "minute", locale);
}

export function formatDuration(ms: number, locale = "ja"): string {
  const total = Math.round(ms / minuteMs);
  const hours = Math.floor(total / 60);
  const minutes = total % 60;
  if (hours === 0) return formatMinutes(total * minuteMs, locale);
  if (!hasOwnWords(locale)) {
    const wholeHours = inUnit(hours, "hour", locale);
    return minutes === 0
      ? wholeHours
      : `${wholeHours} ${inUnit(minutes, "minute", locale)}`;
  }
  const unit = textIn(units, locale);
  const wholeHours = `${hours}${unit.hours}`;
  return minutes === 0
    ? wholeHours
    : `${wholeHours}${unit.gap}${minutes}${unit.minutesAfterHours}`;
}

// How long a piece of work took, to the second: 38秒, 1分12秒.
export function formatSeconds(ms: number, locale = "ja"): string {
  const total = Math.max(0, Math.round(ms / 1000));
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  if (!hasOwnWords(locale))
    return minutes === 0
      ? inUnit(seconds, "second", locale)
      : `${inUnit(minutes, "minute", locale)} ${inUnit(seconds, "second", locale)}`;
  const unit = textIn(units, locale);
  const rest = `${seconds}${unit.seconds}`;
  return minutes === 0
    ? rest
    : `${minutes}${unit.minutesAfterHours}${unit.gap}${rest}`;
}

export interface DateFormatOptions {
  readonly year?: boolean;
  readonly month?: "short" | "long";
  readonly weekday?: boolean;
}

export function formatDate(
  epochMs: number,
  locale = "ja",
  { year = false, month = "short", weekday = false }: DateFormatOptions = {},
): string {
  return dateFormat(locale, {
    year: year ? "numeric" : undefined,
    month,
    day: "numeric",
    weekday: weekday ? "long" : undefined,
  }).format(epochMs);
}

// The month stands alone as a title, where the languages that write it small within a sentence
// begin with a capital. Scripts with other rules, such as Georgian, stay as they are.
const smallInitial =
  /^(?=\p{Ll})[\p{Script=Latin}\p{Script=Cyrillic}\p{Script=Greek}]/u;

export function formatMonth(
  year: number,
  month: number,
  locale = "ja",
): string {
  return dateFormat(locale, { year: "numeric", month: "long" })
    .format(new Date(year, month, 1))
    .replace(smallInitial, (letter) =>
      letter.toLocaleUpperCase(localeOf(locale)),
    );
}
