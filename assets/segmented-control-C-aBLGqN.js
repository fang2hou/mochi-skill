import{$c as e,Qc as t,Xc as n,ci as r,dr as i,fr as a,oa as o,pc as s,pr as c,ui as l}from"./index-BarDOCiV.js";import{t as u}from"./list-Ccrt2YR7.js";var d={name:`columns-3`,size:24,node:[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,key:`afitv7`}],[`path`,{d:`M9 3v18`,key:`fh3hqa`}],[`path`,{d:`M15 3v18`,key:`14nvp0`}]],aliases:[`panels-left-right`]};d.node;var f=n(d),p={name:`layout-grid`,size:24,node:[[`rect`,{width:`7`,height:`7`,x:`3`,y:`3`,rx:`1`,key:`1g98yp`}],[`rect`,{width:`7`,height:`7`,x:`14`,y:`3`,rx:`1`,key:`6d4xhi`}],[`rect`,{width:`7`,height:`7`,x:`14`,y:`14`,rx:`1`,key:`nxv5o0`}],[`rect`,{width:`7`,height:`7`,x:`3`,y:`14`,rx:`1`,key:`1bb6yr`}]]};p.node;var m=n(p),h=e(t(),1),g=s(),_={title:{ja:`セグメント切り替え`,zh:`分段选择`,en:`Segmented control`},group:`inputs`,order:14},v=r({ja:{basic:`基本`,basicNote:`選択の下地がすべって移り、進む側の端が先に届きます。`,sizes:`サイズ`,sizesNote:`高さは 40、36、32 px です。`,icons:`アイコンと文字`,iconOnly:`アイコンだけ`,counts:`件数`,loading:`件数の読み込み中`,disabled:`無効`,option:`一部だけ無効`,fill:`幅いっぱいに`,fillNote:`右下の角を引くと幅が変わります。`,scene:`一覧の絞り込み`,period:`期間`,day:`日`,week:`週`,month:`月`,quarter:`四半期`,view:`表示`,list:`リスト`,grid:`カード`,board:`ボード`,state:`状態`,filter:`状態で絞り込む`,all:`すべて`,open:`準備中`,done:`終了`,m1:`四半期の振り返り`,m2:`新サービスの打ち合わせ`,m3:`採用面談`},zh:{basic:`基本用法`,basicNote:`底色滑到新位置，前沿先到。`,sizes:`尺寸`,sizesNote:`高度为 40、36、32 px。`,icons:`图标加文字`,iconOnly:`只有图标`,counts:`带数量`,loading:`数量加载中`,disabled:`禁用`,option:`禁用其中一项`,fill:`占满整行`,fillNote:`拖动右下角改变宽度。`,scene:`筛选列表`,period:`时间范围`,day:`日`,week:`周`,month:`月`,quarter:`季度`,view:`视图`,list:`列表`,grid:`卡片`,board:`看板`,state:`状态`,filter:`按状态筛选`,all:`全部`,open:`准备中`,done:`已结束`,m1:`季度回顾`,m2:`新服务讨论会`,m3:`招聘面试`},en:{basic:`Basic`,basicNote:`The ground slides to the new choice, its leading edge first.`,sizes:`Sizes`,sizesNote:`40, 36 and 32 px high.`,icons:`Icon and text`,iconOnly:`Icon only`,counts:`With counts`,loading:`Counts loading`,disabled:`Disabled`,option:`One option disabled`,fill:`Across the whole width`,fillNote:`Drag the lower right corner to change the width.`,scene:`Filtering a list`,period:`Period`,day:`Day`,week:`Week`,month:`Month`,quarter:`Quarter`,view:`View`,list:`List`,grid:`Cards`,board:`Board`,state:`Status`,filter:`Filter by status`,all:`All`,open:`Preparing`,done:`Finished`,m1:`Quarterly review`,m2:`Meeting on the new service`,m3:`Job interview`}});function y(){let e=l(v),[t,n]=(0,h.useState)(`week`);return(0,g.jsx)(o,{label:e.period,options:[{value:`day`,label:e.day},{value:`week`,label:e.week},{value:`month`,label:e.month}],value:t,onValueChange:n})}function b(){let e=l(v),[t,n]=(0,h.useState)(`week`),r=[{value:`day`,label:e.day},{value:`week`,label:e.week},{value:`month`,label:e.month}];return(0,g.jsxs)(c,{by:`size`,wide:!0,children:[(0,g.jsx)(o,{size:`large`,label:e.period,options:r,value:t,onValueChange:n}),(0,g.jsx)(o,{size:`regular`,label:e.period,options:r,value:t,onValueChange:n}),(0,g.jsx)(o,{size:`compact`,label:e.period,options:r,value:t,onValueChange:n})]})}function x(){let e=l(v),[t,n]=(0,h.useState)(`list`);return(0,g.jsx)(o,{label:e.view,options:[{value:`list`,label:e.list,icon:u},{value:`grid`,label:e.grid,icon:m},{value:`board`,label:e.board,icon:f}],value:t,onValueChange:n})}function S(){let e=l(v),[t,n]=(0,h.useState)(`list`);return(0,g.jsx)(o,{iconOnly:!0,label:e.view,options:[{value:`list`,label:e.list,icon:u},{value:`grid`,label:e.grid,icon:m},{value:`board`,label:e.board,icon:f}],value:t,onValueChange:n})}function C(){let e=l(v),[t,n]=(0,h.useState)(`all`);return(0,g.jsx)(o,{label:e.state,options:[{value:`all`,label:e.all,count:24},{value:`open`,label:e.open,count:6},{value:`done`,label:e.done,count:18}],value:t,onValueChange:n})}function w(){let e=l(v),[t,n]=(0,h.useState)(`all`);return(0,g.jsx)(o,{label:e.state,options:[{value:`all`,label:e.all,count:`loading`},{value:`open`,label:e.open,count:`loading`},{value:`done`,label:e.done,count:`loading`}],value:t,onValueChange:n})}function T(){let e=l(v);return(0,g.jsx)(o,{disabled:!0,label:e.period,options:[{value:`day`,label:e.day},{value:`week`,label:e.week},{value:`month`,label:e.month}],value:`week`,onValueChange:()=>void 0})}function E(){let e=l(v),[t,n]=(0,h.useState)(`day`);return(0,g.jsx)(o,{label:e.period,options:[{value:`day`,label:e.day},{value:`week`,label:e.week},{value:`month`,label:e.month,disabled:!0}],value:t,onValueChange:n})}function D(){let e=l(v),[t,n]=(0,h.useState)(`week`);return(0,g.jsx)(`div`,{style:{width:420,minWidth:200,paddingBottom:`var(--space-8)`,overflow:`hidden`,resize:`horizontal`},children:(0,g.jsx)(o,{fill:!0,label:e.period,options:[{value:`day`,label:e.day},{value:`week`,label:e.week},{value:`month`,label:e.month},{value:`quarter`,label:e.quarter}],value:t,onValueChange:n})})}function O(){let e=l(v),[t,n]=(0,h.useState)(`all`),r=[{title:e.m1,state:`done`},{title:e.m2,state:`open`},{title:e.m3,state:`done`}];return(0,g.jsxs)(`div`,{style:{display:`grid`,justifyItems:`start`,width:420},children:[(0,g.jsx)(o,{size:`large`,label:e.filter,options:[{value:`all`,label:e.all,count:24},{value:`open`,label:e.open,count:6},{value:`done`,label:e.done,count:18}],value:t,onValueChange:n}),(0,g.jsx)(`ul`,{style:{height:108,margin:0,padding:`0 var(--space-6)`,lineHeight:`36px`,listStyle:`none`},children:r.filter(e=>t===`all`||e.state===t).map(e=>(0,g.jsx)(`li`,{children:e.title},e.title))})]})}function k(){let e=l(v);return(0,g.jsxs)(a,{children:[(0,g.jsx)(i,{id:`basic`,code:{ja:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function Basic() {
  const [period, setPeriod] = useState("week");
  return (
    <SegmentedControl
      label="期間"
      options={[
        { value: "day", label: "日" },
        { value: "week", label: "週" },
        { value: "month", label: "月" },
      ]}
      value={period}
      onValueChange={setPeriod}
    />
  );
}`,zh:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function Basic() {
  const [period, setPeriod] = useState("week");
  return (
    <SegmentedControl
      label="时间范围"
      options={[
        { value: "day", label: "日" },
        { value: "week", label: "周" },
        { value: "month", label: "月" },
      ]}
      value={period}
      onValueChange={setPeriod}
    />
  );
}`,en:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function Basic() {
  const [period, setPeriod] = useState("week");
  return (
    <SegmentedControl
      label="Period"
      options={[
        { value: "day", label: "Day" },
        { value: "week", label: "Week" },
        { value: "month", label: "Month" },
      ]}
      value={period}
      onValueChange={setPeriod}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.basic,note:e.basicNote,of:y}),(0,g.jsx)(i,{id:`with-icons`,code:{ja:`import { Columns3, LayoutGrid, List } from "lucide-react";
import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function WithIcons() {
  const [view, setView] = useState("list");
  return (
    <SegmentedControl
      label="表示"
      options={[
        { value: "list", label: "リスト", icon: List },
        { value: "grid", label: "カード", icon: LayoutGrid },
        { value: "board", label: "ボード", icon: Columns3 },
      ]}
      value={view}
      onValueChange={setView}
    />
  );
}`,zh:`import { Columns3, LayoutGrid, List } from "lucide-react";
import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function WithIcons() {
  const [view, setView] = useState("list");
  return (
    <SegmentedControl
      label="视图"
      options={[
        { value: "list", label: "列表", icon: List },
        { value: "grid", label: "卡片", icon: LayoutGrid },
        { value: "board", label: "看板", icon: Columns3 },
      ]}
      value={view}
      onValueChange={setView}
    />
  );
}`,en:`import { Columns3, LayoutGrid, List } from "lucide-react";
import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function WithIcons() {
  const [view, setView] = useState("list");
  return (
    <SegmentedControl
      label="View"
      options={[
        { value: "list", label: "List", icon: List },
        { value: "grid", label: "Cards", icon: LayoutGrid },
        { value: "board", label: "Board", icon: Columns3 },
      ]}
      value={view}
      onValueChange={setView}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.icons,of:x}),(0,g.jsx)(i,{id:`icon-only`,code:{ja:`import { Columns3, LayoutGrid, List } from "lucide-react";
import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function IconOnly() {
  const [view, setView] = useState("list");
  return (
    <SegmentedControl
      iconOnly
      label="表示"
      options={[
        { value: "list", label: "リスト", icon: List },
        { value: "grid", label: "カード", icon: LayoutGrid },
        { value: "board", label: "ボード", icon: Columns3 },
      ]}
      value={view}
      onValueChange={setView}
    />
  );
}`,zh:`import { Columns3, LayoutGrid, List } from "lucide-react";
import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function IconOnly() {
  const [view, setView] = useState("list");
  return (
    <SegmentedControl
      iconOnly
      label="视图"
      options={[
        { value: "list", label: "列表", icon: List },
        { value: "grid", label: "卡片", icon: LayoutGrid },
        { value: "board", label: "看板", icon: Columns3 },
      ]}
      value={view}
      onValueChange={setView}
    />
  );
}`,en:`import { Columns3, LayoutGrid, List } from "lucide-react";
import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function IconOnly() {
  const [view, setView] = useState("list");
  return (
    <SegmentedControl
      iconOnly
      label="View"
      options={[
        { value: "list", label: "List", icon: List },
        { value: "grid", label: "Cards", icon: LayoutGrid },
        { value: "board", label: "Board", icon: Columns3 },
      ]}
      value={view}
      onValueChange={setView}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.iconOnly,of:S}),(0,g.jsx)(i,{id:`counts`,code:{ja:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function Counts() {
  const [state, setState] = useState("all");
  return (
    <SegmentedControl
      label="状態"
      options={[
        { value: "all", label: "すべて", count: 24 },
        { value: "open", label: "準備中", count: 6 },
        { value: "done", label: "終了", count: 18 },
      ]}
      value={state}
      onValueChange={setState}
    />
  );
}`,zh:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function Counts() {
  const [state, setState] = useState("all");
  return (
    <SegmentedControl
      label="状态"
      options={[
        { value: "all", label: "全部", count: 24 },
        { value: "open", label: "准备中", count: 6 },
        { value: "done", label: "已结束", count: 18 },
      ]}
      value={state}
      onValueChange={setState}
    />
  );
}`,en:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function Counts() {
  const [state, setState] = useState("all");
  return (
    <SegmentedControl
      label="Status"
      options={[
        { value: "all", label: "All", count: 24 },
        { value: "open", label: "Preparing", count: 6 },
        { value: "done", label: "Finished", count: 18 },
      ]}
      value={state}
      onValueChange={setState}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.counts,of:C}),(0,g.jsx)(i,{id:`sizes`,code:{ja:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function Sizes() {
  const [period, setPeriod] = useState("week");
  const options = [
    { value: "day", label: "日" },
    { value: "week", label: "週" },
    { value: "month", label: "月" },
  ];
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <SegmentedControl
        size="large"
        label="期間"
        options={options}
        value={period}
        onValueChange={setPeriod}
      />
      <SegmentedControl
        size="regular"
        label="期間"
        options={options}
        value={period}
        onValueChange={setPeriod}
      />
      <SegmentedControl
        size="compact"
        label="期間"
        options={options}
        value={period}
        onValueChange={setPeriod}
      />
    </div>
  );
}`,zh:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function Sizes() {
  const [period, setPeriod] = useState("week");
  const options = [
    { value: "day", label: "日" },
    { value: "week", label: "周" },
    { value: "month", label: "月" },
  ];
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <SegmentedControl
        size="large"
        label="时间范围"
        options={options}
        value={period}
        onValueChange={setPeriod}
      />
      <SegmentedControl
        size="regular"
        label="时间范围"
        options={options}
        value={period}
        onValueChange={setPeriod}
      />
      <SegmentedControl
        size="compact"
        label="时间范围"
        options={options}
        value={period}
        onValueChange={setPeriod}
      />
    </div>
  );
}`,en:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function Sizes() {
  const [period, setPeriod] = useState("week");
  const options = [
    { value: "day", label: "Day" },
    { value: "week", label: "Week" },
    { value: "month", label: "Month" },
  ];
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <SegmentedControl
        size="large"
        label="Period"
        options={options}
        value={period}
        onValueChange={setPeriod}
      />
      <SegmentedControl
        size="regular"
        label="Period"
        options={options}
        value={period}
        onValueChange={setPeriod}
      />
      <SegmentedControl
        size="compact"
        label="Period"
        options={options}
        value={period}
        onValueChange={setPeriod}
      />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.sizes,note:e.sizesNote,of:b}),(0,g.jsx)(i,{id:`loading`,code:{ja:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function Loading() {
  const [state, setState] = useState("all");
  return (
    <SegmentedControl
      label="状態"
      options={[
        { value: "all", label: "すべて", count: "loading" },
        { value: "open", label: "準備中", count: "loading" },
        { value: "done", label: "終了", count: "loading" },
      ]}
      value={state}
      onValueChange={setState}
    />
  );
}`,zh:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function Loading() {
  const [state, setState] = useState("all");
  return (
    <SegmentedControl
      label="状态"
      options={[
        { value: "all", label: "全部", count: "loading" },
        { value: "open", label: "准备中", count: "loading" },
        { value: "done", label: "已结束", count: "loading" },
      ]}
      value={state}
      onValueChange={setState}
    />
  );
}`,en:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function Loading() {
  const [state, setState] = useState("all");
  return (
    <SegmentedControl
      label="Status"
      options={[
        { value: "all", label: "All", count: "loading" },
        { value: "open", label: "Preparing", count: "loading" },
        { value: "done", label: "Finished", count: "loading" },
      ]}
      value={state}
      onValueChange={setState}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.loading,of:w}),(0,g.jsx)(i,{id:`disabled`,code:{ja:`import { SegmentedControl } from "./ui/segmented-control";

export function Disabled() {
  return (
    <SegmentedControl
      disabled
      label="期間"
      options={[
        { value: "day", label: "日" },
        { value: "week", label: "週" },
        { value: "month", label: "月" },
      ]}
      value="week"
      onValueChange={() => undefined}
    />
  );
}`,zh:`import { SegmentedControl } from "./ui/segmented-control";

export function Disabled() {
  return (
    <SegmentedControl
      disabled
      label="时间范围"
      options={[
        { value: "day", label: "日" },
        { value: "week", label: "周" },
        { value: "month", label: "月" },
      ]}
      value="week"
      onValueChange={() => undefined}
    />
  );
}`,en:`import { SegmentedControl } from "./ui/segmented-control";

export function Disabled() {
  return (
    <SegmentedControl
      disabled
      label="Period"
      options={[
        { value: "day", label: "Day" },
        { value: "week", label: "Week" },
        { value: "month", label: "Month" },
      ]}
      value="week"
      onValueChange={() => undefined}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.disabled,of:T}),(0,g.jsx)(i,{id:`disabled-option`,code:{ja:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function DisabledOption() {
  const [period, setPeriod] = useState("day");
  return (
    <SegmentedControl
      label="期間"
      options={[
        { value: "day", label: "日" },
        { value: "week", label: "週" },
        { value: "month", label: "月", disabled: true },
      ]}
      value={period}
      onValueChange={setPeriod}
    />
  );
}`,zh:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function DisabledOption() {
  const [period, setPeriod] = useState("day");
  return (
    <SegmentedControl
      label="时间范围"
      options={[
        { value: "day", label: "日" },
        { value: "week", label: "周" },
        { value: "month", label: "月", disabled: true },
      ]}
      value={period}
      onValueChange={setPeriod}
    />
  );
}`,en:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function DisabledOption() {
  const [period, setPeriod] = useState("day");
  return (
    <SegmentedControl
      label="Period"
      options={[
        { value: "day", label: "Day" },
        { value: "week", label: "Week" },
        { value: "month", label: "Month", disabled: true },
      ]}
      value={period}
      onValueChange={setPeriod}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.option,of:E}),(0,g.jsx)(i,{id:`fill`,code:{ja:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function Fill() {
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
        label="期間"
        options={[
          { value: "day", label: "日" },
          { value: "week", label: "週" },
          { value: "month", label: "月" },
          { value: "quarter", label: "四半期" },
        ]}
        value={period}
        onValueChange={setPeriod}
      />
    </div>
  );
}`,zh:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function Fill() {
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
        label="时间范围"
        options={[
          { value: "day", label: "日" },
          { value: "week", label: "周" },
          { value: "month", label: "月" },
          { value: "quarter", label: "季度" },
        ]}
        value={period}
        onValueChange={setPeriod}
      />
    </div>
  );
}`,en:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function Fill() {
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
        label="Period"
        options={[
          { value: "day", label: "Day" },
          { value: "week", label: "Week" },
          { value: "month", label: "Month" },
          { value: "quarter", label: "Quarter" },
        ]}
        value={period}
        onValueChange={setPeriod}
      />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.fill,note:e.fillNote,of:D}),(0,g.jsx)(i,{id:`filtering`,code:{ja:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function Filtering() {
  const [state, setState] = useState("all");
  const meetings = [
    { title: "四半期の振り返り", state: "done" },
    { title: "新サービスの打ち合わせ", state: "open" },
    { title: "採用面談", state: "done" },
  ];
  return (
    <div style={{ display: "grid", justifyItems: "start", width: 420 }}>
      <SegmentedControl
        size="large"
        label="状態で絞り込む"
        options={[
          { value: "all", label: "すべて", count: 24 },
          { value: "open", label: "準備中", count: 6 },
          { value: "done", label: "終了", count: 18 },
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
}`,zh:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function Filtering() {
  const [state, setState] = useState("all");
  const meetings = [
    { title: "季度回顾", state: "done" },
    { title: "新服务讨论会", state: "open" },
    { title: "招聘面试", state: "done" },
  ];
  return (
    <div style={{ display: "grid", justifyItems: "start", width: 420 }}>
      <SegmentedControl
        size="large"
        label="按状态筛选"
        options={[
          { value: "all", label: "全部", count: 24 },
          { value: "open", label: "准备中", count: 6 },
          { value: "done", label: "已结束", count: 18 },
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
}`,en:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";

export function Filtering() {
  const [state, setState] = useState("all");
  const meetings = [
    { title: "Quarterly review", state: "done" },
    { title: "Meeting on the new service", state: "open" },
    { title: "Job interview", state: "done" },
  ];
  return (
    <div style={{ display: "grid", justifyItems: "start", width: 420 }}>
      <SegmentedControl
        size="large"
        label="Filter by status"
        options={[
          { value: "all", label: "All", count: 24 },
          { value: "open", label: "Preparing", count: 6 },
          { value: "done", label: "Finished", count: 18 },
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
}`},needs:{parts:[],packages:[]},title:e.scene,of:O})]})}export{k as default,_ as meta};