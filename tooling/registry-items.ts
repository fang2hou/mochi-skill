import { brand } from "./brand";
import { partNotes } from "./parts";
import { type PlexFont, plexFonts } from "./plex-fonts";
import { importsOf, resolveSibling } from "./registry-contracts";
import { presetNames, presets } from "./theme-presets";

const { repository } = brand;

export interface RegistryFile {
  readonly path: string;
  readonly type: "registry:ui" | "registry:file";
  readonly target: string;
}

export interface RegistryItem {
  readonly name: string;
  readonly type: "registry:ui" | "registry:item";
  readonly title: string;
  readonly description?: string;
  readonly categories?: readonly string[];
  readonly dependencies?: readonly string[];
  readonly registryDependencies?: readonly string[];
  readonly files?: readonly RegistryFile[];
  readonly docs?: string;
}

export interface DemoTitles {
  readonly ja: string;
  readonly zh: string;
  readonly en: string;
}

export interface DemoMeta {
  readonly title: DemoTitles;
  readonly group: string;
  readonly order: number;
}

export interface RegistryInput {
  readonly files: ReadonlyMap<string, string>;
  readonly demos: ReadonlyMap<string, DemoMeta>;
  readonly versions: Readonly<Record<string, string>>;
  readonly fontFiles: readonly string[];
}

const providedByTheProject = new Set(["react", "react-dom"]);

const sheetItems: Readonly<
  Record<string, { readonly title: string; readonly description: string }>
> = {
  "fonts.css": {
    title: "Fonts",
    description:
      "M PLUS 1p in three weights with its licence, in public/fonts, and the sheet that declares it. For Japanese and English.",
  },
  "fonts-zh.css": {
    title: "Fonts for Chinese",
    description:
      "IBM Plex Sans SC in three weights with its licence, cut into parts so that a page loads what it shows, and the sheet that declares them.",
  },
  "fonts-ko.css": {
    title: "Fonts for Korean",
    description:
      "IBM Plex Sans KR in three weights with its licence, cut into parts so that a page loads what it shows, and the sheet that declares them.",
  },
  "shadcn-bridge.css": {
    title: "Bridge for stock shadcn components",
    description:
      "Maps the variables of stock shadcn components (--background, --primary, --radius, …) to the tokens.",
  },
  ...Object.fromEntries(
    presetNames.map((name) => {
      const { title, about, asTheyCome } = presets[name];
      return [
        `theme-${name}.css`,
        {
          title: `Theme: ${title}`,
          description: `Colour theme, light and dark. ${about} ${asTheyCome ? "The tokens have it already; the sheet is only for a page or an element beside other themes." : "Import the sheet after tokens.css."}`,
        },
      ];
    }),
  ),
};

const themeSheets = ["tokens.css", "base.css"];

const fontFolder = "preview/public/fonts";
const isBinary = (file: string) => file.endsWith(".woff2");

// The shadcn CLI reads registry files as text, so the font files themselves are fetched with curl.
const fontDocs = (files: readonly string[]) =>
  [
    "The font files are binary and do not come with this item. Fetch them into public/fonts:",
    ...files
      .filter(isBinary)
      .map(
        (file) =>
          `curl -fsSL --create-dirs -o public/fonts/${file} https://raw.githubusercontent.com/${repository}/main/${fontFolder}/${file}`,
      ),
  ].join("\n");

// Unpacked rather than installed: the package reports from build servers when its install script runs.
function plexDocs(font: PlexFont, versions: RegistryInput["versions"]) {
  const folder = `public/fonts/${font.folder}`;
  const file = `${font.package.split("/")[1]}-${versions[font.package]}.tgz`;
  return [
    `The font files are binary and do not come with this item. Unpack them from the official package into ${folder}:`,
    `mkdir -p ${folder}`,
    `curl -fsSL https://registry.npmjs.org/${font.package}/-/${file} | tar -xz -C ${folder} --strip-components=5 package/fonts/split/woff2/hinted`,
    `find ${folder} -type f ! -name "*-Regular-*" ! -name "*-Medium-*" ! -name "*-Bold-*" ! -name OFL.txt -delete`,
  ].join("\n");
}

const isCode = (name: string) =>
  /\.tsx?$/.test(name) && !/\.test\.tsx?$/.test(name);
const itemNameOf = (file: string) => file.replace(/\.(tsx?|css)$/, "");
const address = (item: string) => `${repository}/${item}`;
const uiFile = (name: string): RegistryFile => ({
  path: `registry/ui/${name}`,
  type: "registry:ui",
  target: `@ui/${name}`,
});

export function packageOf(specifier: string): string {
  const parts = specifier.split("/");
  return specifier.startsWith("@") ? parts.slice(0, 2).join("/") : parts[0]!;
}

export function demoMetaOf(source: string): DemoMeta | undefined {
  const literal =
    /export const meta[^=]*=\s*(\{(?:[^{}]|\{[^{}]*\})*\})/.exec(source)?.[1] ??
    "";
  const field = (name: string) =>
    new RegExp(`\\b${name}:\\s*"([^"]+)"`).exec(literal)?.[1];
  const [ja, zh, en, group] = ["ja", "zh", "en", "group"].map(field);
  const order = Number(/\border:\s*(-?[\d.]+)/.exec(literal)?.[1] ?? 0);
  return ja === undefined ||
    zh === undefined ||
    en === undefined ||
    group === undefined
    ? undefined
    : { title: { ja, zh, en }, group, order };
}

// Tools for agents search the name and the description, so each part says there what it is for.
function purposeOf(name: string) {
  const use = partNotes[name]?.use;
  return use === undefined ? {} : { description: use.replaceAll("`", "") };
}

export function buildItems(input: RegistryInput): readonly RegistryItem[] {
  const names = new Set(input.files.keys());
  const codeFiles = [...names].filter(isCode).sort();
  const ownerOfSheet = new Map<string, string>();
  for (const file of codeFiles) {
    const sheet = `${itemNameOf(file)}.css`;
    if (names.has(sheet)) ownerOfSheet.set(sheet, itemNameOf(file));
  }
  for (const name of names)
    if (
      name.endsWith(".css") &&
      !ownerOfSheet.has(name) &&
      !themeSheets.includes(name)
    )
      ownerOfSheet.set(name, itemNameOf(name));

  const components = codeFiles.map((file): RegistryItem => {
    const name = itemNameOf(file);
    const imports = importsOf(input.files.get(file) ?? "");
    const packages = new Set<string>();
    const items = new Set<string>(["theme"]);
    for (const specifier of imports) {
      if (!specifier.startsWith("./")) {
        if (/^[a-z@]/.test(specifier) && !specifier.includes(":"))
          packages.add(packageOf(specifier));
        continue;
      }
      const sheetOwner = ownerOfSheet.get(specifier.slice(2));
      const sibling = resolveSibling(specifier, names);
      const owner =
        sheetOwner ?? (sibling === undefined ? undefined : itemNameOf(sibling));
      if (owner !== undefined && owner !== name) items.add(owner);
    }
    const demo = input.demos.get(name);
    const sheet = `${name}.css`;
    return {
      name,
      type: "registry:ui",
      title: demo?.title.en ?? name,
      ...purposeOf(name),
      ...(demo === undefined ? {} : { categories: [demo.group] }),
      dependencies: [...packages]
        .filter((each) => !providedByTheProject.has(each))
        .sort()
        .map((each) => {
          const version = input.versions[each];
          return version === undefined ? each : `${each}@^${version}`;
        }),
      registryDependencies: [...items].sort().map(address),
      files: names.has(sheet) ? [uiFile(file), uiFile(sheet)] : [uiFile(file)],
    };
  });

  const sheets = [...ownerOfSheet]
    .filter(([sheet, owner]) => `${owner}.css` === sheet)
    .filter(
      ([sheet]) =>
        !codeFiles.some((file) => itemNameOf(file) === itemNameOf(sheet)),
    )
    .map(([sheet, name]): RegistryItem => {
      const known = sheetItems[sheet];
      const demo = input.demos.get(name);
      const plex = plexFonts.find((font) => font.sheet === sheet);
      return {
        name,
        type: "registry:ui",
        title: known?.title ?? demo?.title.en ?? name,
        ...(known === undefined
          ? purposeOf(name)
          : { description: known.description }),
        ...(demo === undefined ? {} : { categories: [demo.group] }),
        ...(sheet === "fonts.css"
          ? { docs: fontDocs(input.fontFiles) }
          : plex !== undefined
            ? { docs: plexDocs(plex, input.versions) }
            : { registryDependencies: [address("theme")] }),
        files:
          sheet === "fonts.css"
            ? [
                uiFile(sheet),
                ...input.fontFiles
                  .filter((file) => !isBinary(file))
                  .map((file): RegistryFile => ({
                    path: `${fontFolder}/${file}`,
                    type: "registry:file",
                    target: `~/public/fonts/${file}`,
                  })),
              ]
            : plex !== undefined
              ? [
                  uiFile(sheet),
                  {
                    path: `${fontFolder}/${plex.folder}/OFL.txt`,
                    type: "registry:file",
                    target: `~/public/fonts/${plex.folder}/OFL.txt`,
                  },
                ]
              : [uiFile(sheet)],
      };
    });

  const theme: RegistryItem = {
    name: "theme",
    type: "registry:ui",
    title: "Theme",
    description:
      "The tokens and the base rules. Import both sheets once, before anything else.",
    files: themeSheets.filter((sheet) => names.has(sheet)).map(uiFile),
  };

  const optional = new Set(Object.keys(sheetItems).map(itemNameOf));
  const parts = [...components, ...sheets, theme].sort((a, b) =>
    a.name.localeCompare(b.name),
  );
  const all: RegistryItem = {
    name: "all",
    type: "registry:item",
    title: "Everything",
    description: "Every component, hook and helper, with the theme.",
    registryDependencies: parts
      .filter((item) => !optional.has(item.name))
      .map((item) => address(item.name)),
  };
  return [all, ...parts];
}

export function registryJson(items: readonly RegistryItem[]): string {
  return `${JSON.stringify(
    {
      $schema: "https://ui.shadcn.com/schema/registry.json",
      name: brand.name,
      homepage: `https://github.com/${repository}`,
      items,
    },
    null,
    2,
  )}\n`;
}
