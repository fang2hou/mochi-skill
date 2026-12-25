import { describe, expect, test } from "bun:test";
import {
  changeOfTurns,
  endOf,
  followsAfter,
  isEndHidden,
  roomBelow,
} from "./chat-follow";

describe("a new question", () => {
  const asked = { view: 600, content: 2100, turnTop: 1950 };

  test("reaches the top although nothing stands below it yet", () => {
    expect(endOf(asked)).toBe(1950);
    expect(asked.content + roomBelow(asked)).toBe(1950 + 600);
  });

  test("stays there while the answer grows into the room", () => {
    const halfway = { ...asked, content: 2400 };
    expect(endOf(halfway)).toBe(1950);
    expect(halfway.content + roomBelow(halfway)).toBe(1950 + 600);
  });

  test("gives way once the answer is longer than the view", () => {
    const long = { ...asked, content: 2800 };
    expect(endOf(long)).toBe(2200);
    expect(roomBelow(long)).toBe(0);
  });

  test("leaves a conversation without one as it is", () => {
    expect(roomBelow({ view: 600, content: 200 })).toBe(0);
    expect(endOf({ view: 600, content: 200 })).toBe(0);
  });
});

describe("following", () => {
  test("lets go with the first move up", () => {
    expect(followsAfter(true, 1000, 990, 1000)).toBe(false);
  });

  test("lets go although the last line is still in sight", () => {
    expect(followsAfter(true, 1950, 1900, 1950)).toBe(false);
  });

  test("starts again at the end only", () => {
    expect(followsAfter(false, 400, 900, 1000)).toBe(false);
    expect(followsAfter(false, 900, 999, 1000)).toBe(true);
  });

  test("goes on when the reader moves down behind a growing answer", () => {
    expect(followsAfter(true, 900, 940, 1000)).toBe(true);
  });
});

test("the way back is offered for lines out of sight, not for empty room", () => {
  const sizes = { view: 600, content: 2100, turnTop: 1950 };
  expect(isEndHidden(sizes, 1950)).toBe(false);
  expect(isEndHidden(sizes, 1500)).toBe(false);
  expect(isEndHidden(sizes, 1300)).toBe(true);
});

describe("turns", () => {
  test("a question at the end is asked", () => {
    expect(changeOfTurns(["a", "b"], ["a", "b", "c"])).toBe("asked");
    expect(changeOfTurns([], ["a"])).toBe("asked");
  });

  test("earlier turns above change nothing", () => {
    expect(changeOfTurns(["c", "d"], ["a", "b", "c", "d"])).toBe("same");
  });

  test("a turn taken away is no question", () => {
    expect(changeOfTurns(["a", "b"], ["a"])).toBe("same");
  });

  test("other turns altogether are another conversation", () => {
    expect(changeOfTurns(["a", "b"], ["x", "y"])).toBe("opened");
    expect(changeOfTurns([], ["x", "y"])).toBe("opened");
  });
});
