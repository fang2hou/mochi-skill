import { expect, test } from "bun:test";
import {
  contextLevelOf,
  formatAmount,
  shareOfContext,
  usedText,
} from "./context-use";

test("the share stays between nothing and all", () => {
  expect(shareOfContext(84_000, 200_000)).toBe(0.42);
  expect(shareOfContext(250_000, 200_000)).toBe(1);
  expect(shareOfContext(10, 0)).toBe(0);
});

test("warns before the room is gone", () => {
  expect([0.42, 0.8, 0.95].map(contextLevelOf)).toEqual([
    "enough",
    "low",
    "full",
  ]);
});

test("writes large amounts as each language does", () => {
  expect(formatAmount(84_000, "ja")).toBe("8.4万");
  expect(formatAmount(84_000, "en")).toBe("84K");
});

test("says used and limit as one phrase", () => {
  expect(usedText(84_000, 200_000, "ja")).toBe("20万のうち8.4万を使用");
  expect(usedText(84_000, 200_000, "en")).toBe("84K of 200K used");
});
