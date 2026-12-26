import { expect, test } from "bun:test";
import { heardAfter, murmur, wordsOf } from "./voice-script";

test("words settle one after another, and a guess is put right", () => {
  const pieces = [["Book"], [" a"], [" room", " rum"], [" please"]] as const;
  expect(heardAfter(pieces, 1)).toEqual({ text: "", rest: "Book" });
  expect(heardAfter(pieces, 3)).toEqual({ text: "Book", rest: " a rum" });
  expect(heardAfter(pieces, 4)).toEqual({
    text: "Book a",
    rest: " room please",
  });
  expect(heardAfter(pieces, 5)).toEqual({
    text: "Book a room please",
    rest: "",
  });
});

test("a sentence falls into words without losing a letter", () => {
  for (const [sentence, language] of [
    ["“Yes”, at 4:30 pm.", "en"],
    ["はい、16時30分です。", "ja"],
  ] as const) {
    const words = wordsOf(sentence, language);
    expect(words.length).toBeGreaterThan(2);
    expect(words.join("")).toBe(sentence);
  }
});

test("a voice is never quite silent and never too loud", () => {
  const levels = Array.from({ length: 400 }, (_, at) => murmur(at * 16));
  expect(Math.min(...levels)).toBeGreaterThan(0.05);
  expect(Math.max(...levels)).toBeLessThanOrEqual(1);
  expect(Math.max(...levels)).toBeGreaterThan(0.8);
});
