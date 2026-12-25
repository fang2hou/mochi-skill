import { existsSync, readdirSync, readFileSync } from "node:fs";
import { basename, join } from "node:path";
import type { Plugin } from "vite";
import {
  buildItems,
  demoMetaOf,
  repository,
  type DemoMeta,
} from "../tooling/registry-items";
import { groups } from "./src/groups";

const id = "virtual:preview-index";
const resolvedId = `\0${id}`;
const root = join(import.meta.dirname, "..");
const uiFolder = join(root, "registry/ui");
const demoFolder = join(root, "preview/demos");
const fontFolder = join(root, "preview/public/fonts");
const groupOrder: readonly string[] = groups;

const read = (folder: string, pattern: RegExp) =>
  new Map(
    (existsSync(folder) ? readdirSync(folder) : [])
      .filter((name) => pattern.test(name))
      .sort()
      .map((name) => [name, readFileSync(join(folder, name), "utf8")]),
  );

function index() {
  const demos = new Map<string, DemoMeta>();
  for (const [file, source] of read(demoFolder, /\.tsx$/)) {
    const meta = demoMetaOf(source);
    if (meta !== undefined) demos.set(file.replace(/\.tsx$/, ""), meta);
  }
  const manifest = JSON.parse(
    readFileSync(join(root, "package.json"), "utf8"),
  ) as { readonly dependencies: Readonly<Record<string, string>> };
  const items = buildItems({
    files: read(uiFolder, /./),
    demos,
    versions: manifest.dependencies,
    fontFiles: readdirSync(fontFolder).sort(),
  }).map((item) => ({
    name: item.name,
    title: item.title,
    packages: item.dependencies ?? [],
    items: (item.registryDependencies ?? []).map((each) => basename(each)),
    files: (item.files ?? []).map((file) => basename(file.path)),
  }));
  return {
    repository,
    groups,
    demos: [...demos]
      .map(([name, meta]) => ({ name, ...meta }))
      .sort(
        (a, b) =>
          groupOrder.indexOf(a.group) - groupOrder.indexOf(b.group) ||
          a.order - b.order ||
          a.name.localeCompare(b.name),
      ),
    items,
  };
}

// The list of demos and the registry items, read from the files without loading a demo.
export function previewIndex(): Plugin {
  return {
    name: "preview-index",
    resolveId: (source) => (source === id ? resolvedId : undefined),
    load: (loaded) =>
      loaded === resolvedId
        ? Object.entries(index())
            .map(
              ([name, value]) =>
                `export const ${name} = ${JSON.stringify(value)};`,
            )
            .join("\n")
        : undefined,
    configureServer(server) {
      const refresh = (path: string) => {
        if (!path.startsWith(uiFolder) && !path.startsWith(demoFolder)) return;
        const module = server.moduleGraph.getModuleById(resolvedId);
        if (module !== undefined) server.moduleGraph.invalidateModule(module);
        server.ws.send({ type: "full-reload" });
      };
      server.watcher.on("add", refresh);
      server.watcher.on("unlink", refresh);
    },
  };
}
