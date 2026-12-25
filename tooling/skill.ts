import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import {
  buildCatalogue,
  cataloguePage,
  partPage,
  type CataloguePart,
} from "./catalogue";
import { groupNames, partNotes } from "./parts";
import { repository, type RegistryItem } from "./registry-items";

const references = "skill/references";

export function skillPages(input: {
  readonly items: readonly RegistryItem[];
  readonly files: ReadonlyMap<string, string>;
  readonly demos: ReadonlyMap<string, string>;
}): {
  readonly pages: ReadonlyMap<string, string>;
  readonly problems: readonly string[];
} {
  const { parts, problems } = buildCatalogue({
    ...input,
    notes: partNotes,
    command: (item) => `bunx shadcn@latest add ${repository}/${item}`,
  });
  return {
    pages: new Map([
      [`${references}/catalogue.md`, cataloguePage(parts, groupNames)],
      ...parts.map((part: CataloguePart): [string, string] => [
        `${references}/parts/${part.name}.md`,
        partPage(part),
      ]),
    ]),
    problems,
  };
}

export function strayPages(
  root: string,
  pages: ReadonlyMap<string, string>,
): readonly string[] {
  const folder = join(root, references, "parts");
  return (existsSync(folder) ? readdirSync(folder) : [])
    .map((name) => `${references}/parts/${name}`)
    .filter((path) => !pages.has(path));
}
