import type { ComponentType } from "react";
import {
  demos as entries,
  items,
  type DemoEntry,
  type ItemEntry,
} from "virtual:preview-index";
import type { LazyCode } from "../../registry/ui/lazy-code";
import type { DemoGroup } from "./groups";
import type { Texts } from "./language";
import { pageCode } from "./page-code";

export { groupNames, groups, type DemoGroup } from "./groups";

export interface DemoMeta {
  readonly title: Texts<string>;
  readonly group: DemoGroup;
  readonly order: number;
}

export interface Demo extends DemoEntry {
  readonly code: LazyCode<ComponentType>;
  readonly item: ItemEntry | undefined;
}

const loaders = import.meta.glob<{ readonly default: ComponentType }>(
  "../demos/*.tsx",
);

const missing = () =>
  Promise.reject(new Error("The demo file has no default export"));

export const demos: readonly Demo[] = entries.map((entry) => ({
  ...entry,
  code: pageCode(loaders[`../demos/${entry.name}.tsx`] ?? missing),
  item: items.find((item) => item.name === entry.name),
}));

const plain = (text: string) => text.toLowerCase().replaceAll(/[\s-]/g, "");

// By the name in any of the languages or in the code; names that begin with the word come first.
export function findDemos(word: string): readonly Demo[] {
  const needle = plain(word);
  if (needle === "") return demos;
  const names = (demo: Demo) =>
    [demo.name, ...Object.values(demo.title)].map(plain);
  const rank = (demo: Demo) =>
    names(demo).some((name) => name.startsWith(needle)) ? 0 : 1;
  return demos
    .filter((demo) => names(demo).some((name) => name.includes(needle)))
    .sort((a, b) => rank(a) - rank(b));
}
