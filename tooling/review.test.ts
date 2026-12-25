import { expect, test } from "bun:test";
import { review, standing } from "../skill/scripts/review";

const rules = (name: string, source: string) =>
  review(name, source).map((finding) => finding.rule);

test("finds what breaks the design in a sheet", () => {
  expect(rules("a.css", ".a { color: #333; }")).toEqual(["colour"]);
  expect(rules("a.css", ".a { border-radius: 8px; }")).toEqual(["radius"]);
  expect(
    rules("a.css", ".save-button { border-radius: 999px; cursor: pointer; }"),
  ).toEqual(["pill"]);
  expect(rules("a.css", ".a { overflow-y: auto; }")).toEqual(["scrollbar"]);
  expect(rules("a.css", ".a:hover { outline: none; }")).toEqual(["focus"]);
  expect(rules("a.css", ".a { color: var(--color-accent-line); }")).toEqual([
    "gold",
  ]);
  expect(rules("a.css", ".ui-a { --tone: light-dark(#fff, #000); }")).toEqual([
    "colour",
  ]);
  expect(rules("a.css", ".a { color: var(--color-surface); }")).toEqual([
    "dark",
  ]);
  expect(rules("a.css", '.a + .a::before { content: "·"; }')).toEqual([
    "separator",
  ]);
});

test("finds what breaks the design in a component", () => {
  expect(rules("a.tsx", "<p>{size} · {owner}</p>")).toEqual(["separator"]);
  expect(rules("a.tsx", "<p>10分・佐藤</p>")).toEqual(["separator"]);
  expect(rules("a.tsx", '<p>{tags.join(" / ")}</p>')).toEqual(["separator"]);
  expect(rules("a.tsx", '<i style={{ color: "#fff" }} />')).toEqual(["colour"]);
  expect(rules("a.tsx", '<p className="bg-red-500 p-2" />')).toEqual([
    "colour",
  ]);
  expect(
    rules(
      "a.tsx",
      '<Input onKeyDown={(e) => { if (e.key === "Enter") send(); }} />',
    ),
  ).toEqual(["input-method"]);
  expect(
    rules("a.tsx", '<p className="text-[var(--color-surface)]" />'),
  ).toEqual(["dark"]);
  expect(rules("a.tsx", '<button className="rounded-full" />')).toEqual([
    "pill",
  ]);
});

test("leaves alone what only looks like it", () => {
  const sheet = `/* color: #333 */
    :root { --color-accent: #123456; }
    .dark { --background: #111; }
    .dot { border-radius: 50%; mask-image: linear-gradient(#000, #0000); }
    .panel { border-radius: var(--surface-radius-card); corner-shape: squircle; }
    .field { outline: none; }
    .field:focus-visible { outline: 2px solid var(--color-accent); }`;
  expect(rules("a.css", sheet)).toEqual([]);
  const code = `// a · b
    type Size = "a" | "b";
    const url = "https://example.com/#abc";
    const path = parts.join("/");
    <p title="レオナルド・ダ・ヴィンチ">{done} / {total}</p>;
    <kbd>/</kbd>;`;
  expect(rules("a.tsx", code)).toEqual([]);
});

test("tells an old copy from a changed one", () => {
  const versions = ["a\nb\nc\nd", "a\nb\nc", "a\nb"];
  expect(standing("a\nb\nc", versions)).toEqual({ behind: 1, changed: false });
  expect(standing("a\nb\nc\nd\nmine", versions)).toEqual({
    behind: 0,
    changed: true,
  });
});
