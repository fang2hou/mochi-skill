import { expect, test } from "bun:test";
import { needsTag, shortNameOf } from "./avatar-initials";

test("takes the family name of an East Asian name, and the whole name when that is one character", () => {
  expect(shortNameOf("佐藤 美咲")).toBe("佐藤");
  expect(shortNameOf("佐々木　健")).toBe("佐々木");
  expect(shortNameOf("長谷川 葵")).toBe("長谷川");
  expect(shortNameOf("林 健")).toBe("林健");
  expect(shortNameOf("林 晓雯")).toBe("林晓雯");
  expect(shortNameOf("김 민수")).toBe("김민수");
});

test("keeps an East Asian name without a space whole", () => {
  expect(shortNameOf("王芳")).toBe("王芳");
  expect(shortNameOf("김민수")).toBe("김민수");
  expect(shortNameOf("あなた")).toBe("あなた");
});

test("takes both initials of a Latin name", () => {
  expect(shortNameOf("Emma Louise Clark")).toBe("EC");
  expect(shortNameOf("élodie")).toBe("É");
  expect(shortNameOf("  ")).toBe("");
});

test("gives a tag to names and to words, not to initials", () => {
  expect(needsTag("佐藤")).toBe(true);
  expect(needsTag("You")).toBe(true);
  expect(needsTag("EC")).toBe(false);
  expect(needsTag("+3")).toBe(false);
  expect(needsTag("")).toBe(false);
});
