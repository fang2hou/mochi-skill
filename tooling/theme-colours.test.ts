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
  sides,
  themeOf,
  tooLow,
} from "../skill/scripts/theme-colours";
import { looks, plain } from "./token-colours";

test("ink and gold come out as they are, but for AI", () => {
  const { page, effects } = themeOf(plain, inkAndGold);
  const changed = [...page].filter(([name, { light, dark }]) => {
    const was = plain.page.get(name);
    return was?.light !== light || was.dark !== dark;
  });
  expect(changed.length).toBeGreaterThan(0);
  expect(changed.filter(([name]) => !/^ai(?:-|$)/.test(name))).toEqual([]);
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
