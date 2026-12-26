import { expect, test } from "bun:test";
import { between } from "./crossing";

test("the layers add up to a whole, whenever another one is sent for", () => {
  let shown = [1, 0, 0, 0];
  for (const [front, share] of [
    [1, 0.5],
    [2, 0.4],
    [0, 0.2],
    [3, 0.7],
    [1, 1],
  ] as const) {
    shown = shown.map((from, layer) =>
      between(from, layer === front ? 1 : 0, share),
    );
    expect(shown.reduce((sum, each) => sum + each, 0)).toBeCloseTo(1);
  }
});
