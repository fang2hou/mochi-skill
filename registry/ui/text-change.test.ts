import { expect, test } from "bun:test";
import {
  type Letter,
  lettersOf,
  type Passage,
  passageTo,
  seenAt,
  textChange,
} from "./text-change";

// The new text, with what is not in the old one in brackets.
function marked(old: string, next: string): string {
  const letters = lettersOf(next);
  const kept = new Set(
    textChange(lettersOf(old), letters).kept.map(([, to]) => to),
  );
  return letters
    .map((letter, at) => (kept.has(at) ? letter : `[${letter}]`))
    .join("")
    .replaceAll("][", "");
}

test("letters both texts have are kept", () => {
  expect(marked("12人が参加", "13人が参加")).toBe("1[3]人が参加");
  expect(marked("99人", "100人")).toBe("[100]人");
  expect(marked("3月12日", "4月5日")).toBe("[4]月[5]日");
  expect(marked("", "12")).toBe("[12]");
  expect(
    marked(
      "claude mcp add --scope project shadcn -- npx shadcn@latest mcp",
      "codex mcp add shadcn -- npx shadcn@latest mcp",
    ),
  ).toBe("c[odex] mcp add shadcn -- npx shadcn@latest mcp");
});

test("a letter of several signs is one", () => {
  expect(marked("👩‍👩‍👧 が", "👨‍👩‍👧 が")).toBe("[👨‍👩‍👧] が");
  expect(marked("か", "が")).toBe("[が]");
});

test("no chance letter flies across a word", () => {
  expect(marked("四半期の振り返り", "採用の面談")).toBe("[採用の面談]");
  expect(marked("¥33,000", "¥0")).toBe("¥[0]");
  expect(marked("Approved.", "Not yet needed here.")).toBe(
    "[Not yet needed here.]",
  );
});

test("a figure says whether it rises", () => {
  const rises = (old: string, next: string) =>
    textChange(lettersOf(old), lettersOf(next)).gaps.map((gap) => gap.rises);
  expect(rises("12人", "13人")).toEqual([true]);
  expect(rises("20人", "19人")).toEqual([false]);
  expect(rises("1,280円", "980円")).toEqual([false]);
  expect(rises("保存", "完了")).toEqual([true]);
});

const width = 10;
const written = (text: string): readonly Letter[] =>
  lettersOf(text).map((letter, at) => {
    const spot = { x: at * width, y: 0, ink: 1 };
    return { text: letter, width, height: 20, from: spot, to: spot };
  });

const inkAt = (place: number, { letters, leaving }: Passage) =>
  [...letters, ...leaving]
    .filter(({ to }) => to.x === place * width)
    .reduce((sum, { to }) => sum + to.ink, 0);

test("pressed at any moment, no place loses ink and no letter jumps", () => {
  let passage: Passage = { letters: written("12人が参加"), leaving: [] };
  const texts = ["13", "12", "13", "14", "13", "12", "19", "18", "19"];
  for (const [step, text] of texts.entries()) {
    const seen = seenAt([0.5, 0.1, 0.9, 0.3][step % 4] ?? 1, passage);
    passage = passageTo(seen, written(`${text}人が参加`));
    const start = seenAt(0, passage);
    const inks = (one: Passage) =>
      [...one.letters, ...one.leaving]
        .filter(({ to }) => to.ink > 0)
        .map((letter) => [letter.text, letter.to.y, letter.to.ink].join(" "))
        .sort();
    expect(inks(start)).toEqual(inks(seen));
    for (const share of [0, 0.25, 0.5, 0.75, 1]) {
      const now = seenAt(share, passage);
      expect(inkAt(1, now)).toBeCloseTo(1);
      expect(now.letters[0]?.to).toEqual({ x: 0, y: 0, ink: 1 });
      expect(now.letters[2]?.to).toEqual({ x: 2 * width, y: 0, ink: 1 });
    }
  }
});
