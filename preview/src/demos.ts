import { lazy, type ComponentType, type LazyExoticComponent } from "react";
import {
  demos as entries,
  items,
  repository,
  type DemoEntry,
  type ItemEntry,
} from "virtual:preview-index";
import type { DemoGroup } from "./groups";

export { groups, type DemoGroup } from "./groups";

export interface DemoMeta {
  readonly title: string;
  readonly group: DemoGroup;
  readonly order: number;
}

export interface Demo extends DemoEntry {
  readonly Component: LazyExoticComponent<ComponentType>;
  readonly item: ItemEntry | undefined;
}

const loaders = import.meta.glob<{ readonly default: ComponentType }>(
  "../demos/*.tsx",
);

const missing = () =>
  Promise.reject(new Error("The demo file has no default export"));

export const demos: readonly Demo[] = entries.map((entry) => ({
  ...entry,
  Component: lazy(loaders[`../demos/${entry.name}.tsx`] ?? missing),
  item: items.find((item) => item.name === entry.name),
}));

export const itemCount = items.length;

export const installCommand = (item: string) =>
  `bunx shadcn@latest add ${repository}/${item}`;
