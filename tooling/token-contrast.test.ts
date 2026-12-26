import { expect, test } from "bun:test";
import {
  colour,
  contrast,
  edges,
  goldEdges,
  goldLetters,
  leastForEdges,
  leastForLetters,
  letters,
  over,
  sides,
  tooLow,
} from "../skill/scripts/theme-colours";
import { looks, plain } from "./token-colours";

for (const { name, onPage, onGold, inGold } of looks) {
  for (const side of sides) {
    test(`${name}: letters can be read, ${side}`, () => {
      expect(tooLow(onPage, letters, side, leastForLetters)).toEqual([]);
    });
    test(`${name}: edges can be seen, ${side}`, () => {
      expect(tooLow(onPage, edges, side, leastForEdges)).toEqual([]);
    });
  }

  test(`${name}: letters can be read on gold, dark`, () => {
    expect(tooLow(inGold, goldLetters, "dark", leastForLetters)).toEqual([]);
    expect(tooLow(inGold, goldEdges, "dark", leastForEdges)).toEqual([]);
  });

  // A word changes its ink while the edge of the thumb goes over it, and is half on either ground when it is half way.
  test(`${name}: a word can be made out while the thumb passes it`, () => {
    for (const side of sides)
      for (const tokens of [onPage, inGold]) {
        const seen = (token: string) =>
          over(colour(tokens, token, side), colour(tokens, "surface", side));
        const [red, green, blue] = colour(tokens, "on-thumb", side);
        const half = over([red, green, blue, 0.5], seen("text-2"));
        for (const ground of ["track", "thumb"])
          expect(contrast(half, seen(ground))).toBeGreaterThan(2.6);
      }
  });

  test(`${name}: a gold ground changes nothing in the light`, () => {
    for (const [token, { light }] of onGold)
      expect([token, light]).toEqual([token, onPage.get(token)?.light ?? ""]);
    expect(onGold.size).toBeGreaterThan(0);
  });

  test(`${name}: every colour has its value`, () => {
    expect([...onPage.keys()]).toEqual([...plain.page.keys()]);
  });
}
