import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import {
  colour,
  luminance,
  over,
  type Rgba,
  type Side,
  sides,
  type Tokens,
} from "../skill/scripts/theme-colours";
import { rulesOf } from "./registry-contracts";
import { looks } from "./token-colours";

const rules = rulesOf(
  readFileSync(join(import.meta.dirname, "../registry/ui/button.css"), "utf8"),
);

const token = (body: string, property: string) =>
  new RegExp(`(?:^|[\\s;])${property}:\\s*var\\(--color-([\\w-]+)\\)`).exec(
    body,
  )?.[1] ?? "";
const share = (body: string, property: string) =>
  Number(new RegExp(`${property}:\\s*([\\d.]+)%`).exec(body)?.[1]) / 100;

const filled = rules.filter(
  ({ selector, body }) =>
    /^\.ui-(?:icon-)?button--[\w-]+$/.test(selector) &&
    /^on-(?:danger-)?solid$/.test(token(body, "color")),
);

const steps = 20;

// What the browser shows while the shade fades from one state to the next.
function way(onPage: Tokens, body: string, side: Side): readonly number[] {
  const ground = colour(onPage, token(body, "background"), side);
  const [red, green, blue] = colour(onPage, token(body, "--press-ink"), side);
  const stops = [
    0,
    share(body, "--button-hover"),
    share(body, "--button-pressed"),
  ];
  const there = stops
    .slice(1)
    .flatMap((to, index) =>
      Array.from(
        { length: steps + 1 },
        (_, step) =>
          (stops[index] ?? 0) + ((to - (stops[index] ?? 0)) * step) / steps,
      ),
    );
  return there.map((shade) => {
    const ink: Rgba = [red, green, blue, shade];
    return luminance(over(ink, ground));
  });
}

test("every filled button is found", () => {
  expect(filled.length).toBeGreaterThanOrEqual(7);
});

for (const side of sides)
  test(`a filled button changes its shade in one direction, ${side}`, () => {
    for (const { name, onPage } of looks)
      for (const { selector, body } of filled) {
        const there = way(onPage, body, side);
        const sorted = there.toSorted((a, b) =>
          side === "light" ? b - a : a - b,
        );
        expect([name, selector, there]).toEqual([name, selector, sorted]);
        const [rest = 0, hover = 0, pressed = 0] = [
          there[0],
          there[steps],
          there.at(-1),
        ];
        expect(new Set([rest, hover, pressed]).size).toBe(3);
      }
  });

test("the states of a button move its shade alone", () => {
  const written = rules.flatMap(({ selector, body }) =>
    [...body.matchAll(/--press-shade:\s*([^;]+);/g)].map(([, value]) => [
      /:hover|:active/.exec(selector)?.[0],
      value,
    ]),
  );
  expect(written.filter(([state]) => state !== undefined).length).toBe(2);
  expect(written).toContainEqual([":hover", "var(--button-hover)"]);
  expect(written).toContainEqual([":active", "var(--button-pressed)"]);
});
