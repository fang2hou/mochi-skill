import { Glob } from "bun";
import { rmSync } from "node:fs";
import { join } from "node:path";
import { withTextsWritten } from "../preview/source-text";
import { contractProblems, sceneProblems } from "./registry-contracts";
import {
  buildItems,
  demoMetaOf,
  registryJson,
  type DemoMeta,
} from "./registry-items";
import { skillPages, strayPages } from "./skill";

const root = join(import.meta.dir, "..");
const mode = process.argv[2];

async function sources(folder: string, pattern: string) {
  const found = new Map<string, string>();
  for await (const name of new Glob(pattern).scan(join(root, folder)))
    found.set(name, await Bun.file(join(root, folder, name)).text());
  return found;
}

const files = await sources("registry/ui", "*");
const problems = [...contractProblems(files)];

const demos = new Map<string, DemoMeta>();
const demoSources = new Map<string, string>();
for (const [file, source] of await sources("preview/demos", "*.tsx")) {
  demoSources.set(
    file.replace(/\.tsx$/, ""),
    await withTextsWritten(file, source, "en"),
  );
  const meta = demoMetaOf(source);
  if (meta === undefined)
    problems.push(
      `preview/demos/${file}: meta needs a title in ja, zh and en, and a group`,
    );
  else demos.set(file.replace(/\.tsx$/, ""), meta);
}

problems.push(
  ...sceneProblems(await sources("preview/scenes", "*"), new Set(demos.keys())),
);

const fontFiles: string[] = [];
for await (const name of new Glob("*").scan(join(root, "preview/public/fonts")))
  fontFiles.push(name);

const manifest = (await Bun.file(join(root, "package.json")).json()) as {
  readonly dependencies: Readonly<Record<string, string>>;
  readonly devDependencies: Readonly<Record<string, string>>;
};
const items = buildItems({
  files,
  demos,
  versions: { ...manifest.devDependencies, ...manifest.dependencies },
  fontFiles: fontFiles.sort(),
});
const skill = skillPages({ items, files, demos: demoSources });
problems.push(...skill.problems);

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

const outputs = await Promise.all(
  [["registry.json", registryJson(items)] as const, ...skill.pages].map(
    async ([path, text]) => [path, await formatted(path, text)] as const,
  ),
);
const strays = strayPages(root, skill.pages);

if (mode === "--check") {
  const stale = [...strays];
  for (const [path, text] of outputs)
    if (
      (await Bun.file(join(root, path))
        .text()
        .catch(() => "")) !== text
    )
      stale.push(path);
  if (stale.length > 0)
    problems.push(`${stale.join(", ")}: stale, run \`mise run registry\``);
}

for (const problem of problems) console.error(problem);
if (problems.length > 0) process.exit(1);

if (mode === undefined) {
  for (const path of strays) rmSync(join(root, path));
  await Promise.all(
    outputs.map(([path, text]) => Bun.write(join(root, path), text)),
  );
}
console.log(
  mode === undefined
    ? `registry.json and ${skill.pages.size} pages of the skill: written from ${files.size} files`
    : `registry/ui: ${files.size} files keep the contracts`,
);
