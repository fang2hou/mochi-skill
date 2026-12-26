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

interface Rule {
  readonly selector: string;
  readonly around: readonly string[];
  readonly body: string;
}

export function rulesOf(sheet: string): readonly Rule[] {
  const css = sheet.replace(/\/\*[\s\S]*?\*\//g, "");
  const rules: Rule[] = [];
  const open: { readonly selector: string; readonly from: number }[] = [];
  let start = 0;
  for (const { 0: mark, index } of css.matchAll(/[{};]/g)) {
    if (mark === "{")
      open.push({ selector: css.slice(start, index).trim(), from: index + 1 });
    if (mark === "}") {
      const rule = open.pop();
      if (rule !== undefined)
        rules.push({
          selector: rule.selector,
          around: open.map(({ selector }) => selector),
          body: css.slice(rule.from, index),
        });
    }
    start = index + 1;
  }
  return rules;
}

// A finger leaves `:hover` behind on what it has tapped.
const hoversAnywhere = ({ selector, around }: Rule) =>
  selector.includes(":hover") && !around.includes("@media (hover: hover)");

// Ink and shade fade at the same time, so an ink that changes with them passes through a third colour.
const changesInk = ({ selector, body }: Rule) =>
  /:hover|:active|\[data-held/.test(selector) && /--press-ink\s*:/.test(body);

// How far from the name of a class the others of the same element are looked for.
const nearby = 120;

// The sheet of a control and its code together say that the browser's own answer to a finger is off.
function lacksTouch(rule: Rule, code: readonly string[]): readonly string[] {
  if (!/cursor:\s*pointer/.test(rule.body)) return [];
  if (rule.body.includes("-webkit-tap-highlight-color")) return [];
  const names = rule.selector
    .split(",")
    .map((each) => /\.(ui-[\w-]+)[^.\s>+~]*$/.exec(each.trim())?.[1] ?? "");
  return names.filter(
    (name) =>
      name !== "" &&
      !code.some((source) =>
        [...source.matchAll(new RegExp(`(?<![\\w-])${name}(?![\\w-])`, "g"))]
          .map(({ index }) =>
            source.slice(Math.max(index - nearby, 0), index + nearby),
          )
          .some((around) => /pressClass|ui-press|ui-touch/.test(around)),
      ),
  );
}

const insetLine = /box-shadow:[^;]*\binset 0 0 0 /;

// Small controls with nothing in them that could reach their line.
const bareControls =
  /\.ui-(?:check-box|radio|slider__thumb|toggle|toolbar__(?:button|input))(?![\w-])/;

// An inset shadow lies under the content, and a line laid over a box that scrolls itself goes away with it.
function lineProblem(rule: Rule, code: readonly string[]): string | undefined {
  if (rule.selector.startsWith("@")) return undefined;
  const drawsLine = rule.selector.endsWith(".ui-lined::after");
  if (
    insetLine.test(rule.body) &&
    !drawsLine &&
    !bareControls.test(rule.selector)
  )
    return "draws its line under its content; use the class ui-lined";
  if (!/overflow(?:-[xy])?:[^;]*\b(?:auto|scroll)\b/.test(rule.body)) return;
  const name = /\.(ui-[\w-]+)[^.\s>+~]*$/.exec(rule.selector)?.[1];
  return name !== undefined &&
    code.some((source) =>
      new RegExp(`["\`\\s]${name} (?:[\\w-]+ )*ui-lined\\b`).test(source),
    )
    ? "scrolls itself; its line must be a border, not ui-lined"
    : undefined;
}

// The layers that cover the page. The page behind them stands still.
const covers =
  /\.ui-(?:dialog|drawer__body|menu|option-scroll|popover|preview-card)(?![\w-])/;

function holdsScroll({ selector, body }: Rule): boolean {
  if (selector.startsWith("@") || covers.test(selector)) return false;
  return [
    ...body.matchAll(
      /overscroll-behavior(-y|-block)?:\s*(\S+?)(?:\s+(\S+?))?;/g,
    ),
  ].some(([, , first = "", second = first]) => /contain|none/.test(second));
}

// Content that waits for the one before it to be gone leaves its place empty in between, and that is seen as a flash.
// Two times in one part of a transition or an animation are a duration and a delay. A hint that waits for the pointer to
// rest takes nobody's place and names its delay in plain milliseconds.
const time = /var\(--(?:duration|fade)-[\w-]+\)|(?<![\w.])\d*\.?\d+m?s\b/;

function partsOf(value: string): readonly string[] {
  const parts = [""];
  let depth = 0;
  for (const char of value) {
    if (char === "(") depth++;
    if (char === ")") depth--;
    if (depth === 0 && /[,\s]/.test(char)) parts.push(char === "," ? "," : "");
    else parts[parts.length - 1] += char;
  }
  return parts;
}

function waitsForEmptiness({ body }: Rule): boolean {
  for (const [, property = "", value = ""] of body.matchAll(
    /(?:^|[\s;])(transition|animation):\s*([^;]+);/g,
  )) {
    const list: string[][] = [[]];
    for (const part of partsOf(value))
      if (part.startsWith(",")) list.push([part.slice(1)]);
      else list.at(-1)?.push(part);
    for (const parts of list) {
      if (property === "transition" && !parts.includes("opacity")) continue;
      const times = parts.filter((part) => time.test(part));
      const delay = times[1];
      if (delay?.includes("var(--")) return true;
    }
  }
  return /(?:transition|animation)-delay:[^;]*var\(--duration-(?:screen|fade|pop)/.test(
    body,
  );
}

// What can be marked is decided by the classes in `base.css` alone. A state in which something is dragged may say it too.
const decidesMarking = ({ selector, body }: Rule) =>
  !selector.startsWith("@") &&
  !selector.includes("[data-swiping]") &&
  /(?:^|[\s;-])(?:user-select|touch-callout)\s*:/.test(body);

const isCode = (name: string) => /\.tsx?$/.test(name);
const isTest = (name: string) => /\.test\.tsx?$/.test(name);

export function resolveSibling(
  specifier: string,
  names: ReadonlySet<string>,
): string | undefined {
  const base = specifier.slice(2);
  return [base, `${base}.tsx`, `${base}.ts`].find((name) => names.has(name));
}

// The scenes of the opening page: each belongs to a part with a demo and leaves the page of its examples alone, which
// would be loaded with it.
export function sceneProblems(
  files: ReadonlyMap<string, string>,
  parts: ReadonlySet<string>,
): readonly string[] {
  return [...files].flatMap(([file, source]) => {
    const name = file.replace(/\.(?:tsx|css)$/, "");
    const problems: string[] = [];
    if (!parts.has(name))
      problems.push(`preview/scenes/${file}: there is no part ${name}`);
    else if (!files.has(`${name}.tsx`))
      problems.push(`preview/scenes/${file}: there is no scene ${name}.tsx`);
    if (importsOf(source).some((path) => path.includes("/demos/")))
      problems.push(`preview/scenes/${file}: a scene never loads a demo`);
    return problems;
  });
}

export function contractProblems(
  files: ReadonlyMap<string, string>,
): readonly string[] {
  const names = new Set(files.keys());
  const problems: string[] = [];
  const code = [...files].flatMap(([name, source]) =>
    isCode(name) ? source : [],
  );
  for (const [name, source] of files) {
    if (name !== name.toLowerCase() || !/^[a-z0-9.-]+$/.test(name))
      problems.push(`${name}: file names are lower-case with hyphens`);
    if (name.endsWith(".css") && !source.startsWith(layerOrder))
      problems.push(`${name}: the first line must be "${layerOrder}"`);
    if (name.endsWith(".css"))
      for (const rule of rulesOf(source)) {
        if (hoversAnywhere(rule))
          problems.push(
            `${name}: "${rule.selector}" must stand in @media (hover: hover)`,
          );
        if (waitsForEmptiness(rule))
          problems.push(
            `${name}: "${rule.selector}" waits until its place is empty; let the old and the new overlap`,
          );
        if (name !== "base.css" && decidesMarking(rule))
          problems.push(
            `${name}: "${rule.selector}" must leave what can be marked to ui-chrome, ui-word and ui-content`,
          );
        if (changesInk(rule))
          problems.push(
            `${name}: "${rule.selector}" must leave --press-ink to the tone`,
          );
        if (holdsScroll(rule))
          problems.push(
            `${name}: "${rule.selector}" must hand a finished scroll on to the page`,
          );
        const line = lineProblem(rule, code);
        if (line !== undefined)
          problems.push(`${name}: "${rule.selector}" ${line}`);
        for (const each of lacksTouch(rule, code))
          problems.push(
            `${name}: .${each} can be pressed and needs pressClass or "ui-touch" beside it`,
          );
      }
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
