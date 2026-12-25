import { expect, test } from "bun:test";
import type { Script } from "./chat-script";
import {
  afterwards,
  type AgentTurn,
  answerOf,
  isRunning,
  isWaiting,
  newAnswer,
  stoppedAt,
} from "./chat-turns";

const script: Script = {
  text: "It is **done**.",
  steps: [
    { plan: "Looking", result: "Looked", ms: 10 },
    { plan: "Counting", result: "Counted", ms: 10 },
  ],
};

const after = (turn: AgentTurn, times: number, letters = 5): AgentTurn =>
  Array.from({ length: times }).reduce<AgentTurn>(
    (each) => afterwards(each, letters, 100),
    turn,
  );

test("an answer is thought over, worked out, written and whole", () => {
  const turn = newAnswer("1", script, 0);
  expect(turn.phase).toBe("thinking");
  expect(after(turn, 1)).toMatchObject({ phase: "working", stepsDone: 0 });
  expect(after(turn, 2)).toMatchObject({ phase: "working", stepsDone: 1 });
  expect(after(turn, 3)).toMatchObject({ phase: "writing", stepsDone: 2 });
  expect(answerOf(after(turn, 4))).toBe("It is");
  expect(after(turn, 6).phase).toBe("finished");
  expect(isRunning(after(turn, 6))).toBe(false);
  expect(after(turn, 4, Infinity).phase).toBe("finished");
});

test("a stopped answer keeps its words, and stopped thoughts are no answer", () => {
  const turn = newAnswer("1", script, 0);
  expect(answerOf(stoppedAt(after(turn, 4), 100))).toBe("It is");
  expect(
    answerOf(stoppedAt(newAnswer("2", { ...script, thoughts: "Well" }, 0), 9)),
  ).toBe("");
});

test("a request waits until it is decided", () => {
  const request = {
    request: "Send it?",
    facts: [],
    allow: "Send",
    refuse: "Keep",
    allowed: "Sent",
    refused: "Kept",
    then: script,
    instead: script,
  };
  const turn = after(
    newAnswer("1", { text: "Ready", approval: request }, 0),
    2,
  );
  expect(isWaiting(turn)).toBe(true);
  expect(isWaiting({ ...turn, decision: "refused" })).toBe(false);
});
