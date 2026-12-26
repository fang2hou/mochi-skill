import{Gc as e,Kc as t,Uc as n,ci as r,ia as i,mr as a,oi as o,pr as s,uc as c}from"./index-DxttYhgb.js";import{t as l}from"./list-CNLRU6J7.js";var u={name:`columns-3`,size:24,node:[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,key:`afitv7`}],[`path`,{d:`M9 3v18`,key:`fh3hqa`}],[`path`,{d:`M15 3v18`,key:`14nvp0`}]],aliases:[`panels-left-right`]};u.node;var d=n(u),f={name:`layout-grid`,size:24,node:[[`rect`,{width:`7`,height:`7`,x:`3`,y:`3`,rx:`1`,key:`1g98yp`}],[`rect`,{width:`7`,height:`7`,x:`14`,y:`3`,rx:`1`,key:`6d4xhi`}],[`rect`,{width:`7`,height:`7`,x:`14`,y:`14`,rx:`1`,key:`nxv5o0`}],[`rect`,{width:`7`,height:`7`,x:`3`,y:`14`,rx:`1`,key:`1bb6yr`}]]};f.node;var p=n(f),m=t(e(),1),h=c(),g={title:{ja:`セグメント切り替え`,zh:`分段选择`,en:`Segmented control`},group:`inputs`,order:14},_=o({ja:{sizes:`サイズ`,sizesNote:`選択の下地がすべって移り、進む側の端が先に届きます。`,period:`期間`,day:`日`,week:`週`,month:`月`,quarter:`四半期`,view:`表示`,list:`リスト`,grid:`カード`,board:`ボード`,state:`状態`,all:`すべて`,open:`準備中`,done:`終了`,icons:`アイコンと件数`,iconText:`アイコンと文字`,iconOnlyLabel:`アイコンだけ`,loadingLabel:`読み込み中`,disabled:`無効`,fill:`幅いっぱいに`,fillNote:`右下の角を引くと幅が変わります。`,scene:`一覧の絞り込み`,filter:`状態で絞り込む`,m1:`四半期の振り返り`,m2:`新サービスの打ち合わせ`,m3:`採用面談`},zh:{sizes:`尺寸`,sizesNote:`底色滑到新位置，前沿先到。`,period:`时间范围`,day:`日`,week:`周`,month:`月`,quarter:`季度`,view:`视图`,list:`列表`,grid:`卡片`,board:`看板`,state:`状态`,all:`全部`,open:`准备中`,done:`已结束`,icons:`图标与数量`,iconText:`图标加文字`,iconOnlyLabel:`只有图标`,loadingLabel:`加载中`,disabled:`禁用`,fill:`占满整行`,fillNote:`拖动右下角改变宽度。`,scene:`筛选列表`,filter:`按状态筛选`,m1:`季度回顾`,m2:`新服务讨论会`,m3:`招聘面试`},en:{sizes:`Sizes`,sizesNote:`The ground slides to the new choice, its leading edge first.`,period:`Period`,day:`Day`,week:`Week`,month:`Month`,quarter:`Quarter`,view:`View`,list:`List`,grid:`Cards`,board:`Board`,state:`Status`,all:`All`,open:`Preparing`,done:`Finished`,icons:`Icons and counts`,iconText:`Icon and text`,iconOnlyLabel:`Icon only`,loadingLabel:`Loading`,disabled:`Disabled`,fill:`Across the whole width`,fillNote:`Drag the lower right corner to change the width.`,scene:`Filtering a list`,filter:`Filter by status`,m1:`Quarterly review`,m2:`Meeting on the new service`,m3:`Job interview`}}),v=[[`large`,`40`],[`regular`,`36`],[`compact`,`32`]];function y(){let e=r(_),t=[{value:`day`,label:e.day},{value:`week`,label:e.week},{value:`month`,label:e.month},{value:`quarter`,label:e.quarter}],n=[{value:`list`,label:e.list,icon:l},{value:`grid`,label:e.grid,icon:p},{value:`board`,label:e.board,icon:d}],o=[{value:`all`,label:e.all,count:24},{value:`open`,label:e.open,count:6},{value:`done`,label:e.done,count:18}],c=o.map(e=>({...e,count:`loading`})),u={all:[e.m1,e.m2,e.m3],open:[e.m2],done:[e.m1,e.m3]},[f,g]=(0,m.useState)(`week`),[y,b]=(0,m.useState)(`list`),[x,S]=(0,m.useState)(`all`);return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(a,{title:e.sizes,props:[`size`],note:e.sizesNote,code:{ja:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";
import { type SegmentedSize } from "./ui/segmented";

const sizes: readonly (readonly [SegmentedSize, string])[] = [
  ["large", "40"],
  ["regular", "36"],
  ["compact", "32"],
];

type Period = "day" | "week" | "month" | "quarter";

const periods = [
  { value: "day", label: "日" },
  { value: "week", label: "週" },
  { value: "month", label: "月" },
  { value: "quarter", label: "四半期" },
] as const;
const [period, setPeriod] = useState<Period>("week");

{sizes.map(([size, height]) => (
  <div key={size}>
    <SegmentedControl
      label="期間"
      size={size}
      options={periods}
      value={period}
      onValueChange={setPeriod}
    />
  </div>
))}`,zh:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";
import { type SegmentedSize } from "./ui/segmented";

const sizes: readonly (readonly [SegmentedSize, string])[] = [
  ["large", "40"],
  ["regular", "36"],
  ["compact", "32"],
];

type Period = "day" | "week" | "month" | "quarter";

const periods = [
  { value: "day", label: "日" },
  { value: "week", label: "周" },
  { value: "month", label: "月" },
  { value: "quarter", label: "季度" },
] as const;
const [period, setPeriod] = useState<Period>("week");

{sizes.map(([size, height]) => (
  <div key={size}>
    <SegmentedControl
      label="时间范围"
      size={size}
      options={periods}
      value={period}
      onValueChange={setPeriod}
    />
  </div>
))}`,en:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";
import { type SegmentedSize } from "./ui/segmented";

const sizes: readonly (readonly [SegmentedSize, string])[] = [
  ["large", "40"],
  ["regular", "36"],
  ["compact", "32"],
];

type Period = "day" | "week" | "month" | "quarter";

const periods = [
  { value: "day", label: "Day" },
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
  { value: "quarter", label: "Quarter" },
] as const;
const [period, setPeriod] = useState<Period>("week");

{sizes.map(([size, height]) => (
  <div key={size}>
    <SegmentedControl
      label="Period"
      size={size}
      options={periods}
      value={period}
      onValueChange={setPeriod}
    />
  </div>
))}`},children:v.map(([n,r])=>(0,h.jsx)(s,{name:n,measure:`${r} px`,children:(0,h.jsx)(i,{label:e.period,size:n,options:t,value:f,onValueChange:g})},n))}),(0,h.jsxs)(a,{title:e.icons,code:{ja:`import { Columns3, LayoutGrid, List } from "lucide-react";
import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

type Period = "day" | "week" | "month" | "quarter";

type View = "list" | "grid" | "board";

type State = "all" | "open" | "done";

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
const titles: Readonly<Record<State, readonly string[]>> = {
  all: ["四半期の振り返り", "新サービスの打ち合わせ", "採用面談"],
  open: ["新サービスの打ち合わせ"],
  done: ["四半期の振り返り", "採用面談"],
};
const [period, setPeriod] = useState<Period>("week");
const [view, setView] = useState<View>("list");
const [state, setState] = useState<State>("all");

<SegmentedControl
  label="表示"
  options={views}
  value={view}
  onValueChange={setView}
/>

<SegmentedControl
  label="表示"
  iconOnly
  options={views}
  value={view}
  onValueChange={setView}
/>

<SegmentedControl
  label="状態"
  options={loading}
  value={state}
  onValueChange={setState}
/>

<SegmentedControl
  label="期間"
  disabled
  options={periods}
  value={period}
  onValueChange={setPeriod}
/>`,zh:`import { Columns3, LayoutGrid, List } from "lucide-react";
import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

type Period = "day" | "week" | "month" | "quarter";

type View = "list" | "grid" | "board";

type State = "all" | "open" | "done";

const periods = [
  { value: "day", label: "日" },
  { value: "week", label: "周" },
  { value: "month", label: "月" },
  { value: "quarter", label: "季度" },
] as const;
const views = [
  { value: "list", label: "列表", icon: List },
  { value: "grid", label: "卡片", icon: LayoutGrid },
  { value: "board", label: "看板", icon: Columns3 },
] as const;
const states = [
  { value: "all", label: "全部", count: 24 },
  { value: "open", label: "准备中", count: 6 },
  { value: "done", label: "已结束", count: 18 },
] as const;
const loading = states.map((state) => ({
  ...state,
  count: "loading" as const,
}));
const titles: Readonly<Record<State, readonly string[]>> = {
  all: ["季度回顾", "新服务讨论会", "招聘面试"],
  open: ["新服务讨论会"],
  done: ["季度回顾", "招聘面试"],
};
const [period, setPeriod] = useState<Period>("week");
const [view, setView] = useState<View>("list");
const [state, setState] = useState<State>("all");

<SegmentedControl
  label="视图"
  options={views}
  value={view}
  onValueChange={setView}
/>

<SegmentedControl
  label="视图"
  iconOnly
  options={views}
  value={view}
  onValueChange={setView}
/>

<SegmentedControl
  label="状态"
  options={loading}
  value={state}
  onValueChange={setState}
/>

<SegmentedControl
  label="时间范围"
  disabled
  options={periods}
  value={period}
  onValueChange={setPeriod}
/>`,en:`import { Columns3, LayoutGrid, List } from "lucide-react";
import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

type Period = "day" | "week" | "month" | "quarter";

type View = "list" | "grid" | "board";

type State = "all" | "open" | "done";

const periods = [
  { value: "day", label: "Day" },
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
  { value: "quarter", label: "Quarter" },
] as const;
const views = [
  { value: "list", label: "List", icon: List },
  { value: "grid", label: "Cards", icon: LayoutGrid },
  { value: "board", label: "Board", icon: Columns3 },
] as const;
const states = [
  { value: "all", label: "All", count: 24 },
  { value: "open", label: "Preparing", count: 6 },
  { value: "done", label: "Finished", count: 18 },
] as const;
const loading = states.map((state) => ({
  ...state,
  count: "loading" as const,
}));
const titles: Readonly<Record<State, readonly string[]>> = {
  all: ["Quarterly review", "Meeting on the new service", "Job interview"],
  open: ["Meeting on the new service"],
  done: ["Quarterly review", "Job interview"],
};
const [period, setPeriod] = useState<Period>("week");
const [view, setView] = useState<View>("list");
const [state, setState] = useState<State>("all");

<SegmentedControl
  label="View"
  options={views}
  value={view}
  onValueChange={setView}
/>

<SegmentedControl
  label="View"
  iconOnly
  options={views}
  value={view}
  onValueChange={setView}
/>

<SegmentedControl
  label="Status"
  options={loading}
  value={state}
  onValueChange={setState}
/>

<SegmentedControl
  label="Period"
  disabled
  options={periods}
  value={period}
  onValueChange={setPeriod}
/>`},children:[(0,h.jsx)(s,{label:e.iconText,children:(0,h.jsx)(i,{label:e.view,options:n,value:y,onValueChange:b})}),(0,h.jsx)(s,{label:e.iconOnlyLabel,name:`iconOnly`,children:(0,h.jsx)(i,{label:e.view,iconOnly:!0,options:n,value:y,onValueChange:b})}),(0,h.jsx)(s,{label:e.loadingLabel,children:(0,h.jsx)(i,{label:e.state,options:c,value:x,onValueChange:S})}),(0,h.jsx)(s,{label:e.disabled,children:(0,h.jsx)(i,{label:e.period,disabled:!0,options:t,value:f,onValueChange:g})})]}),(0,h.jsx)(a,{title:e.fill,props:[`fill`],note:e.fillNote,code:{ja:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

type Period = "day" | "week" | "month" | "quarter";

const periods = [
  { value: "day", label: "日" },
  { value: "week", label: "週" },
  { value: "month", label: "月" },
  { value: "quarter", label: "四半期" },
] as const;
const [period, setPeriod] = useState<Period>("week");

<div>
  <SegmentedControl
    label="期間"
    fill
    options={periods}
    value={period}
    onValueChange={setPeriod}
  />
</div>`,zh:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

type Period = "day" | "week" | "month" | "quarter";

const periods = [
  { value: "day", label: "日" },
  { value: "week", label: "周" },
  { value: "month", label: "月" },
  { value: "quarter", label: "季度" },
] as const;
const [period, setPeriod] = useState<Period>("week");

<div>
  <SegmentedControl
    label="时间范围"
    fill
    options={periods}
    value={period}
    onValueChange={setPeriod}
  />
</div>`,en:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

type Period = "day" | "week" | "month" | "quarter";

const periods = [
  { value: "day", label: "Day" },
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
  { value: "quarter", label: "Quarter" },
] as const;
const [period, setPeriod] = useState<Period>("week");

<div>
  <SegmentedControl
    label="Period"
    fill
    options={periods}
    value={period}
    onValueChange={setPeriod}
  />
</div>`},children:(0,h.jsx)(`div`,{className:`pv-segmented-resize`,children:(0,h.jsx)(i,{label:e.period,fill:!0,options:t,value:f,onValueChange:g})})}),(0,h.jsxs)(a,{title:e.scene,code:{ja:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

type State = "all" | "open" | "done";

const states = [
  { value: "all", label: "すべて", count: 24 },
  { value: "open", label: "準備中", count: 6 },
  { value: "done", label: "終了", count: 18 },
] as const;
const titles: Readonly<Record<State, readonly string[]>> = {
  all: ["四半期の振り返り", "新サービスの打ち合わせ", "採用面談"],
  open: ["新サービスの打ち合わせ"],
  done: ["四半期の振り返り", "採用面談"],
};
const [state, setState] = useState<State>("all");

<SegmentedControl
  label="状態で絞り込む"
  size="large"
  options={states}
  value={state}
  onValueChange={setState}
/>
<ul>
  {titles[state].map((title) => (
    <li key={title}>{title}</li>
  ))}
</ul>`,zh:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

type State = "all" | "open" | "done";

const states = [
  { value: "all", label: "全部", count: 24 },
  { value: "open", label: "准备中", count: 6 },
  { value: "done", label: "已结束", count: 18 },
] as const;
const titles: Readonly<Record<State, readonly string[]>> = {
  all: ["季度回顾", "新服务讨论会", "招聘面试"],
  open: ["新服务讨论会"],
  done: ["季度回顾", "招聘面试"],
};
const [state, setState] = useState<State>("all");

<SegmentedControl
  label="按状态筛选"
  size="large"
  options={states}
  value={state}
  onValueChange={setState}
/>
<ul>
  {titles[state].map((title) => (
    <li key={title}>{title}</li>
  ))}
</ul>`,en:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

type State = "all" | "open" | "done";

const states = [
  { value: "all", label: "All", count: 24 },
  { value: "open", label: "Preparing", count: 6 },
  { value: "done", label: "Finished", count: 18 },
] as const;
const titles: Readonly<Record<State, readonly string[]>> = {
  all: ["Quarterly review", "Meeting on the new service", "Job interview"],
  open: ["Meeting on the new service"],
  done: ["Quarterly review", "Job interview"],
};
const [state, setState] = useState<State>("all");

<SegmentedControl
  label="Filter by status"
  size="large"
  options={states}
  value={state}
  onValueChange={setState}
/>
<ul>
  {titles[state].map((title) => (
    <li key={title}>{title}</li>
  ))}
</ul>`},children:[(0,h.jsx)(i,{label:e.filter,size:`large`,className:`pv-segmented-filter`,options:o,value:x,onValueChange:S}),(0,h.jsx)(`ul`,{className:`pv-segmented-list`,children:u[x].map(e=>(0,h.jsx)(`li`,{children:e},e))})]})]})}export{y as default,g as meta};