import { transformWithOxc, type Plugin } from "vite";
import {
  declarationOf,
  nameOf,
  nodeOf,
  nodesOf,
  parse,
  walk,
  type Node,
} from "./syntax";

const languages = ["ja", "zh", "en"] as const;
const frameParts = new Set(["DemoRow", "DemoCompare", "DemoDo", "DemoDont"]);
const uiFolder = "../../registry/ui/";

interface Edit {
  readonly start: number;
  readonly end: number;
  readonly text: string;
}

const key = (name: string) =>
  /^[A-Za-z_$][\w$]*$/.test(name) ? name : JSON.stringify(name);

function literal(value: unknown, indent = ""): string {
  if (typeof value !== "object" || value === null)
    return typeof value === "function"
      ? value.toString()
      : JSON.stringify(value);
  const inner = `${indent}  `;
  const isList = Array.isArray(value);
  const parts = isList
    ? value.map((each) => literal(each, inner))
    : Object.entries(value).map(
        ([name, each]) => `${key(name)}: ${literal(each, inner)}`,
      );
  const [open, close] = isList ? ["[", "]"] : ["{ ", " }"];
  const line = `${open}${parts.join(", ")}${close}`;
  if (line.length + indent.length <= 72 && !line.includes("\n")) return line;
  const [first, last] = isList ? ["[", "]"] : ["{", "}"];
  return `${first}\n${parts.map((part) => `${inner}${part},\n`).join("")}${indent}${last}`;
}

function dedent(text: string): string {
  const lines = text.replace(/^(?:[ \t]*\n)+|\s+$/g, "").split("\n");
  const depth = Math.min(
    ...lines
      .filter((line) => line.trim() !== "")
      .map((line) => /^ */.exec(line)![0].length),
  );
  return lines
    .map((line) => line.slice(depth))
    .filter(
      (line, index) =>
        line.trim() !== "" || !/^$|[({]$/.test(lines[index - 1]?.trim() ?? ""),
    )
    .join("\n");
}

function names(node: Node): ReadonlySet<string> {
  const found = new Set<string>();
  walk(node, (each, parent) => {
    if (each.type !== "Identifier" && each.type !== "JSXIdentifier") return;
    const isOnlyAName =
      parent?.type === "JSXAttribute" ||
      (parent?.type === "MemberExpression" &&
        parent["property"] === each &&
        parent["computed"] !== true) ||
      (parent?.type === "Property" &&
        parent["key"] === each &&
        parent["shorthand"] !== true);
    if (!isOnlyAName) found.add(nameOf(each));
  });
  return found;
}

function declared(statement: Node): readonly string[] {
  const node = declarationOf(statement);
  if (node.type !== "VariableDeclaration") return [nameOf(node["id"])];
  return nodesOf(node["declarations"]).flatMap((each) => {
    const target = nodeOf(each["id"]);
    return target === undefined ? [] : [...names(target)];
  });
}

const isCallOf = (node: Node | undefined, name: string) =>
  node?.type === "CallExpression" && nameOf(node["callee"]) === name;

const initOf = (statement: Node) =>
  nodeOf(nodesOf(declarationOf(statement)["declarations"])[0]?.["init"]);

interface Resolved {
  readonly node: Node;
  readonly value: unknown;
}

// Follows `t.rows[0].title` as far as it is known before the page runs.
function resolve(chain: readonly Node[], texts: unknown): Resolved | undefined {
  let result: Resolved | undefined;
  let value = texts;
  for (const node of chain) {
    if (node.type === "CallExpression") {
      const given = nodesOf(node["arguments"]);
      if (
        typeof value !== "function" ||
        given.some((each) => each.type !== "Literal")
      )
        break;
      value = (value as (...args: unknown[]) => unknown)(
        ...given.map((each) => each["value"]),
      );
    } else {
      const property = nodeOf(node["property"]);
      if (node["computed"] === true && property?.type !== "Literal") break;
      value = (value as Record<string, unknown> | undefined)?.[
        nameOf(property)
      ];
    }
    if (value === undefined) break;
    result = { node, value };
  }
  return result;
}

function textEdits(root: Node, texts: unknown): readonly Edit[] {
  const edits: Edit[] = [];
  const visit = (node: Node, above: readonly Node[]) => {
    if (node.type === "Identifier" && nameOf(node) === "t") {
      const chain: Node[] = [];
      let inner = node;
      for (const outer of above) {
        const follows =
          (outer.type === "MemberExpression" && outer["object"] === inner) ||
          (outer.type === "CallExpression" && outer["callee"] === inner);
        if (!follows) break;
        chain.push(outer);
        inner = outer;
      }
      const found = resolve(chain, texts);
      if (found === undefined) return;
      const parent = above[above.indexOf(found.node) + 1];
      const holder = above[above.indexOf(found.node) + 2];
      const { value } = found;
      if (
        typeof value === "string" &&
        parent?.type === "JSXExpressionContainer"
      ) {
        const isAttribute = holder?.type === "JSXAttribute";
        const isPlain = isAttribute
          ? !/["\\\n]/.test(value)
          : !/[{}<>\n]|^\s|\s$/.test(value);
        if (isPlain) {
          edits.push({
            start: parent.start,
            end: parent.end,
            text: isAttribute ? `"${value}"` : value,
          });
          return;
        }
      }
      edits.push({
        start: found.node.start,
        end: found.node.end,
        text: literal(found.value),
      });
      return;
    }
    for (const [name, value] of Object.entries(node)) {
      if (name === "type") continue;
      for (const child of nodesOf(value)) visit(child, [node, ...above]);
    }
  };
  visit(root, []);
  return edits;
}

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

function edited(
  source: string,
  range: { readonly start: number; readonly end: number },
  edits: readonly Edit[],
): string {
  let text = "";
  let from = range.start;
  for (const edit of [...edits].sort((a, b) => a.start - b.start)) {
    if (edit.start < from || edit.end > range.end) continue;
    text += source.slice(from, edit.start) + edit.text;
    from = edit.end;
  }
  return text + source.slice(from, range.end);
}

function importLines(
  imports: readonly Node[],
  used: ReadonlySet<string>,
): readonly string[] {
  return imports.flatMap((statement) => {
    const from = String(nodeOf(statement["source"])?.["value"]);
    if (from.startsWith("../src/") || from.endsWith(".css")) return [];
    const wanted = nodesOf(statement["specifiers"]).filter((each) =>
      used.has(nameOf(each["local"])),
    );
    if (wanted.length === 0) return [];
    const inBraces = wanted
      .filter((each) => each.type === "ImportSpecifier")
      .map((each) => {
        const isType =
          each["importKind"] === "type" || statement["importKind"] === "type";
        const [imported, local] = [
          nameOf(each["imported"]),
          nameOf(each["local"]),
        ];
        return `${isType ? "type " : ""}${imported === local ? local : `${imported} as ${local}`}`;
      });
    const whole = wanted
      .filter((each) => each.type !== "ImportSpecifier")
      .map((each) =>
        each.type === "ImportNamespaceSpecifier"
          ? `* as ${nameOf(each["local"])}`
          : nameOf(each["local"]),
      );
    const target = from.replace(uiFolder, "./ui/");
    const short = `{ ${inBraces.join(", ")} }`;
    const braces =
      inBraces.length === 0
        ? []
        : [
            short.length + target.length > 60
              ? `{\n${inBraces.map((each) => `  ${each},\n`).join("")}}`
              : short,
          ];
    return [`import ${[...whole, ...braces].join(", ")} from "${target}";`];
  });
}

async function textsOf(
  file: string,
  source: string,
  statements: readonly Node[],
): Promise<Readonly<Record<string, unknown>>> {
  for (const statement of statements) {
    const call = initOf(statement);
    const given = isCallOf(call, "defineTexts")
      ? nodesOf(call?.["arguments"])[0]
      : undefined;
    if (given === undefined) continue;
    const { code } = await transformWithOxc(
      `export default (${source.slice(given.start, given.end)});`,
      file.replace(/\.tsx$/, ".texts.ts"),
    );
    const module = (await import(
      `data:text/javascript,${encodeURIComponent(code)}`
    )) as { readonly default: Readonly<Record<string, unknown>> };
    return module.default;
  }
  return {};
}

// The source as if it had been written in one language only.
export async function withTextsWritten(
  file: string,
  source: string,
  language: (typeof languages)[number],
): Promise<string> {
  const statements = parse(file, source);
  const texts = await textsOf(file, source, statements);
  return edited(
    source,
    { start: 0, end: source.length },
    statements.flatMap((each) => textEdits(each, texts[language])),
  );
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
