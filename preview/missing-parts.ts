import { basename } from "node:path";
import type { RegistryItem } from "../tooling/registry-items";

type Item = Pick<
  RegistryItem,
  "name" | "registryDependencies" | "dependencies"
>;

const partImport = /from "\.\/ui\/([\w-]+)"/g;
const packageImport = /from "((?:@[\w-]+\/)?[\w-]+)[^"]*"/g;

// Every project has it.
const framework = "react";

function broughtWith(names: readonly string[], items: readonly Item[]) {
  const parts = new Set(names);
  const packages = new Set([framework]);
  for (const name of parts) {
    const item = items.find((each) => each.name === name);
    for (const each of item?.registryDependencies ?? [])
      parts.add(basename(each));
    for (const each of item?.dependencies ?? [])
      packages.add(each.slice(0, each.lastIndexOf("@")));
  }
  return { parts, packages };
}

const namesIn = (code: string, pattern: RegExp) =>
  [...code.matchAll(pattern)].map(([, name = ""]) => name);

// The parts the code imports that do not come with the item of its page.
export function missingParts(
  code: string,
  page: string,
  items: readonly Item[],
): readonly string[] {
  const { parts } = broughtWith([page], items);
  return namesIn(code, partImport).filter((name) => !parts.has(name));
}

// The npm packages it imports that come neither with that item nor with the missing parts.
export function missingPackages(
  code: string,
  page: string,
  items: readonly Item[],
): readonly string[] {
  const { packages } = broughtWith(
    [page, ...missingParts(code, page, items)],
    items,
  );
  return [...new Set(namesIn(code, packageImport))].filter(
    (name) => !packages.has(name),
  );
}
