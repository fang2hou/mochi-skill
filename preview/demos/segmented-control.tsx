import { Columns3, LayoutGrid, List } from "lucide-react";
import { useState } from "react";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "セグメント切り替え", zh: "分段选择", en: "Segmented control" },
  group: "inputs",
  order: 14,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    basicNote: "選択の下地がすべって移り、進む側の端が先に届きます。",
    sizes: "サイズ",
    sizesNote: "高さは 40、36、32 px です。",
    icons: "アイコンと文字",
    iconOnly: "アイコンだけ",
    counts: "件数",
    loading: "件数の読み込み中",
    disabled: "無効",
    option: "一部だけ無効",
    fill: "幅いっぱいに",
    fillNote: "右下の角を引くと幅が変わります。",
    scene: "一覧の絞り込み",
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
    filter: "状態で絞り込む",
    all: "すべて",
    open: "準備中",
    done: "終了",
    m1: "四半期の振り返り",
    m2: "新サービスの打ち合わせ",
    m3: "採用面談",
  },
  zh: {
    basic: "基本用法",
    basicNote: "底色滑到新位置，前沿先到。",
    sizes: "尺寸",
    sizesNote: "高度为 40、36、32 px。",
    icons: "图标加文字",
    iconOnly: "只有图标",
    counts: "带数量",
    loading: "数量加载中",
    disabled: "禁用",
    option: "禁用其中一项",
    fill: "占满整行",
    fillNote: "拖动右下角改变宽度。",
    scene: "筛选列表",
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
    filter: "按状态筛选",
    all: "全部",
    open: "准备中",
    done: "已结束",
    m1: "季度回顾",
    m2: "新服务讨论会",
    m3: "招聘面试",
  },
  en: {
    basic: "Basic",
    basicNote: "The ground slides to the new choice, its leading edge first.",
    sizes: "Sizes",
    sizesNote: "40, 36 and 32 px high.",
    icons: "Icon and text",
    iconOnly: "Icon only",
    counts: "With counts",
    loading: "Counts loading",
    disabled: "Disabled",
    option: "One option disabled",
    fill: "Across the whole width",
    fillNote: "Drag the lower right corner to change the width.",
    scene: "Filtering a list",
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
    filter: "Filter by status",
    all: "All",
    open: "Preparing",
    done: "Finished",
    m1: "Quarterly review",
    m2: "Meeting on the new service",
    m3: "Job interview",
  },
});

function Basic() {
  const t = useTexts(texts);
  const [period, setPeriod] = useState("week");
  return (
    <SegmentedControl
      label={t.period}
      options={[
        { value: "day", label: t.day },
        { value: "week", label: t.week },
        { value: "month", label: t.month },
      ]}
      value={period}
      onValueChange={setPeriod}
    />
  );
}

function Sizes() {
  const t = useTexts(texts);
  const [period, setPeriod] = useState("week");
  const options = [
    { value: "day", label: t.day },
    { value: "week", label: t.week },
    { value: "month", label: t.month },
    { value: "quarter", label: t.quarter },
  ];
  return (
    <Variants by="size" wide>
      <SegmentedControl
        size="large"
        label={t.period}
        options={options}
        value={period}
        onValueChange={setPeriod}
      />
      <SegmentedControl
        size="regular"
        label={t.period}
        options={options}
        value={period}
        onValueChange={setPeriod}
      />
      <SegmentedControl
        size="compact"
        label={t.period}
        options={options}
        value={period}
        onValueChange={setPeriod}
      />
    </Variants>
  );
}

function WithIcons() {
  const t = useTexts(texts);
  const [view, setView] = useState("list");
  return (
    <SegmentedControl
      label={t.view}
      options={[
        { value: "list", label: t.list, icon: List },
        { value: "grid", label: t.grid, icon: LayoutGrid },
        { value: "board", label: t.board, icon: Columns3 },
      ]}
      value={view}
      onValueChange={setView}
    />
  );
}

function IconOnly() {
  const t = useTexts(texts);
  const [view, setView] = useState("list");
  return (
    <SegmentedControl
      iconOnly
      label={t.view}
      options={[
        { value: "list", label: t.list, icon: List },
        { value: "grid", label: t.grid, icon: LayoutGrid },
        { value: "board", label: t.board, icon: Columns3 },
      ]}
      value={view}
      onValueChange={setView}
    />
  );
}

function Counts() {
  const t = useTexts(texts);
  const [state, setState] = useState("all");
  return (
    <SegmentedControl
      label={t.state}
      options={[
        { value: "all", label: t.all, count: 24 },
        { value: "open", label: t.open, count: 6 },
        { value: "done", label: t.done, count: 18 },
      ]}
      value={state}
      onValueChange={setState}
    />
  );
}

function Loading() {
  const t = useTexts(texts);
  const [state, setState] = useState("all");
  return (
    <SegmentedControl
      label={t.state}
      options={[
        { value: "all", label: t.all, count: "loading" },
        { value: "open", label: t.open, count: "loading" },
        { value: "done", label: t.done, count: "loading" },
      ]}
      value={state}
      onValueChange={setState}
    />
  );
}

function Disabled() {
  const t = useTexts(texts);
  return (
    <SegmentedControl
      disabled
      label={t.period}
      options={[
        { value: "day", label: t.day },
        { value: "week", label: t.week },
        { value: "month", label: t.month },
      ]}
      value="week"
      onValueChange={() => undefined}
    />
  );
}

function DisabledOption() {
  const t = useTexts(texts);
  const [period, setPeriod] = useState("day");
  return (
    <SegmentedControl
      label={t.period}
      options={[
        { value: "day", label: t.day },
        { value: "week", label: t.week },
        { value: "month", label: t.month, disabled: true },
      ]}
      value={period}
      onValueChange={setPeriod}
    />
  );
}

function Fill() {
  const t = useTexts(texts);
  const [period, setPeriod] = useState("week");
  return (
    <div
      style={{
        width: 420,
        minWidth: 200,
        paddingBottom: "var(--space-8)",
        overflow: "hidden",
        resize: "horizontal",
      }}
    >
      <SegmentedControl
        fill
        label={t.period}
        options={[
          { value: "day", label: t.day },
          { value: "week", label: t.week },
          { value: "month", label: t.month },
          { value: "quarter", label: t.quarter },
        ]}
        value={period}
        onValueChange={setPeriod}
      />
    </div>
  );
}

function Filtering() {
  const t = useTexts(texts);
  const [state, setState] = useState("all");
  const meetings = [
    { title: t.m1, state: "done" },
    { title: t.m2, state: "open" },
    { title: t.m3, state: "done" },
  ];
  return (
    <div style={{ display: "grid", justifyItems: "start", width: 420 }}>
      <SegmentedControl
        size="large"
        label={t.filter}
        options={[
          { value: "all", label: t.all, count: 24 },
          { value: "open", label: t.open, count: 6 },
          { value: "done", label: t.done, count: 18 },
        ]}
        value={state}
        onValueChange={setState}
      />
      <ul
        style={{
          height: 108,
          margin: 0,
          padding: "0 var(--space-6)",
          lineHeight: "36px",
          listStyle: "none",
        }}
      >
        {meetings
          .filter((meeting) => state === "all" || meeting.state === state)
          .map((meeting) => (
            <li key={meeting.title}>{meeting.title}</li>
          ))}
      </ul>
    </div>
  );
}

export default function SegmentedControlDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.basicNote} of={Basic} />
      <Example title={t.icons} of={WithIcons} />
      <Example title={t.iconOnly} of={IconOnly} />
      <Example title={t.counts} of={Counts} />
      <Example title={t.sizes} note={t.sizesNote} of={Sizes} />
      <Example title={t.loading} of={Loading} />
      <Example title={t.disabled} of={Disabled} />
      <Example title={t.option} of={DisabledOption} />
      <Example title={t.fill} note={t.fillNote} of={Fill} />
      <Example title={t.scene} of={Filtering} />
    </Examples>
  );
}
