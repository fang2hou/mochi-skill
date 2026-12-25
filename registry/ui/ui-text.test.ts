import { expect, test } from "bun:test";
import { languageOf, mergeUiText } from "./ui-text";

test("a language tag maps to one of the four languages", () => {
  expect(languageOf("ja-JP")).toBe("ja");
  expect(languageOf("zh-Hans-CN")).toBe("zh");
  expect(languageOf("ko-KR")).toBe("ko");
  expect(languageOf("EN_us")).toBe("en");
});

test("an unknown or missing language falls back to Japanese", () => {
  expect(languageOf("")).toBe("ja");
  expect(languageOf("fr")).toBe("ja");
});

test("a prop replaces a text only when it is given", () => {
  const text = { close: "閉じる", back: "戻る" };
  expect(mergeUiText(text, { close: "やめる", back: undefined })).toEqual({
    close: "やめる",
    back: "戻る",
  });
});
