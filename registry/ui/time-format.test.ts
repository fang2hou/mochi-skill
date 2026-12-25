import { expect, test } from "bun:test";
import {
  formatClock,
  formatDate,
  formatDuration,
  formatElapsed,
  formatMinutes,
  formatMonth,
  formatSpokenClock,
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
  expect(formatDuration(90 * minute, "zh")).toBe("1小时30分钟");
  expect(formatDuration(90 * minute, "ko")).toBe("1시간 30분");
  expect(formatDuration(90 * minute, "en")).toBe("1 h 30 min");
  expect(formatDuration(120 * minute, "en")).toBe("2 h");
});
