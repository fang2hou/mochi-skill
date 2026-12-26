import type { Plugin } from "vite";
import {
  declared,
  dedent,
  edited,
  importLines,
  initOf,
  isCallOf,
  languages,
  names,
  textEdits,
  textsOf,
  type Edit,
} from "./source-text";
import { nameOf, nodeOf, nodesOf, parse, walk, type Node } from "./syntax";

const frameParts = new Set(["DemoRow", "DemoCompare", "DemoDo", "DemoDont"]);

// What belongs to the page and not to the sample: its rows, its classes, its hook for the texts.
function frameEdits(root: Node, source: string): readonly Edit[] {
  const edits: Edit[] = [];
  walk(root, (node, parent) => {
    if (node.type === "JSXAttribute" && nameOf(node["name"]) === "className") {
      const value = nodeOf(node["value"]);
      if (
        value?.type === "Literal" &&
        String(value["value"]).startsWith("pv-")
      ) {
        const before = /\s*$/.exec(source.slice(0, node.start))![0].length;
        edits.push({ start: node.start - before, end: node.end, text: "" });
      }
    }
    if (
      node.type === "VariableDeclaration" &&
      isCallOf(initOf(node), "useTexts")
    ) {
      edits.push({ start: node.start, end: node.end, text: "" });
      return false;
    }
    if (node.type !== "JSXElement") return;
    const opening = nodeOf(node["openingElement"]);
    const closing = nodeOf(node["closingElement"]);
    if (
      opening === undefined ||
      closing === undefined ||
      !frameParts.has(nameOf(opening["name"]))
    )
      return;
    if (parent?.type === "JSXElement" || parent?.type === "JSXFragment") {
      edits.push({ start: opening.start, end: opening.end, text: "" });
      edits.push({ start: closing.start, end: closing.end, text: "" });
      return;
    }
    const keyed = nodesOf(opening["attributes"]).find(
      (each) => nameOf(each["name"]) === "key",
    );
    const attribute =
      keyed === undefined ? "" : ` ${source.slice(keyed.start, keyed.end)}`;
    edits.push({
      start: opening.start,
      end: opening.end,
      text: `<div${attribute}>`,
    });
    edits.push({ start: closing.start, end: closing.end, text: "</div>" });
  });
  return edits;
}

// Gives every DemoSection the source of what it shows, with the texts of each language written out.
export async function withSampleCode(
  file: string,
  source: string,
): Promise<string> {
  const statements = parse(file, source);
  const imports = statements.filter(
    (each) => each.type === "ImportDeclaration",
  );
  const texts = await textsOf(file, source, statements);
  const page = statements.find(
    (each) => each.type === "ExportDefaultDeclaration",
  );
  const helpers = statements.filter(
    (each) =>
      each !== page &&
      each.type !== "ImportDeclaration" &&
      !declared(each).includes("meta") &&
      !isCallOf(initOf(each), "defineTexts"),
  );
  const inserts: { readonly at: number; readonly text: string }[] = [];

  const visit = (node: Node, scope: readonly Node[]) => {
    const block = nodeOf(node["body"]);
    const inside =
      /Function/.test(node.type) && block?.type === "BlockStatement"
        ? nodesOf(block["body"]).filter(
            (each) =>
              each.type !== "ReturnStatement" &&
              !isCallOf(initOf(each), "useTexts"),
          )
        : [];
    const visible = [...scope, ...inside];
    const opening = nodeOf(node["openingElement"]);
    const closing = nodeOf(node["closingElement"]);
    if (
      opening !== undefined &&
      closing !== undefined &&
      nameOf(opening["name"]) === "DemoSection"
    ) {
      const range = { start: opening.end, end: closing.start };
      const used = new Set(
        nodesOf(node["children"]).flatMap((each) => [...names(each)]),
      );
      const picked = new Set<Node>();
      for (let before = -1; before !== picked.size;) {
        before = picked.size;
        for (const each of [...helpers, ...visible]) {
          const wanted =
            declared(each).some((name) => used.has(name)) ||
            (each.type === "ExpressionStatement" &&
              visible.includes(each) &&
              [...names(each)].some((name) =>
                visible.some(
                  (other) =>
                    picked.has(other) && declared(other).includes(name),
                ),
              ));
          if (!wanted || picked.has(each)) continue;
          picked.add(each);
          for (const name of names(each)) used.add(name);
        }
      }
      const code = Object.fromEntries(
        languages.map((language) => {
          const write = (
            root: Node,
            span: { readonly start: number; readonly end: number },
          ) =>
            dedent(
              edited(source, span, [
                ...frameEdits(root, source),
                ...textEdits(root, texts[language]),
              ]),
            );
          const lineStart = (each: Node) => ({
            start: source.lastIndexOf("\n", each.start) + 1,
            end: each.end,
          });
          const chosen = (from: readonly Node[]) =>
            from
              .filter((each) => picked.has(each))
              .map((each) => write(each, lineStart(each)));
          return [
            language,
            [
              importLines(imports, used).join("\n"),
              ...chosen(helpers),
              chosen(visible).join("\n"),
              write(node, range),
            ]
              .filter((part) => part !== "")
              .join("\n\n"),
          ];
        }),
      );
      inserts.push({
        at: opening.end - 1,
        text: ` code={${JSON.stringify(code)}}`,
      });
      return;
    }
    for (const [name, value] of Object.entries(node)) {
      if (name === "type") continue;
      for (const child of nodesOf(value)) visit(child, visible);
    }
  };
  for (const statement of statements) visit(statement, []);
  let result = source;
  for (const { at, text } of inserts.sort((a, b) => b.at - a.at))
    result = result.slice(0, at) + text + result.slice(at);
  return result;
}

export function sampleCode(demoFolder: string): Plugin {
  return {
    name: "sample-code",
    enforce: "pre",
    transform: (source, id) =>
      id.startsWith(demoFolder) && id.endsWith(".tsx")
        ? withSampleCode(id, source).then((code) => ({ code, map: null }))
        : undefined,
  };
}
