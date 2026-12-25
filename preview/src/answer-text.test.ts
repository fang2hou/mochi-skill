import { expect, test } from "bun:test";
import { begunText, blocksOf } from "./answer-text";

test("an answer becomes paragraphs and points with their marks", () => {
  expect(blocksOf("Two things.[1]\n\n- **Rooms** are free\n- Lunch")).toEqual([
    {
      kind: "paragraph",
      pieces: [
        { kind: "text", text: "Two things." },
        { kind: "source", number: 1 },
      ],
    },
    {
      kind: "points",
      points: [
        [
          { kind: "strong", text: "Rooms" },
          { kind: "text", text: " are free" },
        ],
        [{ kind: "text", text: "Lunch" }],
      ],
    },
  ]);
});

test("a begun answer never shows half a mark", () => {
  const text = "See [1] and **two rooms** now\n- first";
  const shown = Array.from({ length: text.length + 1 }, (_, length) =>
    begunText(text, length),
  );
  for (const each of shown) {
    expect(each).not.toMatch(/\[\d?$|(?<!\*)\*$|\n-?$/);
    expect(each.split("**").length % 2).toBe(1);
  }
  expect(shown.at(-1)).toBe(text);
});
