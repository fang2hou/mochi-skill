import { Glob } from "bun";
import { join } from "node:path";
import { contractProblems } from "./registry-contracts";
import {
  buildItems,
  demoMetaOf,
  registryJson,
  type DemoMeta,
} from "./registry-items";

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
for (const [file, source] of await sources("preview/demos", "*.tsx")) {
  const meta = demoMetaOf(source);
  if (meta === undefined)
    problems.push(`preview/demos/${file}: meta needs a title and a group`);
  else demos.set(file.replace(/\.tsx$/, ""), meta);
}

const fontFiles: string[] = [];
for await (const name of new Glob("*").scan(join(root, "preview/public/fonts")))
  fontFiles.push(name);

const manifest = (await Bun.file(join(root, "package.json")).json()) as {
  readonly dependencies: Readonly<Record<string, string>>;
  readonly devDependencies: Readonly<Record<string, string>>;
};
const formatter = Bun.spawn(
  ["bun", "fmt", "--stdin-filepath", "registry.json"],
  { cwd: root, stdin: "pipe", stdout: "pipe" },
);
await formatter.stdin.write(
  registryJson(
    buildItems({
      files,
      demos,
      versions: { ...manifest.devDependencies, ...manifest.dependencies },
      fontFiles: fontFiles.sort(),
    }),
  ),
);
await formatter.stdin.end();
const written = await new Response(formatter.stdout).text();
const target = Bun.file(join(root, "registry.json"));

if (mode === "--check" && (await target.text().catch(() => "")) !== written)
  problems.push("registry.json is stale: run `mise run registry`");

for (const problem of problems) console.error(problem);
if (problems.length > 0) process.exit(1);

if (mode === undefined) await Bun.write(target, written);
console.log(
  mode === undefined
    ? `registry.json: written from ${files.size} files`
    : `registry/ui: ${files.size} files keep the contracts`,
);
