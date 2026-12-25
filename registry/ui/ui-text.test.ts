import { expect, test } from "bun:test";
import { localeOf, textIn } from "./locale";
import { languageOf, mergeUiText } from "./ui-text";

test("a language tag maps to one of the four languages", () => {
  expect(languageOf("ja-JP")).toBe("ja");
  expect(languageOf("zh-Hans-CN")).toBe("zh");
  expect(languageOf("ko-KR")).toBe("ko");
  expect(languageOf("EN_us")).toBe("en");
});

test("a page without a language is Japanese, any other language reads English", () => {
  expect(languageOf("")).toBe("ja");
  expect(languageOf("fr")).toBe("en");
  expect(languageOf("not a tag")).toBe("en");
  expect(localeOf("pt_BR")).toBe("pt-BR");
});

test("Traditional Chinese has its own words where a part brings them", () => {
  const today = { ja: "今日", zh: "今天", ko: "오늘", en: "Today" };
  const clear = { ja: "", zh: "关闭", "zh-Hant": "關閉", ko: "", en: "" };
  expect(textIn(clear, "zh-TW")).toBe("關閉");
  expect(textIn(clear, "zh-Hant")).toBe("關閉");
  expect(textIn(clear, "zh-CN")).toBe("关闭");
  expect(textIn(today, "zh-TW")).toBe("今天");
});

test("a prop replaces a text only when it is given", () => {
  const text = { close: "閉じる", back: "戻る" };
  expect(mergeUiText(text, { close: "やめる", back: undefined })).toEqual({
    close: "やめる",
    back: "戻る",
  });
});
