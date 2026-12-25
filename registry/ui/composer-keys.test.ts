import { expect, test } from "bun:test";
import type { KeyboardEvent } from "react";
import { sendsMessage } from "./composer-keys";

const press = (key: string, more: Partial<KeyboardEvent> = {}) =>
  ({
    key,
    keyCode: 13,
    shiftKey: false,
    altKey: false,
    nativeEvent: { isComposing: false },
    ...more,
  }) as KeyboardEvent;

test("Enter sends, with Shift or Alt it breaks the line", () => {
  expect(sendsMessage(press("Enter"))).toBe(true);
  expect(sendsMessage(press("Enter", { ctrlKey: true }))).toBe(true);
  expect(sendsMessage(press("Enter", { shiftKey: true }))).toBe(false);
  expect(sendsMessage(press("Enter", { altKey: true }))).toBe(false);
  expect(sendsMessage(press("a"))).toBe(false);
});

test("the Enter that confirms a conversion never sends", () => {
  const nativeEvent = { isComposing: true } as KeyboardEvent["nativeEvent"];
  expect(sendsMessage(press("Enter", { nativeEvent }))).toBe(false);
});

test("nor does it in Safari, which ends the composition first", () => {
  expect(sendsMessage(press("Enter", { keyCode: 229 }))).toBe(false);
});
