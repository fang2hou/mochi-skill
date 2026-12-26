import { expect, test } from "bun:test";
import { contrast, over } from "../preview/src/colour";
import {
  colour,
  inGold,
  onGold,
  onPage,
  type Side,
  sides,
  type Tokens,
} from "./token-colours";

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
  ...across(["text", "text-2"], ["choice-hover", "choice-pressed"], grounds),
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
  ...across(["accent", "text-muted", "switch"], ["choice-hover"], grounds),
  ...across(
    ["accent-pressed", "text-3", "switch"],
    ["choice-pressed"],
    grounds,
  ),
  ["knob", "switch"],
  ["accent", "accent-tint"],
];

const goldText: readonly Pair[] = [
  ...across([...words, "accent"], ["surface", "accent-tint"]),
  ...across(["text-strong", "text", "text-2"], ["fill", "track", "tag"]),
  ...across(
    ["text", "text-2"],
    ["choice-hover", "choice-pressed"],
    ["surface", "accent-tint"],
  ),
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

// A word changes its ink while the edge of the thumb goes over it, and is half on either ground when it is half way.
test("a word can be made out while the thumb passes it", () => {
  for (const side of sides)
    for (const tokens of [onPage, inGold]) {
      const seen = (name: string) =>
        over(colour(tokens, name, side), colour(tokens, "surface", side));
      const [red, green, blue] = colour(tokens, "on-thumb", side);
      const half = over([red, green, blue, 0.5], seen("text-2"));
      for (const ground of ["track", "thumb"])
        expect(contrast(half, seen(ground))).toBeGreaterThan(2.6);
    }
});

test("a gold ground changes nothing in the light", () => {
  for (const [name, { light }] of onGold)
    expect([name, light]).toEqual([name, onPage.get(name)?.light ?? ""]);
  expect(onGold.size).toBeGreaterThan(0);
});
