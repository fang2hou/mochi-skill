import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Rgba } from "../preview/src/colour";

export const sides = ["light", "dark"] as const;
export type Side = (typeof sides)[number];
export type Tokens = ReadonlyMap<string, Readonly<Record<Side, string>>>;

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

export const onPage = tokensOf(page);
export const onGold = tokensOf(gold);
export const inGold: Tokens = new Map([...onPage, ...onGold]);

export function colour(tokens: Tokens, name: string, side: Side): Rgba {
  const value = tokens.get(name)?.[side];
  if (value === undefined) throw new Error(`There is no token ${name}`);
  const other = /^var\(--color-([\w-]+)\)$/.exec(value)?.[1];
  if (other !== undefined) return colour(tokens, other, side);
  const [red = 0, green = 0, blue = 0, alpha = 255] = (
    value.slice(1).match(/../g) ?? []
  ).map((pair) => Number.parseInt(pair, 16));
  return [red, green, blue, alpha / 255];
}
