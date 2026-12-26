import { mkdir, mkdtemp, readdir, rm, symlink } from "node:fs/promises";
import { tmpdir } from "node:os";
import { basename, join } from "node:path";
import { examplesOf } from "../preview/example-code";

// Compiles the code of every example as a new project would: the parts in `ui` beside it, and nothing of the preview.
const root = join(import.meta.dir, "..");
const demoFolder = join(root, "preview/demos");

// What Vite writes for a new React project in TypeScript.
const compilerOptions = {
  target: "es2023",
  lib: ["ES2023", "DOM", "DOM.Iterable"],
  module: "esnext",
  types: ["vite/client"],
  skipLibCheck: true,
  moduleResolution: "bundler",
  allowImportingTsExtensions: true,
  verbatimModuleSyntax: true,
  moduleDetection: "force",
  noEmit: true,
  jsx: "react-jsx",
  strict: true,
  noUnusedLocals: true,
  noUnusedParameters: true,
  erasableSyntaxOnly: true,
  noFallthroughCasesInSwitch: true,
};

const start = performance.now();
const project = await mkdtemp(join(tmpdir(), "examples-"));
let failed: boolean;
try {
  await symlink(join(root, "node_modules"), join(project, "node_modules"));
  await Bun.write(
    join(project, "tsconfig.json"),
    JSON.stringify({ compilerOptions, include: ["src/**/*.tsx"] }),
  );
  const pages = (await readdir(demoFolder)).filter((file) =>
    file.endsWith(".tsx"),
  );
  const written = await Promise.all(
    pages.map(async (page) => {
      const file = join(demoFolder, page);
      const examples = await examplesOf(file, await Bun.file(file).text());
      const paths: string[] = [];
      for (const { id, code } of examples)
        for (const [language, text] of Object.entries(code)) {
          const folder = join("src", basename(page, ".tsx"), language);
          await mkdir(join(project, folder), { recursive: true });
          const path = join(folder, `${id}.tsx`);
          await Bun.write(join(project, path), text);
          paths.push(path);
        }
      for (const folder of new Set(
        paths.map((path) => join(project, path, "..")),
      ))
        await symlink(join(root, "registry/ui"), join(folder, "ui"));
      return paths;
    }),
  );
  const paths = written.flat();
  const check = Bun.spawn(
    ["bun", "check", "--no-follow-imports", "--no-pretty", "--all", ...paths],
    { cwd: project, stdout: "inherit", stderr: "inherit" },
  );
  failed = (await check.exited) !== 0;
  const seconds = ((performance.now() - start) / 1000).toFixed(1);
  console.log(
    `${paths.length} codes of examples ${failed ? "do not all compile" : "compile"}, ${seconds} s`,
  );
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  failed = true;
} finally {
  await rm(project, { recursive: true, force: true });
}
process.exit(failed ? 1 : 0);
