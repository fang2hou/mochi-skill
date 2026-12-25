import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { contrast, over, type Rgba } from "../preview/src/colour";

const sides = ["light", "dark"] as const;
type Side = (typeof sides)[number];
type Tokens = ReadonlyMap<string, Readonly<Record<Side, string>>>;

const sheet = readFileSync(
  join(import.meta.dirname, "../registry/ui/tokens.css"),
  "utf8",
);
const [page = "", gold = ""] = sheet.split(".ui-gold-ground,");

const tokensOf = (css: string): Tokens =>
  new Map(
    [
      ...css.matchAll(
        /--color-([\w-]+):\s*light-dark\(\s*([^,]+),\s*(#[0-9a-f]+)\s*\);/g,
      ),
    ].map(([, name = "", light = "", dark = ""]) => [name, { light, dark }]),
  );

const onPage = tokensOf(page);
const onGold = tokensOf(gold);
const inGold: Tokens = new Map([...onPage, ...onGold]);

function colour(tokens: Tokens, name: string, side: Side): Rgba {
  const value = tokens.get(name)?.[side];
  if (value === undefined) throw new Error(`There is no token ${name}`);
  const other = /^var\(--color-([\w-]+)\)$/.exec(value)?.[1];
  if (other !== undefined) return colour(tokens, other, side);
  const [red = 0, green = 0, blue = 0, alpha = 255] = (
    value.slice(1).match(/../g) ?? []
  ).map((pair) => Number.parseInt(pair, 16));
  return [red, green, blue, alpha / 255];
}

const roles = ["danger", "warning", "success", "ai"] as const;
const grounds = ["surface", "desk", "subtle", "popover"] as const;
const words = ["text-strong", "text", "text-2", "text-3"] as const;

// Letters, what they stand on, and what lies under that when it lets the ground through.
type Pair = readonly [letters: string, on: string, under?: string];

const across = (
  letters: readonly string[],
  on: readonly string[],
  under: readonly string[] = ["surface"],
): readonly Pair[] =>
  letters.flatMap((each) =>
    on.flatMap((ground) =>
      under.map((below) => [each, ground, below] as const),
    ),
  );

const text: readonly Pair[] = [
  ...across([...words, "accent", ...roles], grounds),
  ...across(words, ["field"]),
  ...across(["text-muted"], ["surface", "desk"]),
  ...across(
    ["text-strong", "text", "text-2"],
    ["fill", "track", "tag", "row-hover", "fill-quiet"],
    grounds,
  ),
  ...across(["text"], ["tag-hover", "control-hover", "control"], grounds),
  ...across(["text", "text-2"], ["accent-tint", "sunken"]),
  ...across(["on-solid"], ["accent", "accent-pressed", ...roles]),
  ["on-thumb", "thumb"],
  ["on-accent-tint", "accent-tint"],
  ["on-accent-fill", "accent-fill"],
  ["on-accent-fill", "accent-chip"],
  ["on-hit", "hit"],
  ["on-hit", "hit-current"],
  ["on-ink", "ink"],
  ["on-tooltip", "tooltip"],
  ["on-selection", "selection"],
  ...roles.flatMap((role): readonly Pair[] => [
    [role, `${role}-tint`],
    [role, role === "ai" ? "ai-selected" : `${role}-fill`],
    ["text", `${role}-tint`],
    ["text-2", `${role}-tint`],
  ]),
  ["danger", "danger-wash"],
  ...across(
    [
      "code-comment",
      "code-keyword",
      "code-string",
      "code-constant",
      "code-name",
    ],
    ["surface", "subtle"],
  ),
];

// The edge of a control, a thumb and the ring of the focus.
const edges: readonly Pair[] = [
  ...across(["accent", "check-border", "danger"], [...grounds, "field"]),
  ...across(["switch"], grounds),
  ["knob", "switch"],
  ["accent", "accent-tint"],
];

const goldText: readonly Pair[] = [
  ...across([...words, "accent"], ["surface", "accent-tint"]),
  ...across(["text-strong", "text", "text-2"], ["fill", "track", "tag"]),
  ...across(["text", "text-3"], ["field"]),
  ["on-thumb", "thumb"],
  ["on-accent-fill", "accent-chip"],
];

function tooLow(
  tokens: Tokens,
  pairs: readonly Pair[],
  side: Side,
  least: number,
): readonly string[] {
  return pairs.flatMap(([letters, on, under = "surface"]) => {
    const ground = over(colour(tokens, on, side), colour(tokens, under, side));
    const ratio = contrast(over(colour(tokens, letters, side), ground), ground);
    return ratio >= least
      ? []
      : [`${letters} on ${on} over ${under}: ${ratio.toFixed(2)}`];
  });
}

for (const side of sides) {
  test(`letters can be read, ${side}`, () => {
    expect(tooLow(onPage, text, side, 4.5)).toEqual([]);
  });
  test(`edges can be seen, ${side}`, () => {
    expect(tooLow(onPage, edges, side, 3)).toEqual([]);
  });
}

test("letters can be read on gold, dark", () => {
  expect(tooLow(inGold, goldText, "dark", 4.5)).toEqual([]);
  expect(
    tooLow(inGold, across(["accent", "check-border"], ["surface"]), "dark", 3),
  ).toEqual([]);
});

test("a gold ground changes nothing in the light", () => {
  for (const [name, { light }] of onGold)
    expect([name, light]).toEqual([name, onPage.get(name)?.light ?? ""]);
  expect(onGold.size).toBeGreaterThan(0);
});
