import { parseSync } from "vite";

export interface Node {
  readonly type: string;
  readonly start: number;
  readonly end: number;
  readonly [key: string]: unknown;
}

const isNode = (value: unknown): value is Node =>
  typeof value === "object" &&
  value !== null &&
  typeof (value as Partial<Node>).type === "string";

export const nodeOf = (value: unknown): Node | undefined =>
  isNode(value) ? value : undefined;

export const nodesOf = (value: unknown): readonly Node[] =>
  Array.isArray(value) ? value.filter(isNode) : isNode(value) ? [value] : [];

export const nameOf = (value: unknown): string => {
  const node = nodeOf(value);
  if (node === undefined) return "";
  if (node.type === "TSQualifiedName")
    return `${nameOf(node["left"])}.${nameOf(node["right"])}`;
  if (node.type === "Literal") return String(node["value"]);
  return typeof node["name"] === "string" ? node["name"] : "";
};

export function parse(file: string, source: string): readonly Node[] {
  const { program, errors } = parseSync(file, source);
  const [error] = errors;
  if (error !== undefined) throw new Error(`${file}: ${error.message}`);
  return program.body as unknown as readonly Node[];
}

// Goes on into a node unless `visit` answers false.
export function walk(
  node: Node,
  visit: (node: Node, parent: Node | undefined) => boolean | void,
  parent?: Node,
): void {
  if (visit(node, parent) === false) return;
  for (const [key, value] of Object.entries(node)) {
    if (key === "type") continue;
    for (const child of nodesOf(value)) walk(child, visit, node);
  }
}

export const declarationOf = (statement: Node): Node =>
  /^Export(Named|Default)Declaration$/.test(statement.type)
    ? (nodeOf(statement["declaration"]) ?? statement)
    : statement;
