import { expect, test } from "bun:test";
import {
  colour,
  type Decisions,
  difference,
  edges,
  goldEdges,
  goldLetters,
  inkAndGold,
  leastDifference,
  leastForEdges,
  leastForLetters,
  letters,
  oklchOf,
  sides,
  themeOf,
  tooLow,
} from "../skill/scripts/theme-colours";
import { looks, plain } from "./token-colours";

test("ink and gold come out as they are", () => {
  const { page, gold, effects } = themeOf(plain, inkAndGold);
  expect([...page]).toEqual([...plain.page]);
  for (const [name, value] of plain.gold)
    expect([name, gold.get(name)?.dark]).toEqual([name, value.dark]);
  expect(effects).toEqual(plain.effects);
});

const awkward: Readonly<Record<string, Decisions>> = {
  "pale yellow": { main: "#fff6b0", highlight: "#fffbe0", warmth: 1 },
  "pure blue": { main: "#0000ff", warmth: -1 },
  "near black": { main: "#020202", highlight: "#000000", warmth: 0 },
  "neon green": { main: "#39ff14", highlight: "#39ff14", warmth: 0.5 },
  grey: { main: "#808080", warmth: 0 },
  white: { main: "#ffffff", highlight: "#ffffff", warmth: -1 },
  "pure red": { main: "#ff0000", highlight: "#00ffff", warmth: 1 },
};

for (const [name, decisions] of Object.entries(awkward))
  test(`${name} gives a theme that can be read`, () => {
    const { page, gold } = themeOf(plain, decisions);
    const inGold = new Map([...page, ...gold]);
    for (const side of sides) {
      expect(tooLow(page, letters, side, leastForLetters)).toEqual([]);
      expect(tooLow(page, edges, side, leastForEdges)).toEqual([]);
    }
    expect(tooLow(inGold, goldLetters, "dark", leastForLetters)).toEqual([]);
    expect(tooLow(inGold, goldEdges, "dark", leastForEdges)).toEqual([]);
  });

// Also for eyes that do not tell red from green. An ink stands apart by having no hue at all.
test("the button that deletes is not taken for a main button with a colour", () => {
  const coloured = [
    ...looks.filter(({ name }) =>
      ["technology", "strawberry", "matcha"].includes(name),
    ),
    ...["#c8102e", "#2e7d32", "#e0592a", "#8a1f5c"].map((main) => ({
      name: main,
      onPage: themeOf(plain, { main, warmth: 0 }).page,
    })),
  ];
  for (const { name, onPage } of coloured)
    for (const side of sides)
      expect([
        name,
        side,
        difference(
          colour(onPage, "accent", side),
          colour(onPage, "danger-solid", side),
        ) >= leastDifference,
      ]).toEqual([name, side, true]);
  expect(coloured.length).toBe(7);
});

test("beside a red main colour information and days off leave red to danger", () => {
  for (const main of ["#d02a47", "#c8102e", "#ff0000"]) {
    const { page } = themeOf(plain, { main, warmth: 0.5 });
    for (const side of sides) {
      const [info, danger] = ["info-tint", "danger-tint"].map((name) =>
        oklchOf(colour(page, name, side)),
      );
      expect((danger?.chroma ?? 0) / (info?.chroma ?? 1)).toBeGreaterThan(3);
      expect(colour(page, "day-off", side)).toEqual(
        colour(page, "text-3", side),
      );
    }
  }
});
