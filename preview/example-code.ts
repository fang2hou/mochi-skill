import { execFile } from "node:child_process";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { basename, dirname, join } from "node:path";
import { promisify } from "node:util";
import type { Plugin } from "vite";
import type { RegistryItem } from "../tooling/registry-items";
import { missingParts } from "./missing-parts";
import {
  declared,
  dedent,
  edited,
  importLines,
  initOf,
  isCallOf,
  type Language,
  languages,
  lineStartOf,
  names,
  textEdits,
  textsOf,
  type Edit,
} from "./source-text";
import {
  declarationOf,
  nameOf,
  nodeOf,
  nodesOf,
  parse,
  walk,
  type Node,
} from "./syntax";

const variantsInCode = `<div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>`;

export interface ExampleSource {
  // Names the example in the address and the file its code is to be kept in.
  readonly id: string;
  // Right behind the name of the element, where the build adds what it has found out.
  readonly at: number;
  readonly code: Readonly<Record<Language, string>>;
}

const kebab = (name: string) =>
  name
    .replace(/(?<=[a-z\d])(?=[A-Z])|(?<=[A-Z])(?=[A-Z][a-z])/g, "-")
    .toLowerCase();

const attributeOf = (opening: Node, name: string) =>
  nodesOf(opening["attributes"]).find((each) => nameOf(each["name"]) === name);

const isTextsHook = (node: Node) =>
  node.type === "VariableDeclaration" && isCallOf(initOf(node), "useTexts");

// The hook for the texts goes, and what sets the variants side by side on the page becomes a plain row.
function frameEdits(root: Node): readonly Edit[] {
  const edits: Edit[] = [];
  walk(root, (node) => {
    if (isTextsHook(node)) {
      edits.push({ start: node.start, end: node.end, text: "" });
      return false;
    }
    if (
      (node.type === "JSXOpeningElement" ||
        node.type === "JSXClosingElement") &&
      nameOf(node["name"]) === "Variants"
    )
      edits.push({
        start: node.start,
        end: node.end,
        text: node.type === "JSXOpeningElement" ? variantsInCode : "</div>",
      });
    return undefined;
  });
  return edits;
}

// What a reader could not have: the classes and helpers of this preview.
function strangers(
  root: Node,
  fromPreview: ReadonlySet<string>,
): readonly string[] {
  const found = new Set<string>();
  walk(root, (node) => {
    if (isTextsHook(node)) return false;
    if (node.type === "Literal" && /(^|\s)pv-/.test(String(node["value"])))
      found.add(String(node["value"]));
    return undefined;
  });
  for (const name of names(root))
    if (fromPreview.has(name) && name !== "useTexts" && name !== "Variants")
      found.add(name);
  return [...found];
}

const run = promisify(execFile);

async function formatted(
  codes: ReadonlyMap<string, string>,
): Promise<ReadonlyMap<string, string>> {
  const folder = await mkdtemp(join(tmpdir(), "examples-"));
  try {
    await Promise.all(
      [...codes].map(async ([path, code]) => {
        await mkdir(dirname(join(folder, path)), { recursive: true });
        await writeFile(join(folder, path), code);
      }),
    );
    await run("bun", ["fmt", folder], { cwd: folder });
    return new Map(
      await Promise.all(
        [...codes.keys()].map(
          async (path) =>
            [
              path,
              (await readFile(join(folder, path), "utf8")).trimEnd(),
            ] as const,
        ),
      ),
    );
  } finally {
    await rm(folder, { recursive: true, force: true });
  }
}

// The component each `<Example of={…}>` shows, with all it needs from its file and the texts written out.
export async function examplesOf(
  file: string,
  source: string,
): Promise<readonly ExampleSource[]> {
  const statements = parse(file, source);
  const elements: Node[] = [];
  for (const statement of statements)
    walk(statement, (node) => {
      if (
        node.type === "JSXOpeningElement" &&
        nameOf(node["name"]) === "Example"
      )
        elements.push(node);
    });
  if (elements.length === 0) return [];

  const texts = await textsOf(file, source, statements);
  const imports = statements.filter(
    (each) => each.type === "ImportDeclaration",
  );
  const fromPreview = new Set(
    imports
      .filter((each) =>
        String(nodeOf(each["source"])?.["value"]).startsWith("../src/"),
      )
      .flatMap((each) => nodesOf(each["specifiers"]))
      .map((each) => nameOf(each["local"])),
  );
  const own = statements.filter(
    (each) =>
      each.type !== "ImportDeclaration" &&
      each.type !== "ExportDefaultDeclaration" &&
      !declared(each).includes("meta") &&
      !isCallOf(initOf(each), "defineTexts"),
  );

  const codes = new Map<string, string>();
  const found = elements.map((element) => {
    const holder = nodeOf(attributeOf(element, "of")?.["value"]);
    const name = nameOf(holder?.["expression"]);
    const fail = (reason: string): never => {
      throw new Error(`${file}: the example ${name || "?"} ${reason}`);
    };
    const component = own.find(
      (each) =>
        declarationOf(each).type === "FunctionDeclaration" &&
        declared(each).includes(name),
    );
    if (component === undefined)
      return fail("has to be a function of this file, given as `of={Name}`");

    const picked = new Set([component]);
    const used = new Set(names(component));
    for (let before = 0; before !== picked.size;) {
      before = picked.size;
      for (const each of own) {
        if (picked.has(each) || !declared(each).some((one) => used.has(one)))
          continue;
        picked.add(each);
        for (const one of names(each)) used.add(one);
      }
    }
    for (const each of picked) {
      const [stranger] = strangers(each, fromPreview);
      if (stranger !== undefined)
        fail(`uses \`${stranger}\`, which only this preview has`);
    }

    const id = kebab(name);
    for (const language of languages) {
      const parts = own
        .filter((each) => picked.has(each))
        .map((each) => {
          const text = dedent(
            edited(
              source,
              { start: lineStartOf(source, each.start), end: each.end },
              [
                ...frameEdits(each),
                ...textEdits(each, texts[language], source),
              ],
            ),
          );
          return each === component && each.type === "FunctionDeclaration"
            ? `export ${text}`
            : text;
        });
      const code = [importLines(imports, used).join("\n"), ...parts].join(
        "\n\n",
      );
      const path = `${language}/${id}.tsx`;
      if (codes.has(path)) fail("stands on the page twice");
      for (const statement of parse(path, code))
        if (names(statement).has("t"))
          fail("uses its texts in a way that cannot be written out");
      codes.set(path, code);
    }
    return { id, at: nodeOf(element["name"])!.end };
  });

  const written = await formatted(codes);
  return found.map(({ id, at }) => ({
    id,
    at,
    code: Object.fromEntries(
      languages.map((language) => [
        language,
        written.get(`${language}/${id}.tsx`)!,
      ]),
    ) as Record<Language, string>,
  }));
}

// Gives every Example its name in the address, its code in each language and the parts it needs besides those of the page.
export async function withExampleCode(
  file: string,
  source: string,
  items: readonly RegistryItem[],
): Promise<string> {
  let result = source;
  const examples = await examplesOf(file, source);
  for (const { id, at, code } of examples.toSorted((a, b) => b.at - a.at)) {
    const needs = missingParts(code.en, basename(file, ".tsx"), items);
    result = `${result.slice(0, at)} id="${id}" code={${JSON.stringify(code)}} needs={${JSON.stringify(needs)}}${result.slice(at)}`;
  }
  return result;
}

export function exampleCode(
  demoFolder: string,
  registryItems: () => readonly RegistryItem[],
): Plugin {
  let items: readonly RegistryItem[] | undefined;
  return {
    name: "example-code",
    enforce: "pre",
    watchChange() {
      items = undefined;
    },
    transform: (source, id) =>
      id.startsWith(demoFolder) &&
      basename(id).endsWith(".tsx") &&
      source.includes("<Example ")
        ? withExampleCode(id, source, (items ??= registryItems())).then(
            (code) => ({ code, map: null }),
          )
        : undefined,
  };
}
