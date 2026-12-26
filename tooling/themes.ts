import { join } from "node:path";
import { sheetOf, themeOf, tokensOf } from "../skill/scripts/theme-colours";
import { presetNames, presets } from "./theme-presets";

// Writes the sheets of the presets, or says with --check which of them are out of date.
const root = join(import.meta.dir, "..");
const folder = "registry/ui";
const template = tokensOf(
  await Bun.file(join(root, folder, "tokens.css")).text(),
);

async function formatted(path: string, text: string) {
  const formatter = Bun.spawn(["bun", "fmt", "--stdin-filepath", path], {
    cwd: root,
    stdin: "pipe",
    stdout: "pipe",
  });
  await formatter.stdin.write(text);
  await formatter.stdin.end();
  return new Response(formatter.stdout).text();
}

const sheets = await Promise.all(
  presetNames.map(async (name) => {
    const { about, decisions, hand, asTheyCome } = presets[name];
    const path = `${folder}/theme-${name}.css`;
    const text = sheetOf(
      name,
      themeOf(template, decisions, hand),
      `${about} Written by \`mise run themes\`; do not edit.`,
      !asTheyCome,
    );
    return [path, await formatted(path, text)] as const;
  }),
);

if (process.argv[2] === "--check") {
  const stale: string[] = [];
  for (const [path, text] of sheets) {
    const present = await Bun.file(join(root, path))
      .text()
      .catch(() => "");
    if (present !== text) stale.push(path);
  }
  if (stale.length > 0) {
    console.error(`${stale.join(", ")}: stale, run \`mise run themes\``);
    process.exit(1);
  }
} else
  await Promise.all(
    sheets.map(([path, text]) => Bun.write(join(root, path), text)),
  );
console.log(`${sheets.length} themes`);
