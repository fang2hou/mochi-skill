import { expect, test } from "bun:test";
import { leftAtSide, nextTurn, type Peek, pointerAt } from "./sidebar-peek";

const peek = (own: Partial<Peek>): Peek => ({
  shown: false,
  pointer: "away",
  held: false,
  spent: false,
  ...own,
});

test("the edge calls the sheet after a short moment", () => {
  expect(nextTurn(peek({ pointer: "edge" }))).toEqual({
    shown: true,
    afterMs: 100,
  });
  expect(nextTurn(peek({}))).toBeUndefined();
});

test("sent away under the pointer, it waits until the pointer has left the edge", () => {
  expect(nextTurn(peek({ pointer: "edge", spent: true }))).toBeUndefined();
});

test("it goes when the pointer has left and nothing in it is at work", () => {
  expect(nextTurn(peek({ shown: true }))).toEqual({
    shown: false,
    afterMs: 250,
  });
  expect(nextTurn(peek({ shown: true, pointer: "inside" }))).toBeUndefined();
  expect(nextTurn(peek({ shown: true, pointer: "edge" }))).toBeUndefined();
  expect(nextTurn(peek({ shown: true, held: true }))).toBeUndefined();
});

const frame = { top: 56, bottom: 800, reach: 300, atWindow: true };

test("the edge of a window calls over its whole height, that of a box beside it alone", () => {
  expect(pointerAt({ along: 4, y: 20 }, frame, false)).toBe("edge");
  expect(
    pointerAt({ along: 4, y: 20 }, { ...frame, atWindow: false }, false),
  ).toBe("away");
  expect(pointerAt({ along: 40, y: 400 }, frame, false)).toBe("away");
});

test("the sheet keeps the pointer as far as it reaches", () => {
  expect(pointerAt({ along: 200, y: 400 }, frame, true)).toBe("inside");
  expect(pointerAt({ along: 301, y: 400 }, frame, true)).toBe("away");
  expect(pointerAt({ along: 200, y: 20 }, frame, true)).toBe("away");
});

test("a pointer that leaves the window is still with the sheet at its side alone", () => {
  expect(leftAtSide({ along: -3, y: 400 }, 1280, 800)).toBe(true);
  expect(leftAtSide({ along: 200, y: -2 }, 1280, 800)).toBe(false);
  expect(leftAtSide({ along: 1282, y: 400 }, 1280, 800)).toBe(false);
});
