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

test("words both texts have are kept, and the digits of a figure", () => {
  expect(marked("12人が参加", "13人が参加")).toBe("1[3]人が参加");
  expect(marked("99人が参加", "100人が参加")).toBe("[100]人が参加");
  expect(marked("3月12日までに返信", "4月5日までに返信")).toBe(
    "[4]月[5]日までに返信",
  );
  expect(marked("15,360円", "16,640円")).toBe("1[6],[64]0円");
  expect(marked("¥33,000", "¥0")).toBe("¥[0]");
  expect(marked("", "12")).toBe("[12]");
  expect(marked("ボタン", "ボタンのペア")).toBe("ボタン[のペア]");
  expect(marked("Goes into .claude/skills.", "Goes into .agents/skills.")).toBe(
    "Goes into .[agents]/skills.",
  );
  expect(
    marked(
      "claude mcp add --scope project shadcn -- npx shadcn@latest mcp",
      "codex mcp add shadcn -- npx shadcn@latest mcp",
    ),
  ).toBe("[codex] mcp add shadcn -- npx shadcn@latest mcp");
});

test("a letter of several signs is one", () => {
  expect(marked("👩‍👩‍👧 が", "👨‍👩‍👧 が")).toBe("[👨‍👩‍👧] が");
  expect(marked("か", "が")).toBe("[が]");
});

test("two texts with little in common pass over as a whole", () => {
  const notes = [
    [
      "Written to .mcp.json. Approve shadcn the next time Claude Code starts.",
      "Written to ~/.codex/config.toml, for all your projects. Restart Codex afterwards.",
      "For tools that read mcpServers; Pi takes it in .pi/mcp.json. OpenCode has a form of its own, shown in its documentation.",
    ],
    ["休業のお知らせ", "毎朝の受注の確認", "保守の見積もりの比較"],
    [
      "写入 .mcp.json。下次启动时，请允许使用 shadcn。",
      "写入 ~/.codex/config.toml，对所有项目生效。添加后请重启 Codex。",
    ],
  ];
  for (const texts of notes)
    for (const old of texts)
      for (const next of texts)
        if (old !== next) expect(marked(old, next)).toBe(`[${next}]`);
});

test("a particle or a sign between two changes is not held", () => {
  expect(
    marked("東京の会議室を予約しました", "大阪の応接室を予約しました"),
  ).toBe("[大阪の応接]室を予約しました");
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

test("an interrupted sentence goes or returns whole", () => {
  const [first, second, third] = [
    "Written to .mcp.json. Approve shadcn the next time.",
    "For tools that read mcpServers; Pi has a file for it.",
    "Restart Codex afterwards, then ask it for a part.",
  ];
  const read = (all: readonly Letter[]) => all.map(({ text }) => text).join("");
  const between = seenAt(
    0.5,
    passageTo({ letters: written(first), leaving: [] }, written(second)),
  );
  const on = passageTo(between, written(third));
  expect(read(on.leaving)).toBe(first + second);
  expect(on.letters.every(({ from }) => from.ink === 0)).toBe(true);
  const back = passageTo(between, written(first));
  expect(read(back.leaving)).toBe(second);
  expect(back.letters.every(({ from }) => from.ink === 0.5)).toBe(true);
});
