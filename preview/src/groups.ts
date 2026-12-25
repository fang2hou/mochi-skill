export const groups = [
  "basics",
  "inputs",
  "overlays",
  "display",
  "layout",
  "time",
  "motion",
  "agents",
] as const;

export type DemoGroup = (typeof groups)[number];

export const groupNames: Readonly<
  Record<"ja" | "zh" | "en", Readonly<Record<DemoGroup, string>>>
> = {
  ja: {
    basics: "基本",
    inputs: "入力",
    overlays: "オーバーレイ",
    display: "表示",
    layout: "レイアウト",
    time: "日時",
    motion: "モーション",
    agents: "AIエージェント",
  },
  zh: {
    basics: "基础",
    inputs: "输入",
    overlays: "浮层",
    display: "展示",
    layout: "布局",
    time: "时间",
    motion: "动效",
    agents: "AI 智能体",
  },
  en: {
    basics: "Basics",
    inputs: "Inputs",
    overlays: "Overlays",
    display: "Display",
    layout: "Layout",
    time: "Time",
    motion: "Motion",
    agents: "AI agents",
  },
};
