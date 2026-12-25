import { expect, test } from "bun:test";
import { fileTreeOf, linesOf, type TreeNode } from "./file-tree";

const outline = (nodes: readonly TreeNode[]): readonly unknown[] =>
  nodes.map((node) =>
    node.kind === "file" ? node.name : [node.name, outline(node.children)],
  );

test("puts files into their folders, folders first", () => {
  const files = ["README.md", "src/app.ts", "src/pages/home.ts", "src/b.ts"];
  expect(outline(fileTreeOf(files.map((path) => ({ path }))))).toEqual([
    ["src", [["pages", ["home.ts"]], "app.ts", "b.ts"]],
    "README.md",
  ]);
});

test("folders that hold only one another share a line", () => {
  const [folder] = fileTreeOf([
    { path: "docs/sales/2026/report.md" },
    { path: "docs/sales/2026/table.csv" },
  ]);
  expect(folder).toMatchObject({
    name: "docs/sales/2026",
    path: "docs/sales/2026",
  });
});

test("adds up the lines", () => {
  expect(
    linesOf([
      { path: "a", added: 3 },
      { path: "b", added: 2, removed: 7 },
    ]),
  ).toEqual({ added: 5, removed: 7 });
});
