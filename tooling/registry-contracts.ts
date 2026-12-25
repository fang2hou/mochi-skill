export const layerOrder = "@layer theme, base, components, utilities;";

const importPattern =
  /(?:^|\n)\s*(?:import|export)\s[^;]*?from\s*["']([^"']+)["']|(?:^|\n)\s*import\s*["']([^"']+)["']|import\(\s*["']([^"']+)["']\s*\)/g;

export function importsOf(source: string): readonly string[] {
  return [...source.matchAll(importPattern)].map(
    (match) => match[1] ?? match[2] ?? match[3] ?? "",
  );
}

export const clientDirective = '"use client";';

const clientImport =
  /(?:^|\n)import\s+(?!type\s)([^;]*?)\s+from\s*["'](?:react|react-dom|motion\/react|@base-ui\/react\/[^"']+)["']/g;

// Hooks, context and Base UI parts run in the browser only; a type or a namespace of types does not count.
export function needsClientDirective(source: string): boolean {
  return [...source.matchAll(clientImport)].some((match) => {
    const clause = match[1] ?? "";
    const named = /\{([^}]*)\}/.exec(clause)?.[1];
    if (named === undefined) return true;
    const hasDefault = !clause.trimStart().startsWith("{");
    return (
      hasDefault ||
      named
        .split(",")
        .map((each) => each.trim())
        .some((each) => each !== "" && !each.startsWith("type "))
    );
  });
}

const isCode = (name: string) => /\.tsx?$/.test(name);
const isTest = (name: string) => /\.test\.tsx?$/.test(name);

export function resolveSibling(
  specifier: string,
  names: ReadonlySet<string>,
): string | undefined {
  const base = specifier.slice(2);
  return [base, `${base}.tsx`, `${base}.ts`].find((name) => names.has(name));
}

export function contractProblems(
  files: ReadonlyMap<string, string>,
  enforceClientDirective = true,
): readonly string[] {
  const names = new Set(files.keys());
  const problems: string[] = [];
  for (const [name, source] of files) {
    if (name !== name.toLowerCase() || !/^[a-z0-9.-]+$/.test(name))
      problems.push(`${name}: file names are lower-case with hyphens`);
    if (name.endsWith(".css") && !source.startsWith(layerOrder))
      problems.push(`${name}: the first line must be "${layerOrder}"`);
    if (!isCode(name)) continue;
    for (const specifier of importsOf(source)) {
      if (specifier.startsWith("../") || specifier.startsWith("/"))
        problems.push(`${name}: "${specifier}" leaves the folder`);
      if (!specifier.startsWith("./")) continue;
      if (/\.tsx?$/.test(specifier))
        problems.push(`${name}: import "${specifier}" without its extension`);
      else if (resolveSibling(specifier, names) === undefined)
        problems.push(`${name}: "${specifier}" is not in registry/ui`);
    }
    if (
      enforceClientDirective &&
      !isTest(name) &&
      needsClientDirective(source) &&
      !source.startsWith(clientDirective)
    )
      problems.push(
        `${name}: the first line must be ${clientDirective} because it uses hooks, context or Base UI`,
      );
    const sheet = name.replace(/\.tsx?$/, ".css");
    if (
      !isTest(name) &&
      names.has(sheet) &&
      !importsOf(source).includes(`./${sheet}`)
    )
      problems.push(`${name}: must import "./${sheet}" itself`);
  }
  return problems;
}
