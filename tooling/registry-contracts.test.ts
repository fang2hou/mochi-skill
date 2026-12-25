import { expect, test } from "bun:test";
import { contractProblems, importsOf, layerOrder } from "./registry-contracts";

test("imports are found in every form", () => {
  const source = `
import type { A } from "react";
import { b } from "./b";
import "./a.css";
export { c } from "./c";
const d = import("./d");
`;
  expect(importsOf(source)).toEqual(["react", "./b", "./a.css", "./c", "./d"]);
});

test("a folder that keeps the contracts has no problems", () => {
  const files = new Map([
    ["a.tsx", 'import "./a.css";\nimport { b } from "./b";'],
    ["a.css", `${layerOrder}\n`],
    ["b.ts", "export const b = 1;"],
  ]);
  expect(contractProblems(files)).toEqual([]);
});

test("each broken contract is named", () => {
  const files = new Map([
    ["a.tsx", 'import { b } from "./b.ts";\nimport { c } from "./c";'],
    ["a.css", ".a {}"],
    ["b.ts", 'import { x } from "../x";'],
  ]);
  expect(contractProblems(files)).toHaveLength(5);
});
