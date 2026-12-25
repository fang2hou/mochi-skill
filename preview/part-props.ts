import type { PartEntry, PropEntry } from "./src/part-entry";
import {
  declarationOf,
  nameOf,
  nodeOf,
  nodesOf,
  parse,
  walk,
  type Node,
} from "./syntax";

interface Source {
  readonly text: string;
  readonly body: readonly Node[];
}

interface Shape {
  readonly props: ReadonlyMap<string, PropEntry>;
  readonly also: ReadonlySet<string>;
}

interface Place {
  readonly file: string;
  readonly node: Node;
}

const wrappers = new Set(["Readonly", "Styled", "Part", "Partial", "Required"]);
const oneLine = (text: string) =>
  text
    .replace(/\s+/g, " ")
    .replace(/^\| /, "")
    .replace(/([({<]) | ([)}>])(?!=)/g, "$1$2")
    .replace(/,\)/g, ")")
    .trim();

// Reads the props of every exported part from the declarations, without a type checker.
export function partsReader(files: ReadonlyMap<string, string>) {
  const sources = new Map<string, Source>();
  const sourceOf = (file: string): Source | undefined => {
    const text = files.get(file);
    if (text === undefined) return undefined;
    const known = sources.get(file) ?? { text, body: parse(file, text) };
    sources.set(file, known);
    return known;
  };

  const find = (file: string, name: string): Place | undefined => {
    const body = sourceOf(file)?.body ?? [];
    for (const statement of body) {
      const node = declarationOf(statement);
      if (
        /^TS(Interface|TypeAlias)Declaration$/.test(node.type) &&
        nameOf(node["id"]) === name
      )
        return { file, node };
      if (statement.type !== "ImportDeclaration") continue;
      const from = String(nodeOf(statement["source"])?.["value"]);
      if (!from.startsWith("./")) continue;
      const imported = nodesOf(statement["specifiers"]).find(
        (each) => nameOf(each["local"]) === name,
      );
      if (imported === undefined) continue;
      const base = from.slice(2);
      const target = [`${base}.tsx`, `${base}.ts`].find((each) =>
        files.has(each),
      );
      return target === undefined
        ? undefined
        : find(target, nameOf(imported["imported"]));
    }
    return undefined;
  };

  const slice = (file: string, node: Node) =>
    oneLine(files.get(file)!.slice(node.start, node.end));

  const literalNames = (node: Node | undefined): readonly string[] => {
    const found: string[] = [];
    if (node !== undefined)
      walk(node, (each) => {
        if (each.type === "Literal") found.push(String(each["value"]));
      });
    return found;
  };

  // Dialog.Popup for BaseDialog.Popup, by the name under which Base UI has it.
  const elementName = (file: string, node: Node): string => {
    const text = slice(file, node)
      .replace(/^typeof /, "")
      .replace(/^"(.*)"$/, "<$1>")
      .replace(/\.Props$/, "")
      .replace(
        /^HTML(\w+?)Element$/,
        (_, tag: string) => `<${tag.toLowerCase()}>`,
      );
    const [local = "", ...rest] = text.split(".");
    for (const statement of sourceOf(file)?.body ?? []) {
      if (statement.type !== "ImportDeclaration") continue;
      const imported = nodesOf(statement["specifiers"]).find(
        (each) => nameOf(each["local"]) === local,
      );
      if (imported !== undefined)
        return `${
          String(nodeOf(statement["source"])?.["value"]).startsWith("@base-ui/")
            ? "Base UI "
            : ""
        }${[nameOf(imported["imported"]), ...rest].join(".")}`;
    }
    return text;
  };

  // A name that stands for a few literal values says less than the values.
  const typeText = (file: string, node: Node): string => {
    const name =
      node.type === "TSTypeReference" ? nameOf(node["typeName"]) : "";
    const place = name === "" ? undefined : find(file, name);
    const meant = nodeOf(place?.node["typeAnnotation"]);
    const isLiteral = (each: Node) => each.type === "TSLiteralType";
    return place !== undefined &&
      meant?.type === "TSUnionType" &&
      nodesOf(meant["types"]).every(isLiteral)
      ? slice(place.file, meant)
      : slice(file, node);
  };

  const merge = (shapes: readonly Shape[]): Shape => ({
    props: new Map(shapes.flatMap((shape) => [...shape.props])),
    also: new Set(shapes.flatMap((shape) => [...shape.also])),
  });

  const membersOf = (file: string, members: readonly Node[]): Shape => ({
    props: new Map(
      members
        .filter((each) => each.type === "TSPropertySignature")
        .map((each) => {
          const name = nameOf(each["key"]);
          const type = nodeOf(
            nodeOf(each["typeAnnotation"])?.["typeAnnotation"],
          );
          return [
            name,
            {
              name,
              type: type === undefined ? "" : typeText(file, type),
              required: each["optional"] !== true,
            },
          ];
        }),
    ),
    also: new Set(),
  });

  const shapeOf = (file: string, node: Node | undefined): Shape => {
    if (node === undefined) return merge([]);
    if (node.type === "TSTypeLiteral")
      return membersOf(file, nodesOf(node["members"]));
    if (node.type === "TSIntersectionType")
      return merge(nodesOf(node["types"]).map((each) => shapeOf(file, each)));
    if (node.type === "TSParenthesizedType")
      return shapeOf(file, nodeOf(node["typeAnnotation"]));
    if (node.type !== "TSTypeReference" && node.type !== "TSInterfaceHeritage")
      return merge([]);
    const name = nameOf(node["typeName"] ?? node["expression"]).replace(
      /^React\./,
      "",
    );
    const given = nodesOf(nodeOf(node["typeArguments"])?.["params"]);
    if (wrappers.has(name))
      return given[0]?.type === "TSTypeQuery"
        ? { props: new Map(), also: new Set([elementName(file, given[0])]) }
        : shapeOf(file, given[0]);
    if (name === "Omit" || name === "Pick") {
      const whole = shapeOf(file, given[0]);
      const listed = new Set(literalNames(given[1]));
      const keeps = (prop: string) => listed.has(prop) === (name === "Pick");
      const props = new Map([...whole.props].filter(([prop]) => keeps(prop)));
      if (name === "Omit") return { props, also: whole.also };
      const [from] = whole.also;
      for (const prop of listed)
        if (from !== undefined && !props.has(prop))
          props.set(prop, {
            name: prop,
            type: `${from}["${prop}"]`,
            required: false,
          });
      return { props, also: new Set() };
    }
    if (/^(ComponentProps|PartProps|HTMLAttributes)$/.test(name))
      return {
        props: new Map(),
        also: new Set(
          given
            .slice(0, 1)
            .map((each) => elementName(file, each))
            .filter((each) => each !== "T"),
        ),
      };
    const place = find(file, name);
    if (place === undefined && name.endsWith(".Props"))
      return {
        props: new Map(),
        also: new Set([
          elementName(file, nodeOf(node["typeName"] ?? node["expression"])!),
        ]),
      };
    if (place === undefined) return merge([]);
    if (place.node.type === "TSTypeAliasDeclaration")
      return shapeOf(place.file, nodeOf(place.node["typeAnnotation"]));
    return merge([
      ...nodesOf(place.node["extends"]).map((each) =>
        shapeOf(place.file, each),
      ),
      membersOf(place.file, nodesOf(nodeOf(place.node["body"])?.["body"])),
    ]);
  };

  return (file: string): readonly PartEntry[] =>
    (sourceOf(file)?.body ?? []).flatMap((statement): readonly PartEntry[] => {
      const node = declarationOf(statement);
      const constant = nodesOf(node["declarations"])[0];
      const value = nodeOf(constant?.["init"]);
      const name = nameOf((constant ?? node)["id"]);
      if (
        statement.type === "ExportNamedDeclaration" &&
        value?.type === "MemberExpression" &&
        /^[A-Z]/.test(name)
      )
        return [{ name, props: [], also: [elementName(file, value)] }];
      if (
        statement.type !== "ExportNamedDeclaration" ||
        !/^(Function|Class)Declaration$/.test(node.type) ||
        !/^[A-Z]/.test(name)
      )
        return [];
      const parameter = nodesOf(node["params"])[0];
      const shape = shapeOf(
        file,
        node.type === "ClassDeclaration"
          ? nodesOf(nodeOf(node["superTypeArguments"])?.["params"])[0]
          : nodeOf(nodeOf(parameter?.["typeAnnotation"])?.["typeAnnotation"]),
      );
      const defaults = new Map(
        nodesOf(parameter?.["properties"]).flatMap((each) => {
          const value = nodeOf(each["value"]);
          const right = nodeOf(value?.["right"]);
          return value?.type === "AssignmentPattern" && right !== undefined
            ? [[nameOf(each["key"]), slice(file, right)] as const]
            : [];
        }),
      );
      return [
        {
          name,
          props: [...shape.props.values()].map((prop) => {
            const fallback = defaults.get(prop.name);
            return fallback === undefined ? prop : { ...prop, fallback };
          }),
          also: [...shape.also],
        },
      ];
    });
}
