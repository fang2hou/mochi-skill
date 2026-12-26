import { basename } from "node:path";
import type { RegistryItem } from "../tooling/registry-items";

const partImport = /from "\.\/ui\/([\w-]+)"/g;

// The parts the code imports that do not come with the item of its page.
export function missingParts(
  code: string,
  page: string,
  items: readonly Pick<RegistryItem, "name" | "registryDependencies">[],
): readonly string[] {
  const brought = new Set([page]);
  for (const name of brought)
    for (const each of items.find((item) => item.name === name)
      ?.registryDependencies ?? [])
      brought.add(basename(each));
  return [...code.matchAll(partImport)]
    .map(([, name = ""]) => name)
    .filter((name) => !brought.has(name));
}
