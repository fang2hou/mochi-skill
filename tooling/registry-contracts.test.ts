import { expect, test } from "bun:test";
import {
  contractProblems,
  importsOf,
  layerOrder,
  needsClientDirective,
  sceneProblems,
} from "./registry-contracts";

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

test("a hover that a finger would leave behind and a control without its touch class are named", () => {
  const code = 'import "./a.css";\nconst a = `ui-a ${pressClass}`;';
  const sheet = (rules: string) =>
    contractProblems(
      new Map([
        ["a.tsx", code],
        ["a.css", `${layerOrder}\n${rules}`],
      ]),
    );
  expect(
    sheet(
      "@media (hover: hover) { .ui-a:hover { top: 0; } } .ui-a { cursor: pointer; }",
    ),
  ).toEqual([]);
  expect(sheet(".ui-a:hover { top: 0; }")).toHaveLength(1);
  expect(sheet(".ui-b { cursor: pointer; }")).toHaveLength(1);
});

test("an ink that changes with the state of its control is named", () => {
  const sheet = (rules: string) =>
    contractProblems(
      new Map([
        ["a.tsx", 'import "./a.css";'],
        ["a.css", `${layerOrder}\n${rules}`],
      ]),
    );
  expect(
    sheet(
      ".ui-a { --press-ink: currentColor; } .ui-a:active { --press-shade: 8%; }",
    ),
  ).toEqual([]);
  expect(sheet(".ui-a:active { --press-ink: currentColor; }")).toHaveLength(1);
});

test("content that waits until its place is empty is named", () => {
  const sheet = (rules: string) =>
    contractProblems(new Map([["a.css", `${layerOrder}\n${rules}`]]));
  const third = "calc(var(--duration-screen) / 3)";
  expect(
    sheet(
      ".ui-a { transition: opacity var(--duration-screen) var(--ease), translate 1s var(--ease); } .ui-b { transition: opacity var(--fade-in) 400ms; }",
    ),
  ).toEqual([]);
  expect(
    sheet(`.ui-a { transition: opacity ${third} var(--ease) ${third}; }`),
  ).toHaveLength(1);
  expect(
    sheet(`.ui-a { animation: ui-in 240ms var(--ease) ${third} backwards; }`),
  ).toHaveLength(1);
  expect(
    sheet(".ui-a { transition-delay: var(--duration-fade-in); }"),
  ).toHaveLength(1);
});

test("a line that the content could cover or carry away is named", () => {
  const sheet = (rules: string) =>
    contractProblems(
      new Map([
        ["a.tsx", 'import "./a.css";\nconst a = "ui-a ui-lined";'],
        ["a.css", `${layerOrder}\n${rules}`],
      ]),
    );
  const line = "box-shadow: inset 0 0 0 1px var(--color-border);";
  expect(sheet(`.ui-lined::after { ${line} } .ui-radio { ${line} }`)).toEqual(
    [],
  );
  expect(sheet(`.ui-a { ${line} }`)).toHaveLength(1);
  expect(sheet(".ui-a { overflow-y: auto; }")).toHaveLength(1);
  expect(sheet(".ui-a { overflow: clip; }")).toEqual([]);
});

test("a box in the page that keeps a finished scroll is named", () => {
  const sheet = (rules: string) =>
    contractProblems(new Map([["a.css", `${layerOrder}\n${rules}`]]));
  expect(
    sheet(
      ".ui-a { overscroll-behavior: contain auto; } .ui-a { overscroll-behavior-x: contain; } .ui-dialog { overscroll-behavior: contain; }",
    ),
  ).toEqual([]);
  expect(sheet(".ui-a { overscroll-behavior: contain; }")).toHaveLength(1);
  expect(sheet(".ui-a { overscroll-behavior-y: none; }")).toHaveLength(1);
});

test("a sheet that decides by itself what can be marked is named", () => {
  const sheet = (name: string, rules: string) =>
    contractProblems(new Map([[name, `${layerOrder}\n${rules}`]]));
  const none = "{ -webkit-user-select: none; user-select: none; }";
  expect(sheet("base.css", `.ui-chrome ${none}`)).toEqual([]);
  expect(sheet("a.css", `.ui-a[data-swiping] ${none}`)).toEqual([]);
  expect(sheet("a.css", `.ui-a ${none}`)).toHaveLength(1);
});

test("a scene without a part, a sheet without a scene and a scene that loads a demo are named", () => {
  const parts = new Set(["a", "b"]);
  const problems = (files: Readonly<Record<string, string>>) =>
    sceneProblems(new Map(Object.entries(files)), parts);
  expect(problems({ "a.tsx": 'import "./a.css";', "a.css": "" })).toEqual([]);
  expect(problems({ "c.tsx": "" })).toHaveLength(1);
  expect(problems({ "b.css": "" })).toHaveLength(1);
  expect(problems({ "a.tsx": 'import A from "../demos/a";' })).toHaveLength(1);
});

test("only values from React, Motion and Base UI ask for the client directive", () => {
  expect(needsClientDirective('import { useState } from "react";')).toBe(true);
  expect(
    needsClientDirective('import { type ReactNode, use } from "react";'),
  ).toBe(true);
  expect(
    needsClientDirective('import { Menu } from "@base-ui/react/menu";'),
  ).toBe(true);
  expect(needsClientDirective('import type { Ref } from "react";')).toBe(false);
  expect(needsClientDirective('import { type Ref } from "react";')).toBe(false);
  expect(
    needsClientDirective('import type { LucideIcon } from "lucide-react";'),
  ).toBe(false);
});
