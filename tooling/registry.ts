import { Glob } from "bun";
import { join } from "node:path";
import { contractProblems } from "./registry-contracts";

const root = join(import.meta.dir, "..");
const uiFolder = join(root, "registry/ui");

const files = new Map<string, string>();
for await (const name of new Glob("*").scan(uiFolder))
  files.set(name, await Bun.file(join(uiFolder, name)).text());

const problems = contractProblems(files);
for (const problem of problems) console.error(problem);
if (problems.length > 0) process.exit(1);
console.log(`registry/ui: ${files.size} files keep the contracts`);
