// Reports the breaches of the design that can be seen in source.
//   bun review.ts <folder or file>… [--copies [folder of the parts]]
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { basename, dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const repository = "fang2hou/mochi-skill";
const partsFolder = "registry/ui";

export interface Finding {
  readonly file: string;
  readonly line: number;
  readonly rule: string;
  readonly found: string;
  readonly instead: string;
}

type Report = (
  at: number,
  rule: string,
  found: string,
  instead: string,
) => void;

const blank = (text: string) => text.replace(/[^\n]/g, " ");

// Comments become spaces of the same length, so places in the text stay true.
export function withoutComments(source: string, css: boolean): string {
  const pattern = css
    ? /"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|\/\*[\s\S]*?\*\//g
    : /"(?:\\.|[^"\\\n])*"|`(?:\\.|[^`\\])*`|\/\*[\s\S]*?\*\/|(?<=^|[\s;,{}()])\/\/.*/gm;
  return source.replace(pattern, (match) =>
    match.startsWith("/") ? blank(match) : match,
  );
}

const colourValue =
  /#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\b|\b(?:rgba?|hsla?|hwb|oklch|oklab|lab|lch)\(\s*[\d.]/i;
const colourName =
  /(?<![\w-])(?:white|black|gr[ae]y|red|blue|green|yellow|orange|gold|purple|pink|silver)(?![\w-])/i;
const colourProperty =
  /^(?:color|background(?:-color|-image)?|border(?:-(?:top|right|bottom|left|block|inline))?(?:-(?:start|end))?(?:-color)?|outline(?:-color)?|box-shadow|text-shadow|fill|stroke|caret-color|accent-color|text-decoration(?:-color)?)$/;

interface Declaration {
  readonly property: string;
  readonly value: string;
  readonly at: number;
}

interface Block {
  readonly selector: string;
  readonly declarations: readonly Declaration[];
}

export function blocksOf(css: string): readonly Block[] {
  const blocks: Block[] = [];
  const open: { selector: string; declarations: Declaration[] }[] = [];
  let start = 0;
  let quote = "";
  let round = 0;
  const declare = (end: number) => {
    const text = css.slice(start, end);
    const match = /^\s*([\w-]+)\s*:\s*([\s\S]+?)\s*$/.exec(text);
    if (match !== null)
      open.at(-1)?.declarations.push({
        property: (match[1] ?? "").toLowerCase(),
        value: match[2] ?? "",
        at: start + text.search(/\S/),
      });
  };
  for (let index = 0; index < css.length; index++) {
    const char = css[index] ?? "";
    if (quote !== "") {
      if (char === "\\") index++;
      else if (char === quote) quote = "";
    } else if (char === '"' || char === "'") quote = char;
    else if (char === "(") round++;
    else if (char === ")") round--;
    else if (round > 0) continue;
    else if (char === "{") {
      open.push({ selector: css.slice(start, index).trim(), declarations: [] });
      start = index + 1;
    } else if (char === ";" || char === "}") {
      declare(index);
      start = index + 1;
      if (char === "}") {
        const block = open.pop();
        if (block !== undefined) blocks.push(block);
      }
    }
  }
  return blocks;
}

// The two sides of a page, where a project sets its tokens and those of its other libraries.
const wholePage = /:root|:host|\bhtml\b|\.(?:dark|light)\b|^@theme/;
const ofGround = /var\(--color-(?:surface|desk|subtle|sunken)\)/;

const focusSelector = /:focus|\[data-(?:focused|highlighted|popup-open)/;
const pressed =
  /(?:^|[-_.\s])(?:button|btn|tab|chip|badge|tag)s?(?:$|[-_.\s:,[>])/i;

function reviewCss(css: string, report: Report): void {
  const blocks = blocksOf(css);
  const hasFocusStyle = blocks.some(
    (block) =>
      focusSelector.test(block.selector) && block.declarations.length > 0,
  );
  for (const { selector, declarations } of blocks) {
    // The parts scroll, outline and round in ways of their own; what they paint with is checked all the same.
    const ofPart = /\.ui-/.test(selector);
    const holdsSquircle = declarations.some(
      ({ property }) => property === "corner-shape",
    );
    for (const { property, value, at } of declarations) {
      const text = `${property}: ${value}`;
      if (
        colourProperty.test(property) &&
        (colourValue.test(value) ||
          colourName.test(value.replace(/url\([^)]*\)/g, "")))
      )
        report(
          at,
          "colour",
          text,
          "a token of tokens.css: var(--color-…), var(--shadow-…)",
        );
      if (
        property.startsWith("--") &&
        !/^--(?:color|shadow|glow)-/.test(property) &&
        !wholePage.test(selector) &&
        colourValue.test(value)
      )
        report(
          at,
          "colour",
          text,
          "a token, which has a light and a dark side",
        );
      if (property === "color" && ofGround.test(value))
        report(
          at,
          "dark",
          text,
          "var(--color-on-solid): the colour of a ground turns dark with the page",
        );
      if (
        /^(?:color|fill|stroke)$/.test(property) &&
        /var\(--color-accent-line\)/.test(value)
      )
        report(
          at,
          "gold",
          text,
          "var(--color-accent): gold is a ground or a line, never text",
        );
      if (/^border(?:-[a-z]+)*-radius$/.test(property)) {
        const full =
          /var\(--radius-full\)|\b\d{3,}px|\b\d{2,}(?:rem|em|vh|vw)\b/.test(
            value,
          );
        const clickable =
          pressed.test(selector) ||
          declarations.some(
            (each) => each.property === "cursor" && each.value === "pointer",
          );
        if (full && clickable && !ofPart)
          report(
            at,
            "pill",
            text,
            "a radius by height: 32 to 36 px var(--radius-button), 28 var(--radius-button-compact), smaller var(--radius-button-tiny)",
          );
        else if (
          !value.includes("--squircle-extent") &&
          /(?:^|\s)(?:[2-9]|\d{2,}|\d*\.\d+)(?:px|r?em)\b/.test(value)
        )
          report(
            at,
            "radius",
            text,
            "var(--radius-button…) or var(--surface-radius-…), with corner-shape: squircle",
          );
        else if (
          /var\(--(?:surface-radius|radius-button)/.test(value) &&
          !holdsSquircle &&
          !ofPart
        )
          report(
            at,
            "corner-shape",
            text,
            "corner-shape: squircle in the same rule; these radii are drawn for it",
          );
      }
      if (
        !ofPart &&
        /^overflow(?:-[xy]|-block|-inline)?$/.test(property) &&
        /\b(?:auto|scroll)\b/.test(value)
      )
        report(at, "scrollbar", text, "ScrollArea");
      if (property === "scrollbar-width" && value !== "none")
        report(at, "scrollbar", text, "ScrollArea");
      if (
        !ofPart &&
        property === "outline" &&
        /^(?:none|0)\b/.test(value) &&
        !hasFocusStyle
      )
        report(
          at,
          "focus",
          text,
          "a :focus-visible rule: outline: 2px solid var(--color-accent)",
        );
      if (
        /^transition(?:-property)?$/.test(property) &&
        /(?:^|[\s,])all\b/.test(value)
      )
        report(
          at,
          "transition",
          text,
          "the properties by name; all moves the layout too",
        );
      if (property === "content" && /^["']\s*[·・•|/]\s*["']$/.test(value))
        report(at, "separator", text, "space, a second colour or a column");
    }
  }
  for (const match of css.matchAll(/::-webkit-scrollbar[\w-]*/g))
    report(match.index, "scrollbar", match[0], "ScrollArea");
}

const palette =
  "slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose";
const utility = (body: string) =>
  new RegExp(`(?<=^|[\\s"'\`:!])(?:${body})(?=$|[\\s"'\`!])`, "g");
const utilities: readonly (readonly [string, RegExp, string])[] = [
  [
    "colour",
    utility(
      `(?:bg|text|border|ring|fill|stroke|from|via|to|outline|shadow)-(?:(?:${palette})-\\d{2,3}(?:/\\d+)?|(?:white|black)(?:/\\d+)?|\\[(?:#|rgb|hsl|oklch)[^\\]]*\\])`,
    ),
    "a token: bg-[var(--color-…)]",
  ],
  [
    "dark",
    utility(
      "text-\\[(?:color:)?var\\(--color-(?:surface|desk|subtle|sunken)\\)\\]",
    ),
    "text-[var(--color-on-solid)]: the colour of a ground turns dark with the page",
  ],
  [
    "radius",
    utility(
      "rounded(?:-(?:[trbl]|[tb][lr]|[se]{1,2}))?(?:-(?:xs|sm|md|lg|xl|[234]xl|\\[\\d[^\\]]*\\]))?",
    ),
    "a part with its own corners, or a token with corner-shape: squircle",
  ],
  ["scrollbar", utility("overflow(?:-[xy])?-(?:auto|scroll)"), "ScrollArea"],
  [
    "transition",
    utility("transition-all"),
    "transition-colors, transition-opacity or transition-transform",
  ],
];

const styleColour =
  /\b(?:color|background(?:Color|Image)?|border(?:Top|Right|Bottom|Left)?(?:Color)?|boxShadow|outline(?:Color)?|fill|stroke)\s*:\s*(["'`])([^"'`\n]*)\1/g;

const separatorAdvice = "Facts or Tallies, a badge, a column or space";

function reviewCode(code: string, report: Report): void {
  for (const match of code.matchAll(styleColour))
    if (
      colourValue.test(match[2] ?? "") ||
      /^(?:white|black|red|blue|green|gr[ae]y|gold|orange)$/.test(
        match[2] ?? "",
      )
    )
      report(match.index, "colour", match[0], "a token: var(--color-…)");
  for (const match of code.matchAll(
    /\bborderRadius\s*:\s*(?:["'`]\d[^"'`]*["'`]|(?:[2-9]|\d{2,})\b)/g,
  ))
    report(
      match.index,
      "radius",
      match[0],
      "a class with var(--radius-button…) or var(--surface-radius-…) and corner-shape: squircle",
    );
  for (const match of code.matchAll(
    /\boverflow[XY]?\s*:\s*["'`](?:auto|scroll)["'`]/g,
  ))
    report(match.index, "scrollbar", match[0], "ScrollArea");

  // A class list is a string in className, or in the arguments of a helper such as cn().
  for (const list of code.matchAll(
    /\bclassName=(?:"[^"]*"|\{[^}]*\})|\b(?:cn|clsx|cva|classes|twMerge)\([^;]*?\)/g,
  )) {
    for (const [rule, pattern, instead] of utilities)
      for (const match of list[0].matchAll(pattern))
        report(list.index + match.index, rule, match[0], instead);
    const outline = utility("outline-(?:none|hidden)|outline-0").exec(list[0]);
    if (
      outline !== null &&
      !/focus(?:-visible|-within)?:|data-\[?focus/.test(list[0])
    )
      report(
        list.index + outline.index,
        "focus",
        outline[0],
        "focus-visible:outline-2 focus-visible:outline-[var(--color-accent)]",
      );
  }
  for (const tag of code.matchAll(
    /<(?:button|Button|IconButton|Badge|Chip)\b(?:[^>"{]|"[^"]*"|\{[^}]*\})*>/g,
  )) {
    const at = tag[0].search(/\brounded-full\b/);
    if (at >= 0)
      report(
        tag.index + at,
        "pill",
        "rounded-full",
        "no radius of your own; Button takes it from its height",
      );
  }

  if (!code.includes("isComposing"))
    for (const match of code.matchAll(
      /<(?:input|textarea|Input|Textarea|SearchField|ComboboxInput)\b[^<]*?\.key === "Enter"/g,
    ))
      report(
        match.index + match[0].lastIndexOf('"Enter"'),
        "input-method",
        'key === "Enter"',
        "onEnter of Input, onSubmit of Textarea, or ask isComposing(event) first",
      );

  // A dot in a name (レオナルド・ダ・ヴィンチ) is spelling: only one between spaces, values, tags or after a figure counts.
  const dots = [
    /(?<=[ \t}>])[·・•](?=[ \t\n{<])/g,
    /(?<=[}>])\s*[·・•]|[·・•](?=\s*[{<])/g,
    /&(?:middot|bull|#183|#xb7);/gi,
    /(?<=\d(?:分|時間|秒|件|人|名|日|円|%|px|min|個)?)[·・](?=\S)/g,
  ];
  for (const pattern of dots)
    for (const match of code.matchAll(pattern)) {
      const at = match.index + (match[0].length - match[0].trimStart().length);
      report(
        at,
        "separator",
        code
          .slice(Math.max(code.lastIndexOf("\n", at) + 1, at - 16), at + 16)
          .split("\n")[0]
          ?.trim() ?? "",
        separatorAdvice,
      );
    }
  for (const match of code.matchAll(
    /<(?!kbd|code|Kbd)(\w+)[^<>]*>\s*(?:[|/]|\{["'][|/ ]+["']\})\s*<\/\1>|\.join\(\s*(["'`])\s*[·・•|/]\s*\2\s*\)/g,
  ))
    if (!/\.join\((["'`])\/\1\)/.test(match[0]))
      report(match.index, "separator", match[0], separatorAdvice);

  for (const match of code.matchAll(
    /\bwindow\.(?:alert|confirm|prompt)\(|(?<=[;{}=(!&|\s])(?:alert|confirm)\((?=\s*["'`])/g,
  ))
    report(
      match.index,
      "browser-dialog",
      match[0],
      "ConfirmDialog, or a toast",
    );
}

export function review(name: string, source: string): readonly Finding[] {
  const findings: Finding[] = [];
  const css = name.endsWith(".css");
  // The tokens are the one place where values are written.
  if (basename(name) === "tokens.css") return findings;
  const text = withoutComments(source, css);
  const report: Report = (at, rule, found, instead) =>
    findings.push({
      file: name,
      line: text.slice(0, at).split("\n").length,
      rule,
      found: found.replace(/\s+/g, " ").slice(0, 80),
      instead,
    });
  if (css) reviewCss(text, report);
  else reviewCode(text, report);
  const said = new Set<string>();
  return findings
    .sort((a, b) => a.line - b.line)
    .filter(({ line, rule, found }) => {
      const key = `${line} ${rule === "separator" ? rule : found}`;
      return !said.has(key) && said.add(key);
    });
}

const skipped = new Set([
  "node_modules",
  "dist",
  "build",
  "out",
  "coverage",
  "public",
  "vendor",
]);
const reviewed = /(?<!\.d|\.test|\.spec|\.stories)\.(?:css|tsx|jsx|ts|js)$/;

function filesIn(path: string): readonly string[] {
  if (statSync(path).isFile()) return [path];
  return readdirSync(path, { withFileTypes: true }).flatMap((entry) =>
    entry.name.startsWith(".") || skipped.has(entry.name)
      ? []
      : entry.isDirectory()
        ? filesIn(join(path, entry.name))
        : reviewed.test(entry.name)
          ? [join(path, entry.name)]
          : [],
  );
}

const isParts = (path: string) =>
  basename(path) === "tokens.css" &&
  readFileSync(path, "utf8").includes("--squircle-extent");

const blobId = (text: string) =>
  createHash("sha1")
    .update(`blob ${Buffer.byteLength(text)}\0${text}`)
    .digest("hex");

const gh = (...args: readonly string[]) =>
  JSON.parse(
    execFileSync("gh", ["api", ...args], {
      encoding: "utf8",
      maxBuffer: 1 << 28,
      stdio: ["ignore", "pipe", "pipe"],
    }),
  ) as unknown;

interface Version {
  readonly oid: string;
  readonly file: {
    readonly object: { readonly oid: string; readonly text: string } | null;
  } | null;
}

function linesApart(a: string, b: string): number {
  const count = new Map<string, number>();
  for (const line of a.split("\n")) count.set(line, (count.get(line) ?? 0) + 1);
  for (const line of b.split("\n")) count.set(line, (count.get(line) ?? 0) - 1);
  return [...count.values()].reduce((sum, each) => sum + Math.abs(each), 0);
}

// Which version a copy began as: the one it differs from least.
export function standing(
  copy: string,
  versions: readonly string[],
): { readonly behind: number; readonly changed: boolean } {
  let behind = 0;
  let least = Number.POSITIVE_INFINITY;
  versions.forEach((version, index) => {
    const apart = linesApart(copy, version);
    if (apart < least) {
      least = apart;
      behind = index;
    }
  });
  return { behind, changed: least > 0 };
}

function reviewCopies(folder: string): readonly string[] {
  const tree = gh(`repos/${repository}/git/trees/main:${partsFolder}`) as {
    readonly tree: readonly { readonly path: string; readonly sha: string }[];
  };
  const differing = tree.tree.flatMap(({ path, sha }) => {
    const local = join(folder, path);
    if (!existsSync(local)) return [];
    const text = readFileSync(local, "utf8");
    return blobId(text) === sha ? [] : [{ path, text }];
  });
  if (differing.length === 0) return ["Every copy is the present version."];
  const [owner, name] = repository.split("/");
  const query = `{ repository(owner: "${owner}", name: "${name}") { object(expression: "main") { ... on Commit { ${differing
    .map(
      ({ path }, index) =>
        `f${index}: history(first: 20, path: "${partsFolder}/${path}") { nodes { oid file(path: "${partsFolder}/${path}") { object { oid ... on Blob { text } } } } }`,
    )
    .join(" ")} } } } }`;
  const answer = gh("graphql", "-f", `query=${query}`) as {
    readonly data: {
      readonly repository: {
        readonly object: Readonly<
          Record<string, { readonly nodes: readonly Version[] }>
        >;
      };
    };
  };
  return differing.map(({ path, text }, index) => {
    const versions = (
      answer.data.repository.object[`f${index}`]?.nodes ?? []
    ).flatMap((node) =>
      node.file?.object == null
        ? []
        : [{ commit: node.oid, text: node.file.object.text }],
    );
    const { behind, changed } = standing(
      text,
      versions.map((version) => version.text),
    );
    const file = join(relative(process.cwd(), folder), path);
    const part = path.replace(/\.\w+$/, "");
    if (behind === 0) return `${file}  changed here, up to date`;
    const lag = `${behind} ${behind === 1 ? "version" : "versions"} behind`;
    return changed
      ? `${file}  changed here and ${lag}: merge it, began as ${versions[behind]?.commit ?? "unknown"}`
      : `${file}  ${lag}, unchanged here: add ${repository}/${part} --overwrite`;
  });
}

function main(args: readonly string[]): number {
  const flag = args.indexOf("--copies");
  const targets = flag < 0 ? args : args.slice(0, flag);
  const folders = flag < 0 ? [] : args.slice(flag + 1);
  const missing = [...targets, ...folders].filter((path) => !existsSync(path));
  if (missing.length > 0 || (targets.length === 0 && flag < 0)) {
    console.error(
      missing.length > 0
        ? `Not found: ${missing.join(", ")}`
        : "Usage: bun review.ts <folder or file>… [--copies [folder of the parts]]",
    );
    return 2;
  }
  const files = targets.flatMap(filesIn);
  const findings = files.flatMap((file) =>
    review(relative(process.cwd(), file) || file, readFileSync(file, "utf8")),
  );
  for (const each of findings)
    console.log(
      `${each.file}:${each.line}  ${each.rule}  ${each.found}\n    instead: ${each.instead}`,
    );
  if (targets.length > 0)
    console.log(
      `${findings.length} ${findings.length === 1 ? "breach" : "breaches"} in ${files.length} files`,
    );
  if (flag >= 0) {
    const parts =
      folders.length > 0
        ? folders
        : files.filter(isParts).map((file) => dirname(file));
    if (parts.length === 0)
      console.log("No folder with the parts found; name it after --copies.");
    try {
      for (const folder of parts)
        for (const line of reviewCopies(folder)) console.log(line);
    } catch (error) {
      console.error(
        `The copies could not be compared; this needs gh, signed in, with access to ${repository}.\n${error instanceof Error ? error.message.split("\n")[0] : ""}`,
      );
      return 2;
    }
  }
  return findings.length > 0 ? 1 : 0;
}

if (
  process.argv[1] !== undefined &&
  fileURLToPath(import.meta.url) === process.argv[1]
)
  process.exitCode = main(process.argv.slice(2));
