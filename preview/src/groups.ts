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
