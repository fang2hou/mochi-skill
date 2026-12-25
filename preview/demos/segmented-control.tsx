import { Columns3, LayoutGrid, List } from "lucide-react";
import { useState } from "react";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import type { SegmentedSize } from "../../registry/ui/segmented";
import { DemoRow, DemoSection, type DemoMeta } from "../src/demo";
import "./segmented-control.css";

export const meta: DemoMeta = { title: "分段选择", group: "输入", order: 14 };

const sizes: readonly (readonly [SegmentedSize, string])[] = [
  ["large", "40"],
  ["regular", "36"],
  ["compact", "32"],
];

const periods = [
  { value: "day", label: "日" },
  { value: "week", label: "週" },
  { value: "month", label: "月" },
  { value: "quarter", label: "四半期" },
] as const;

const views = [
  { value: "list", label: "リスト", icon: List },
  { value: "grid", label: "カード", icon: LayoutGrid },
  { value: "board", label: "ボード", icon: Columns3 },
] as const;

const states = [
  { value: "all", label: "すべて", count: 24 },
  { value: "open", label: "準備中", count: 6 },
  { value: "done", label: "終了", count: 18 },
] as const;

const loading = states.map((state) => ({
  ...state,
  count: "loading" as const,
}));

type Period = (typeof periods)[number]["value"];
type View = (typeof views)[number]["value"];
type State = (typeof states)[number]["value"];

const titles: Readonly<Record<State, readonly string[]>> = {
  all: ["四半期の振り返り", "新サービスの打ち合わせ", "採用面談"],
  open: ["新サービスの打ち合わせ"],
  done: ["四半期の振り返り", "採用面談"],
};

export default function SegmentedControlDemo() {
  const [period, setPeriod] = useState<Period>("week");
  const [view, setView] = useState<View>("list");
  const [state, setState] = useState<State>("all");
  return (
    <>
      <DemoSection title="尺寸" note="底色滑到新位置，前沿先到">
        {sizes.map(([size, height]) => (
          <DemoRow key={size} label={`${size} · ${height}px`}>
            <SegmentedControl
              label="期間"
              size={size}
              options={periods}
              value={period}
              onValueChange={setPeriod}
            />
          </DemoRow>
        ))}
      </DemoSection>
      <DemoSection title="图标与数量">
        <DemoRow label="图标加文字">
          <SegmentedControl
            label="表示"
            options={views}
            value={view}
            onValueChange={setView}
          />
        </DemoRow>
        <DemoRow label="只有图标">
          <SegmentedControl
            label="表示"
            iconOnly
            options={views}
            value={view}
            onValueChange={setView}
          />
        </DemoRow>
        <DemoRow label="加载中">
          <SegmentedControl
            label="状態"
            options={loading}
            value={state}
            onValueChange={setState}
          />
        </DemoRow>
        <DemoRow label="禁用">
          <SegmentedControl
            label="期間"
            disabled
            options={periods}
            value={period}
            onValueChange={setPeriod}
          />
        </DemoRow>
      </DemoSection>
      <DemoSection title="占满整行" note="拖动右下角改变宽度">
        <div className="pv-segmented-resize">
          <SegmentedControl
            label="期間"
            fill
            options={periods}
            value={period}
            onValueChange={setPeriod}
          />
        </div>
      </DemoSection>
      <DemoSection title="场景：筛选列表">
        <SegmentedControl
          label="状態で絞り込む"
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
