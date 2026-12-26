import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const sheet = (name: string) =>
  readFileSync(join(import.meta.dirname, "../registry/ui", name), "utf8");
const knob = sheet("switch.css");

function peak(source: string, curve: string): number {
  const body = new RegExp(`${curve}:\\s*linear\\(([^)]+)\\)`).exec(source)?.[1];
  return Math.max(...(body ?? "").split(",").map(Number.parseFloat));
}

const all = (name: string) =>
  [...knob.matchAll(new RegExp(`${name}: (\\d+)(?:px)?;`, "g"))].map(
    ([, value]) => Number(value),
  );
const [ways, knobs, widths, heights] = [
  all("--switch-way"),
  all("--switch-knob"),
  all("--switch-width"),
  all("--holder-height"),
];

test("the knob fills its track up to the inset, at both sizes", () => {
  expect(ways).toHaveLength(2);
  expect(ways).toEqual(
    widths.map((width, size) => width - (heights[size] ?? 0)),
  );
  expect(knobs).toEqual(heights.map((height) => height - 4));
});

test("the end in front stays within the wall and the one behind squeezes the knob", () => {
  const give = peak(knob, "--knob-wall") - 1;
  const swing = peak(sheet("tokens.css"), "--spring-gentle") - 1;
  for (const way of ways) {
    expect(give * way).toBeGreaterThan(0);
    expect(give * way).toBeLessThanOrEqual(0.5);
    expect((swing - give) * way).toBeGreaterThan(2);
    expect((swing - give) * way).toBeLessThan(3.5);
  }
});
