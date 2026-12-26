import { expect, test } from "bun:test";
import { piecesOf } from "./word-joints";

test("a text breaks between its words, never before a particle or a lone letter", () => {
  expect(piecesOf("フローティングパネル", "ja")).toEqual([
    "フローティング",
    "パネル",
  ]);
  expect(piecesOf("エージェントのアイコン", "ja")).toEqual([
    "エージェントの",
    "アイコン",
  ]);
  expect(piecesOf("声の大きさ", "ja")).toEqual(["声の大きさ"]);
});

test("a text breaks after a comma, whatever comes next", () => {
  expect(piecesOf("読み上げも、はじめから", "ja")).toEqual([
    "読み上げも、",
    "はじめから",
  ]);
});

test("a text in Latin letters keeps the breaks it has", () => {
  expect(piecesOf("Segmented control", "en")).toEqual(["Segmented control"]);
});
