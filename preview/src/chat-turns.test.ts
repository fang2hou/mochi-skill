import { expect, test } from "bun:test";
import type { Script } from "./chat-script";
import {
  afterwards,
  type AgentTurn,
  answerOf,
  isRunning,
  isWaiting,
  newAnswer,
  oldAnswer,
  reworded,
  stoppedAt,
  type Turn,
  versionShown,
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

test("a question asked in other words keeps what followed on the old ones", () => {
  const ask = (id: string, text: string): Turn => ({
    id,
    from: "user",
    text,
    files: [],
  });
  const old = oldAnswer("2", { text: "Old" });
  const later = [ask("3", "And then?"), oldAnswer("4", { text: "Later" })];
  const turns = [ask("1", "First?"), old, ...later];
  const fresh = oldAnswer("5", { text: "New" });

  const changed = reworded(turns, "1", "Second?", "again");
  expect(changed).toMatchObject([
    { id: "1", text: "Second?", asked: "again", versions: { at: 1 } },
  ]);
  const back = versionShown([...changed, fresh], "1", 0);
  expect(back.map(({ id }) => id)).toEqual(["1", "2", "3", "4"]);
  expect(back[0]).toMatchObject({ text: "First?", asked: "again" });
  expect(back[2]).toMatchObject({ restored: true });
  const forth = versionShown(back, "1", 1);
  expect(forth.slice(1)).toEqual([fresh]);
  expect(versionShown(forth, "1", 7)).toBe(forth);
  expect(reworded(turns, "2", "No question", "again")).toBe(turns);
});
