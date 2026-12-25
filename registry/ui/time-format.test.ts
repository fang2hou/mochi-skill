import { expect, test } from "bun:test";
import {
  formatClock,
  formatDate,
  formatDuration,
  formatElapsed,
  formatMinutes,
  formatMonth,
  formatSeconds,
  formatSpokenClock,
  weekdayName,
} from "./time-format";

const at = new Date(2026, 11, 7, 9, 5).getTime();
const minute = 60_000;

test("writes dates in the form of each language", () => {
  expect(formatDate(at, "ja")).toBe("12月7日");
  expect(formatDate(at, "zh")).toBe("12月7日");
  expect(formatDate(at, "ko")).toBe("12월 7일");
  expect(formatDate(at, "en")).toBe("Dec 7");
  expect(formatDate(at, "ja", { year: true })).toBe("2026年12月7日");
  expect(formatDate(at, "en", { year: true, month: "long" })).toBe(
    "December 7, 2026",
  );
  expect(formatMonth(2026, 11, "ja")).toBe("2026年12月");
  expect(formatMonth(2026, 11, "en")).toBe("December 2026");
});

test("titles a month in any locale, in the Gregorian calendar", () => {
  expect(formatMonth(2026, 11, "fr")).toBe("Décembre 2026");
  expect(formatMonth(2026, 11, "de")).toBe("Dezember 2026");
  expect(formatMonth(2026, 11, "zh-TW")).toBe("2026年12月");
  expect(formatMonth(2026, 11, "th")).toContain("2026");
});

test("names the weekdays in at most three letters", () => {
  const monday = ["ja", "zh", "ko", "en", "fr", "de", "vi", "pl"];
  expect(monday.map((locale) => weekdayName(1, locale))).toEqual([
    "月",
    "一",
    "월",
    "Mon",
    "lun",
    "Mo",
    "T2",
    "P",
  ]);
});

test("keeps the clock at five characters", () => {
  expect(formatClock(at)).toBe("09:05");
  expect(formatSpokenClock(at, "ja")).toBe("9時5分");
  expect(formatSpokenClock(at, "zh")).toBe("9点5分");
  expect(formatSpokenClock(at, "ko")).toBe("9시 5분");
});

test("counts lengths without negative values", () => {
  expect(formatElapsed(-1)).toBe("00:00");
  expect(formatElapsed(75 * minute + 4_000)).toBe("75:04");
  expect(formatMinutes(-minute, "ja")).toBe("0分");
  expect(formatDuration(90 * minute, "ja")).toBe("1時間30分");
  expect(formatDuration(90 * minute, "zh")).toBe("1小时30分");
  expect(formatDuration(90 * minute, "ko")).toBe("1시간 30분");
  expect(formatDuration(90 * minute, "en")).toBe("1 h 30 min");
  expect(formatDuration(120 * minute, "en")).toBe("2 h");
});

test("says how long a piece of work took", () => {
  expect(formatSeconds(38_400, "ja")).toBe("38秒");
  expect(formatSeconds(72_000, "ja")).toBe("1分12秒");
  expect(formatSeconds(72_000, "zh")).toBe("1分12秒");
  expect(formatSeconds(72_000, "ko")).toBe("1분 12초");
  expect(formatSeconds(72_000, "en")).toBe("1 min 12 s");
  expect(formatSeconds(-5, "en")).toBe("0 s");
});
