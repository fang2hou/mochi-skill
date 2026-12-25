import { Columns3, LayoutGrid, List } from "lucide-react";
import { useState } from "react";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import type { SegmentedSize } from "../../registry/ui/segmented";
import {
  DemoRow,
  DemoSection,
  type DemoMeta,
  defineTexts,
  useTexts,
} from "../src/demo";
import "./segmented-control.css";

export const meta: DemoMeta = {
  title: { ja: "セグメント切り替え", zh: "分段选择", en: "Segmented control" },
  group: "inputs",
  order: 14,
};

const texts = defineTexts({
  ja: {
    sizes: "サイズ",
    sizesNote: "選択の下地がすべって移り、進む側の端が先に届きます。",
    period: "期間",
    day: "日",
    week: "週",
    month: "月",
    quarter: "四半期",
    view: "表示",
    list: "リスト",
    grid: "カード",
    board: "ボード",
    state: "状態",
    all: "すべて",
    open: "準備中",
    done: "終了",
    icons: "アイコンと件数",
    iconText: "アイコンと文字",
    iconOnlyLabel: "アイコンだけ",
    loadingLabel: "読み込み中",
    disabled: "無効",
    fill: "幅いっぱいに",
    fillNote: "右下の角を引くと幅が変わります。",
    scene: "一覧の絞り込み",
    filter: "状態で絞り込む",
    m1: "四半期の振り返り",
    m2: "新サービスの打ち合わせ",
    m3: "採用面談",
  },
  zh: {
    sizes: "尺寸",
    sizesNote: "底色滑到新位置，前沿先到。",
    period: "时间范围",
    day: "日",
    week: "周",
    month: "月",
    quarter: "季度",
    view: "视图",
    list: "列表",
    grid: "卡片",
    board: "看板",
    state: "状态",
    all: "全部",
    open: "准备中",
    done: "已结束",
    icons: "图标与数量",
    iconText: "图标加文字",
    iconOnlyLabel: "只有图标",
    loadingLabel: "加载中",
    disabled: "禁用",
    fill: "占满整行",
    fillNote: "拖动右下角改变宽度。",
    scene: "筛选列表",
    filter: "按状态筛选",
    m1: "季度回顾",
    m2: "新服务讨论会",
    m3: "招聘面试",
  },
  en: {
    sizes: "Sizes",
    sizesNote: "The ground slides to the new choice, its leading edge first.",
    period: "Period",
    day: "Day",
    week: "Week",
    month: "Month",
    quarter: "Quarter",
    view: "View",
    list: "List",
    grid: "Cards",
    board: "Board",
    state: "Status",
    all: "All",
    open: "Preparing",
    done: "Finished",
    icons: "Icons and counts",
    iconText: "Icon and text",
    iconOnlyLabel: "Icon only",
    loadingLabel: "Loading",
    disabled: "Disabled",
    fill: "Across the whole width",
    fillNote: "Drag the lower right corner to change the width.",
    scene: "Filtering a list",
    filter: "Filter by status",
    m1: "Quarterly review",
    m2: "Meeting on the new service",
    m3: "Job interview",
  },
});

const sizes: readonly (readonly [SegmentedSize, string])[] = [
  ["large", "40"],
  ["regular", "36"],
  ["compact", "32"],
];

type Period = "day" | "week" | "month" | "quarter";
type View = "list" | "grid" | "board";
type State = "all" | "open" | "done";

export default function SegmentedControlDemo() {
  const t = useTexts(texts);
  const periods = [
    { value: "day", label: t.day },
    { value: "week", label: t.week },
    { value: "month", label: t.month },
    { value: "quarter", label: t.quarter },
  ] as const;
  const views = [
    { value: "list", label: t.list, icon: List },
    { value: "grid", label: t.grid, icon: LayoutGrid },
    { value: "board", label: t.board, icon: Columns3 },
  ] as const;
  const states = [
    { value: "all", label: t.all, count: 24 },
    { value: "open", label: t.open, count: 6 },
    { value: "done", label: t.done, count: 18 },
  ] as const;
  const loading = states.map((state) => ({
    ...state,
    count: "loading" as const,
  }));
  const titles: Readonly<Record<State, readonly string[]>> = {
    all: [t.m1, t.m2, t.m3],
    open: [t.m2],
    done: [t.m1, t.m3],
  };
  const [period, setPeriod] = useState<Period>("week");
  const [view, setView] = useState<View>("list");
  const [state, setState] = useState<State>("all");
  return (
    <>
      <DemoSection title={t.sizes} props={["size"]} note={t.sizesNote}>
        {sizes.map(([size, height]) => (
          <DemoRow key={size} name={size} measure={`${height} px`}>
            <SegmentedControl
              label={t.period}
              size={size}
              options={periods}
              value={period}
              onValueChange={setPeriod}
            />
          </DemoRow>
        ))}
      </DemoSection>
      <DemoSection title={t.icons}>
        <DemoRow label={t.iconText}>
          <SegmentedControl
            label={t.view}
            options={views}
            value={view}
            onValueChange={setView}
          />
        </DemoRow>
        <DemoRow label={t.iconOnlyLabel} name="iconOnly">
          <SegmentedControl
            label={t.view}
            iconOnly
            options={views}
            value={view}
            onValueChange={setView}
          />
        </DemoRow>
        <DemoRow label={t.loadingLabel}>
          <SegmentedControl
            label={t.state}
            options={loading}
            value={state}
            onValueChange={setState}
          />
        </DemoRow>
        <DemoRow label={t.disabled}>
          <SegmentedControl
            label={t.period}
            disabled
            options={periods}
            value={period}
            onValueChange={setPeriod}
          />
        </DemoRow>
      </DemoSection>
      <DemoSection title={t.fill} props={["fill"]} note={t.fillNote}>
        <div className="pv-segmented-resize">
          <SegmentedControl
            label={t.period}
            fill
            options={periods}
            value={period}
            onValueChange={setPeriod}
          />
        </div>
      </DemoSection>
      <DemoSection title={t.scene}>
        <SegmentedControl
          label={t.filter}
          size="large"
          className="pv-segmented-filter"
          options={states}
          value={state}
          onValueChange={setState}
        />
        <ul className="pv-segmented-list">
          {titles[state].map((title) => (
            <li key={title}>{title}</li>
          ))}
        </ul>
      </DemoSection>
    </>
  );
}
