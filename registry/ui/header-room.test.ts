import { expect, test } from "bun:test";
import { headerMiddle } from "./header-room";

test("the way around stays in the middle while both sides fit their half", () => {
  expect(headerMiddle(143, 48, 80, 672, 16)).toBe("centre");
  expect(headerMiddle(296, 48, 80, 672, 16)).toBe("centre");
});

test("it gives way to the longer side, and goes below before a title is unreadable", () => {
  expect(headerMiddle(300, 48, 80, 672, 16)).toBe("title");
  expect(headerMiddle(80, 48, 300, 672, 16)).toBe("actions");
  expect(headerMiddle(267, 66, 170, 326, 8)).toBe("below");
});
