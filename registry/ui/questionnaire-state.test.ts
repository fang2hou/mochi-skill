import { expect, test } from "bun:test";
import {
  answersIn,
  answerIn,
  answerWords,
  draftOf,
  isAnswered,
  placeAfter,
  placeBefore,
  type Question,
  withOption,
  withOwn,
  withWords,
} from "./questionnaire-state";

const options = [
  { value: "a", label: "Room A" },
  { value: "b", label: "Room B" },
];
const room: Question = {
  id: "room",
  question: "Which room?",
  kind: "single",
  options,
};
const rooms: Question = {
  id: "rooms",
  question: "Which rooms?",
  kind: "multiple",
  options,
};

test("one's own words stand in the place of the option, and stay when another is chosen", () => {
  const written = withWords(room, withOption(draftOf(room), "a"), " Hall ");
  expect(answerIn(written)).toEqual({ chosen: [], text: "Hall" });
  const changed = withOption(written, "b");
  expect(changed.text).toBe(" Hall ");
  expect(answerIn(changed)).toEqual({ chosen: ["b"], text: "" });
  expect(answerIn(withOwn(room, changed)).text).toBe("Hall");
});

test("among several the words go along with the options, and an emptied row is let go", () => {
  const written = withWords(
    rooms,
    draftOf(rooms, { chosen: ["b"], text: "" }),
    "Hall",
  );
  expect(answerIn(written)).toEqual({ chosen: ["b"], text: "Hall" });
  const emptied = withWords(rooms, written, " ");
  expect(emptied.own).toBe(false);
  expect(answerIn(emptied)).toEqual({ chosen: ["b"], text: "" });
});

test("a row without words is no answer", () => {
  expect(isAnswered(answerIn(withOwn(room, draftOf(room))))).toBe(false);
  expect(isAnswered(answerIn(withWords(room, draftOf(room), "\n ")))).toBe(
    false,
  );
  expect(isAnswered(answerIn(withWords(room, draftOf(room), "Hall")))).toBe(
    true,
  );
});

test("an answer that is known already comes back as it was given", () => {
  const known = { chosen: ["a"], text: "Hall" };
  expect(answerIn(draftOf(rooms, known))).toEqual(known);
  expect(answerIn(draftOf(room, { chosen: [], text: "Hall" })).text).toBe(
    "Hall",
  );
  expect(answerIn(draftOf({ ...rooms, onlyOptions: true }, known))).toEqual({
    chosen: ["a"],
    text: "",
  });
});

test("only what is answered is sent", () => {
  const drafts = {
    room: withOwn(room, draftOf(room)),
    rooms: withWords(rooms, draftOf(rooms), "Hall"),
  };
  expect(answersIn([room, rooms], drafts)).toEqual({
    rooms: { chosen: [], text: "Hall" },
  });
});

test("the summary says the answer in the order of the options", () => {
  expect(
    answerWords(rooms, { chosen: ["b", "a"], text: " Hall\nor garden " }),
  ).toEqual(["Room A", "Room B", "Hall\nor garden"]);
  expect(answerWords(rooms, { chosen: ["b"], text: "" })).toEqual(["Room B"]);
});

test("goes on to the summary, and back there from a question opened in it", () => {
  const walk = { at: 1, fromSummary: false };
  expect(placeAfter(walk, 3).at).toBe(2);
  expect(placeBefore(walk, 3).at).toBe(0);
  expect(placeAfter({ at: 2, fromSummary: false }, 3).at).toBe(3);
  expect(placeAfter({ at: 0, fromSummary: true }, 3).at).toBe(3);
  expect(placeBefore({ at: 0, fromSummary: true }, 3).at).toBe(3);
});
