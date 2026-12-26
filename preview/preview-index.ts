import { existsSync, readdirSync, readFileSync } from "node:fs";
import { basename, join } from "node:path";
import type { Plugin } from "vite";
import { brand, mark, markSize } from "../tooling/brand";
import {
  buildItems,
  demoMetaOf,
  type DemoMeta,
  type RegistryItem,
} from "../tooling/registry-items";
import { partsReader } from "./part-props";
import { groups } from "./src/groups";
import { headTexts } from "./src/head-texts";

const indexId = "virtual:preview-index";
const partsId = "virtual:preview-parts";
const resolved = (id: string) => `\0${id}`;
const root = join(import.meta.dirname, "..");
const uiFolder = join(root, "registry/ui");
export const demoFolder = join(root, "preview/demos");
const fontFolder = join(root, "preview/public/fonts");
const groupOrder: readonly string[] = groups;

const read = (folder: string, pattern: RegExp) =>
  new Map(
    (existsSync(folder) ? readdirSync(folder) : [])
      .filter((name) => pattern.test(name))
      .sort()
      .map((name) => [name, readFileSync(join(folder, name), "utf8")]),
  );

interface DemoFile extends DemoMeta {
  readonly inFrames: boolean;
}

function demoFiles(): ReadonlyMap<string, DemoFile> {
  const demos = new Map<string, DemoFile>();
  for (const [file, source] of read(demoFolder, /\.tsx$/)) {
    const meta = demoMetaOf(source);
    if (meta !== undefined)
      demos.set(file.replace(/\.tsx$/, ""), {
        ...meta,
        inFrames: source.includes("<Examples>"),
      });
  }
  return demos;
}

export function registryItems(
  demos: ReadonlyMap<string, DemoMeta> = demoFiles(),
): readonly RegistryItem[] {
  const manifest = JSON.parse(
    readFileSync(join(root, "package.json"), "utf8"),
  ) as { readonly dependencies: Readonly<Record<string, string>> };
  return buildItems({
    files: read(uiFolder, /./),
    demos,
    versions: manifest.dependencies,
    fontFiles: readdirSync(fontFolder).sort(),
  });
}

function index() {
  const demos = demoFiles();
  const items = registryItems(demos).map((item) => ({
    name: item.name,
    title: item.title,
    packages: item.dependencies ?? [],
    items: (item.registryDependencies ?? []).map((each) => basename(each)),
    files: (item.files ?? []).map((file) => basename(file.path)),
  }));
  return {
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

function parts() {
  const files = read(uiFolder, /\.tsx?$/);
  const partsOf = partsReader(files);
  return Object.fromEntries(
    [...files.keys()]
      .filter((file) => file.endsWith(".tsx") && !file.includes(".test."))
      .map((file) => [file.replace(/\.tsx$/, ""), partsOf(file)]),
  );
}

const colourSheets = [
  join(uiFolder, "tokens.css"),
  join(import.meta.dirname, "src/mark.css"),
];

// A colour of the look the site begins with. A token of the preview may be named after one of the library.
function colourOf(token: string, side: "light" | "dark" = "light"): string {
  const pattern = new RegExp(
    `${token}: light-dark\\(\\s*(?<light>#\\w+|var\\([\\w-]+\\)),\\s*(?<dark>#\\w+)?`,
  );
  for (const sheet of colourSheets) {
    const colour = pattern.exec(readFileSync(sheet, "utf8"))?.groups?.[side];
    if (colour === undefined) continue;
    const other = /^var\((.+)\)$/.exec(colour)?.[1];
    return other === undefined ? colour : colourOf(other, side);
  }
  throw new Error(`There is no token ${token}`);
}

function favicon(): string {
  const pieces = mark.map(
    ({ token, path }) => `<path d="${path}" fill="${colourOf(token)}"/>`,
  );
  const drawing = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${markSize} ${markSize}">${pieces.join("")}</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(drawing)}`;
}

const pictureText = `The name ${brand.name} beside a white rice cake on golden powder`;

const shared: Readonly<Record<string, string>> = {
  "og:type": "website",
  "og:site_name": brand.name,
  "og:url": brand.site,
  "og:title": headTexts.en.title,
  "og:description": headTexts.en.description,
  "og:image": `${brand.site}share.jpg`,
  "og:image:width": "1200",
  "og:image:height": "630",
  "og:image:alt": pictureText,
};

const moduleOf = (values: Readonly<Record<string, unknown>>) =>
  Object.entries(values)
    .map(([name, value]) => `export const ${name} = ${JSON.stringify(value)};`)
    .join("\n");

// The list of demos, the registry items and the props of the parts, read from the files without loading a demo.
export function previewIndex(): Plugin {
  return {
    name: "preview-index",
    resolveId: (source) =>
      source === indexId || source === partsId ? resolved(source) : undefined,
    load: (loaded) =>
      loaded === resolved(indexId)
        ? moduleOf(index())
        : loaded === resolved(partsId)
          ? moduleOf({ parts: parts() })
          : undefined,
    transformIndexHtml: () => [
      { tag: "title", children: headTexts.en.title },
      {
        tag: "meta",
        attrs: { name: "description", content: headTexts.en.description },
      },
      ...Object.entries(shared).map(([property, content]) => ({
        tag: "meta",
        attrs: { property, content },
      })),
      {
        tag: "meta",
        attrs: { name: "twitter:card", content: "summary_large_image" },
      },
      ...(["light", "dark"] as const).map((side) => ({
        tag: "meta",
        attrs: {
          name: "theme-color",
          media: `(prefers-color-scheme: ${side})`,
          "data-side": side,
          content: colourOf("--color-desk", side),
        },
      })),
      { tag: "link", attrs: { rel: "icon", href: favicon() } },
    ],
    configureServer(server) {
      const refresh = (path: string) => {
        if (!path.startsWith(uiFolder) && !path.startsWith(demoFolder)) return;
        for (const id of [indexId, partsId]) {
          const module = server.moduleGraph.getModuleById(resolved(id));
          if (module !== undefined) server.moduleGraph.invalidateModule(module);
        }
        server.ws.send({ type: "full-reload" });
      };
      server.watcher.on("add", refresh);
      server.watcher.on("unlink", refresh);
    },
  };
}
