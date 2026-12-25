import type { ComponentType } from "react";

export const groups = [
  "基础",
  "输入",
  "浮层",
  "展示",
  "布局",
  "时间",
  "动效",
] as const;

export type DemoGroup = (typeof groups)[number];

export interface DemoMeta {
  readonly title: string;
  readonly group: DemoGroup;
  readonly order: number;
}

export interface Demo extends DemoMeta {
  readonly name: string;
  readonly Component: ComponentType;
}

interface DemoModule {
  readonly meta: DemoMeta;
  readonly default: ComponentType;
}

const modules = import.meta.glob<DemoModule>("../demos/*.tsx", { eager: true });

export const demos: readonly Demo[] = Object.entries(modules)
  .map(([path, module]) => ({
    name: path.replace(/^.*\/|\.tsx$/g, ""),
    ...module.meta,
    Component: module.default,
  }))
  .sort(
    (a, b) =>
      groups.indexOf(a.group) - groups.indexOf(b.group) ||
      a.order - b.order ||
      a.name.localeCompare(b.name),
  );
