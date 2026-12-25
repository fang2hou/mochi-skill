import type { UiLanguage } from "./ui-text";

const locales: Readonly<Record<UiLanguage, string>> = {
  ja: "ja-JP",
  zh: "zh-CN",
  en: "en-US",
};

const weekdayNames: Readonly<Record<UiLanguage, readonly string[]>> = {
  ja: ["日", "月", "火", "水", "木", "金", "土"],
  zh: ["日", "一", "二", "三", "四", "五", "六"],
  en: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
};

const minuteMs = 60_000;

const twoDigits = (value: number) => String(value).padStart(2, "0");

export function weekdayName(weekday: number, language: UiLanguage): string {
  return weekdayNames[language][weekday] ?? "";
}

export function formatClock(epochMs: number): string {
  const date = new Date(epochMs);
  return `${twoDigits(date.getHours())}:${twoDigits(date.getMinutes())}`;
}

export function formatSpokenClock(
  epochMs: number,
  language: UiLanguage = "ja",
): string {
  if (language === "en") return formatClock(epochMs);
  const date = new Date(epochMs);
  const hourUnit = language === "ja" ? "時" : "点";
  const minutes = date.getMinutes();
  return minutes === 0
    ? `${date.getHours()}${hourUnit}`
    : `${date.getHours()}${hourUnit}${minutes}分`;
}

export function formatElapsed(ms: number): string {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  return `${twoDigits(Math.floor(totalSeconds / 60))}:${twoDigits(totalSeconds % 60)}`;
}

export function formatMinutes(ms: number, language: UiLanguage = "ja"): string {
  const minutes = Math.max(0, Math.floor(ms / minuteMs));
  if (language === "ja") return `${minutes}分`;
  return language === "zh" ? `${minutes}分钟` : `${minutes} min`;
}

export function formatDuration(
  ms: number,
  language: UiLanguage = "ja",
): string {
  const total = Math.round(ms / minuteMs);
  const hours = Math.floor(total / 60);
  const minutes = total % 60;
  if (hours === 0) return formatMinutes(total * minuteMs, language);
  if (language === "en")
    return minutes === 0 ? `${hours} h` : `${hours} h ${minutes} min`;
  const wholeHours = `${hours}${language === "ja" ? "時間" : "小时"}`;
  return minutes === 0 ? wholeHours : `${wholeHours}${minutes}分`;
}

export interface DateFormatOptions {
  readonly year?: boolean;
  readonly month?: "short" | "long";
  readonly weekday?: boolean;
}

const dateFormats = new Map<string, Intl.DateTimeFormat>();

// Building a formatter costs far more than using it, and a list draws one date per row.
function dateFormat(
  language: UiLanguage,
  options: Intl.DateTimeFormatOptions,
): Intl.DateTimeFormat {
  const key = `${language} ${JSON.stringify(options)}`;
  const known = dateFormats.get(key);
  if (known !== undefined) return known;
  const format = new Intl.DateTimeFormat(locales[language], options);
  dateFormats.set(key, format);
  return format;
}

export function formatDate(
  epochMs: number,
  language: UiLanguage = "ja",
  { year = false, month = "short", weekday = false }: DateFormatOptions = {},
): string {
  return dateFormat(language, {
    year: year ? "numeric" : undefined,
    month: language === "en" ? month : "long",
    day: "numeric",
    weekday: weekday ? "long" : undefined,
  }).format(epochMs);
}

export function formatMonth(
  year: number,
  month: number,
  language: UiLanguage = "ja",
): string {
  return dateFormat(language, { year: "numeric", month: "long" }).format(
    new Date(year, month, 1),
  );
}
