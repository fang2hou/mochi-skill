import { readFileSync } from "node:fs";
import { join } from "node:path";
import { tokensOf, type Tokens } from "../skill/scripts/theme-colours";
import { presetNames } from "./theme-presets";

const read = (sheet: string) =>
  tokensOf(
    readFileSync(
      join(import.meta.dirname, `../registry/ui/${sheet}.css`),
      "utf8",
    ),
  );

export const plain = read("tokens");

export interface Look {
  readonly name: string;
  readonly onPage: Tokens;
  readonly onGold: Tokens;
  readonly inGold: Tokens;
}

// What a project shows without a theme, and with each of the presets, as their sheets say it.
export const looks: readonly Look[] = [
  ["no theme", plain] as const,
  ...presetNames.map((name) => [name, read(`theme-${name}`)] as const),
].map(([name, { page, gold }]) => ({
  name,
  onPage: page,
  onGold: gold,
  inGold: new Map([...page, ...gold]),
}));
