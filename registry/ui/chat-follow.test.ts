import { describe, expect, test } from "bun:test";
import {
  changeOfTurns,
  endOf,
  followsAfter,
  isEndHidden,
  type Movement,
  mayMove,
  roomBelow,
  withinReach,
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

describe("the view may be moved", () => {
  const glide: Movement = {
    fingers: 0,
    dragged: true,
    scrolled: true,
    ended: false,
    tellsEnd: true,
    quiet: 16,
    top: 400,
    lowest: 1000,
  };

  test("never under a finger, however long it rests", () => {
    expect(mayMove({ ...glide, fingers: 1, ended: true, quiet: 5000 })).toBe(
      false,
    );
  });

  test("at once after a tap", () => {
    expect(mayMove({ ...glide, dragged: false, scrolled: false })).toBe(true);
  });

  test("not in the glide after the finger, but as soon as the browser says it is over", () => {
    expect(mayMove(glide)).toBe(false);
    expect(mayMove({ ...glide, quiet: 300 })).toBe(false);
    expect(mayMove({ ...glide, ended: true })).toBe(true);
  });

  test("after a short silence where the browser does not say it", () => {
    const silent = { ...glide, tellsEnd: false };
    expect(mayMove({ ...silent, quiet: 100 })).toBe(false);
    expect(mayMove({ ...silent, quiet: 150 })).toBe(true);
  });

  test("after a finger that has moved without scrolling", () => {
    const aside = { ...glide, scrolled: false };
    expect(mayMove({ ...aside, quiet: 100 })).toBe(false);
    expect(mayMove({ ...aside, quiet: 150 })).toBe(true);
  });

  test("in the end also when the browser has forgotten to say it", () => {
    expect(mayMove({ ...glide, quiet: 1000 })).toBe(true);
  });

  test("not while it bounces at either end", () => {
    expect(mayMove({ ...glide, ended: true, top: -30 })).toBe(false);
    expect(mayMove({ ...glide, ended: true, top: 1030 })).toBe(false);
  });
});

test("a bounce counts as the end it bounces from", () => {
  expect(withinReach(-40, 1000)).toBe(0);
  expect(withinReach(1040, 1000)).toBe(1000);
  expect(withinReach(-40, -20)).toBe(0);
});
