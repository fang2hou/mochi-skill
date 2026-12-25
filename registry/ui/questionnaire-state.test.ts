import { expect, test } from "bun:test";
import {
  answerWords,
  isAnswered,
  placeAfter,
  placeBefore,
  type Question,
} from "./questionnaire-state";

const rooms: Question = {
  id: "rooms",
  question: "Which rooms?",
  kind: "multiple",
  allowsOther: true,
  options: [
    { value: "a", label: "Room A" },
    { value: "b", label: "Room B" },
  ],
};

test("an answer of one's own needs its words", () => {
  expect(isAnswered(rooms, { chosen: [], text: "Hall" })).toBe(false);
  expect(isAnswered(rooms, { chosen: ["a"], text: "" })).toBe(true);
  expect(isAnswered(rooms, { chosen: ["other"], text: " " })).toBe(false);
  expect(isAnswered(rooms, { chosen: ["other"], text: "Hall" })).toBe(true);
});

test("the summary says the answer in the order of the options", () => {
  const answer = { chosen: ["other", "b", "a"], text: " Hall " };
  expect(answerWords(rooms, answer)).toEqual(["Room A", "Room B", "Hall"]);
  expect(answerWords(rooms, { chosen: ["b"], text: "Hall" })).toEqual([
    "Room B",
  ]);
});

test("goes on to the summary, and back there from a question opened in it", () => {
  const walk = { at: 1, fromSummary: false };
  expect(placeAfter(walk, 3).at).toBe(2);
  expect(placeBefore(walk, 3).at).toBe(0);
  expect(placeAfter({ at: 2, fromSummary: false }, 3).at).toBe(3);
  expect(placeAfter({ at: 0, fromSummary: true }, 3).at).toBe(3);
  expect(placeBefore({ at: 0, fromSummary: true }, 3).at).toBe(3);
});
