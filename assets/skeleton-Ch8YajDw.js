import{Pr as e,Ps as t,Qc as n,T as r,Zc as i,ci as a,dc as o,dr as s,fc as c,fr as l,pr as u,sa as d,ui as f,ws as p}from"./index-C4WDyg1P.js";var m=n(i(),1),h=c(),g={title:{ja:`スケルトン`,zh:`骨架屏`,en:`Skeleton`},group:`display`,order:7},_=a({ja:{basic:`基本`,preparing:`準備中`,ready:`確認済み`,shape:`形`,scene:`読み込み中の一覧`,sceneNote:`届く内容と同じ場所を占めるので、切り替えても行の高さも列もボタンも動きません。`,show:`内容を表示`,back:`読み込み中に戻す`,compare:`重ねて比べる`,first:`新サービスの導入相談`,second:`月次レビュー`,third:`採用計画のすり合わせ`,sato:`佐藤 美咲`,takahashi:`高橋 健`,nakamura:`中村 葵`},zh:{basic:`基本用法`,preparing:`准备中`,ready:`已确认`,shape:`形状`,scene:`加载中的列表`,sceneNote:`骨架占的正是内容的位置，切换时行高、列和按钮都不动。`,show:`显示内容`,back:`回到加载中`,compare:`叠在一起比较`,first:`新服务上线咨询`,second:`月度回顾`,third:`对齐招聘计划`,sato:`林 晓雯`,takahashi:`陈 宇`,nakamura:`王 思远`},en:{basic:`Basic`,preparing:`Preparing`,ready:`Confirmed`,shape:`Shape`,scene:`A list while it loads`,sceneNote:`It takes the very place of what will arrive, so rows, columns and buttons stay put.`,show:`Show content`,back:`Back to loading`,compare:`Lay one over the other`,first:`Launch of the new service`,second:`Monthly review`,third:`Hiring plan`,sato:`Maya Reed`,takahashi:`Owen Clarke`,nakamura:`Ines Duarte`}});function v(){return(0,h.jsxs)(`div`,{style:{width:240},children:[(0,h.jsx)(d,{width:180,height:12,line:22}),(0,h.jsx)(d,{width:96,height:10,line:18})]})}function y(){return(0,h.jsxs)(u,{by:`radius`,children:[(0,h.jsx)(d,{width:180,radius:`text`}),(0,h.jsx)(d,{width:64,height:20,radius:`tag`}),(0,h.jsx)(d,{width:96,height:36,radius:`button`}),(0,h.jsx)(d,{width:36,height:36,radius:`button`}),(0,h.jsx)(d,{width:180,height:6,radius:`full`})]})}var b={display:`grid`,gridTemplateColumns:`minmax(0, 1fr) 84px 56px`,alignItems:`center`,gap:`var(--space-6)`,height:60,borderTop:`1px solid var(--color-border)`},x={gridArea:`1 / 1`,margin:0,padding:0,listStyle:`none`};function S(){return(0,h.jsxs)(`li`,{style:b,children:[(0,h.jsxs)(`span`,{children:[(0,h.jsx)(d,{width:`min(180px, 100%)`,height:12,line:22}),(0,h.jsx)(d,{width:56,height:10,line:18})]}),(0,h.jsx)(d,{width:84,height:12,line:22}),(0,h.jsx)(d,{width:56,height:20,radius:`tag`})]})}function C({title:e,owner:t,at:n,state:i,tone:a}){return(0,h.jsxs)(`li`,{style:b,children:[(0,h.jsxs)(`span`,{style:{display:`grid`},children:[(0,h.jsx)(`strong`,{children:e}),(0,h.jsx)(`span`,{style:{color:`var(--color-text-3)`,fontSize:`var(--text-xs)`,lineHeight:`18px`},children:t})]}),(0,h.jsx)(r,{at:n}),(0,h.jsx)(`span`,{style:{display:`flex`},children:(0,h.jsx)(o,{tone:a,children:i})})]})}function w(){let n=f(_),[r,i]=(0,m.useState)(!0),[a,o]=(0,m.useState)(!1),s=(0,h.jsxs)(`ul`,{style:x,children:[(0,h.jsx)(S,{}),(0,h.jsx)(S,{}),(0,h.jsx)(S,{})]}),c=(0,h.jsxs)(`ul`,{style:x,children:[(0,h.jsx)(C,{title:n.first,owner:n.sato,at:new Date(2026,11,7).getTime(),state:n.preparing,tone:`neutral`}),(0,h.jsx)(C,{title:n.second,owner:n.takahashi,at:new Date(2026,11,8).getTime(),state:n.ready,tone:`success`}),(0,h.jsx)(C,{title:n.third,owner:n.nakamura,at:new Date(2026,11,9).getTime(),state:n.preparing,tone:`neutral`})]});return(0,h.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`minmax(0, 1fr)`,gap:`var(--space-6)`,width:520},children:[(0,h.jsxs)(`div`,{style:{display:`flex`,gap:`var(--space-4)`},children:[(0,h.jsx)(t,{tone:`primary`,onClick:()=>i(!r),children:(0,h.jsx)(e,{current:r?n.show:n.back,variants:[n.show,n.back],align:`center`})}),(0,h.jsx)(t,{tone:`ghost`,"aria-pressed":a,onClick:()=>o(!a),children:n.compare})]}),(0,h.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`minmax(0, 1fr)`},children:a?(0,h.jsxs)(h.Fragment,{children:[s,c]}):(0,h.jsx)(p,{value:`list`,loading:r,skeleton:s,children:c})})]})}function T(){let e=f(_);return(0,h.jsxs)(l,{children:[(0,h.jsx)(s,{id:`basic`,code:{ja:`import { Skeleton } from "./ui/skeleton";

export function Basic() {
  return (
    <div style={{ width: 240 }}>
      <Skeleton width={180} height={12} line={22} />
      <Skeleton width={96} height={10} line={18} />
    </div>
  );
}`,zh:`import { Skeleton } from "./ui/skeleton";

export function Basic() {
  return (
    <div style={{ width: 240 }}>
      <Skeleton width={180} height={12} line={22} />
      <Skeleton width={96} height={10} line={18} />
    </div>
  );
}`,en:`import { Skeleton } from "./ui/skeleton";

export function Basic() {
  return (
    <div style={{ width: 240 }}>
      <Skeleton width={180} height={12} line={22} />
      <Skeleton width={96} height={10} line={18} />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.basic,of:v}),(0,h.jsx)(s,{id:`shapes`,code:{ja:`import { Skeleton } from "./ui/skeleton";

export function Shapes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Skeleton width={180} radius="text" />
      <Skeleton width={64} height={20} radius="tag" />
      <Skeleton width={96} height={36} radius="button" />
      <Skeleton width={36} height={36} radius="button" />
      <Skeleton width={180} height={6} radius="full" />
    </div>
  );
}`,zh:`import { Skeleton } from "./ui/skeleton";

export function Shapes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Skeleton width={180} radius="text" />
      <Skeleton width={64} height={20} radius="tag" />
      <Skeleton width={96} height={36} radius="button" />
      <Skeleton width={36} height={36} radius="button" />
      <Skeleton width={180} height={6} radius="full" />
    </div>
  );
}`,en:`import { Skeleton } from "./ui/skeleton";

export function Shapes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Skeleton width={180} radius="text" />
      <Skeleton width={64} height={20} radius="tag" />
      <Skeleton width={96} height={36} radius="button" />
      <Skeleton width={36} height={36} radius="button" />
      <Skeleton width={180} height={6} radius="full" />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.shape,of:y}),(0,h.jsx)(s,{id:`loading-list`,code:{ja:`import { useState } from "react";
import { Badge, type BadgeProps } from "./ui/badge";
import { Button } from "./ui/button";
import { DayLabel } from "./ui/day-label";
import { Exchange } from "./ui/exchange";
import { Skeleton } from "./ui/skeleton";
import { StableText } from "./ui/stable-text";

const columns = {
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr) 84px 56px",
  alignItems: "center",
  gap: "var(--space-6)",
  height: 60,
  borderTop: "1px solid var(--color-border)",
} as const;

const list = {
  gridArea: "1 / 1",
  margin: 0,
  padding: 0,
  listStyle: "none",
} as const;

function Waiting() {
  return (
    <li style={columns}>
      <span>
        <Skeleton width="min(180px, 100%)" height={12} line={22} />
        <Skeleton width={56} height={10} line={18} />
      </span>
      <Skeleton width={84} height={12} line={22} />
      <Skeleton width={56} height={20} radius="tag" />
    </li>
  );
}

function Meeting({
  title,
  owner,
  at,
  state,
  tone,
}: {
  readonly title: string;
  readonly owner: string;
  readonly at: number;
  readonly state: string;
  readonly tone: BadgeProps["tone"];
}) {
  return (
    <li style={columns}>
      <span style={{ display: "grid" }}>
        <strong>{title}</strong>
        <span
          style={{
            color: "var(--color-text-3)",
            fontSize: "var(--text-xs)",
            lineHeight: "18px",
          }}
        >
          {owner}
        </span>
      </span>
      <DayLabel at={at} />
      <span style={{ display: "flex" }}>
        <Badge tone={tone}>{state}</Badge>
      </span>
    </li>
  );
}

export function LoadingList() {
  const [loading, setLoading] = useState(true);
  const [overlaid, setOverlaid] = useState(false);
  const waiting = (
    <ul style={list}>
      <Waiting />
      <Waiting />
      <Waiting />
    </ul>
  );
  const loaded = (
    <ul style={list}>
      <Meeting
        title="新サービスの導入相談"
        owner="佐藤 美咲"
        at={new Date(2026, 11, 7).getTime()}
        state="準備中"
        tone="neutral"
      />
      <Meeting
        title="月次レビュー"
        owner="高橋 健"
        at={new Date(2026, 11, 8).getTime()}
        state="確認済み"
        tone="success"
      />
      <Meeting
        title="採用計画のすり合わせ"
        owner="中村 葵"
        at={new Date(2026, 11, 9).getTime()}
        state="準備中"
        tone="neutral"
      />
    </ul>
  );
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        gap: "var(--space-6)",
        width: 520,
      }}
    >
      <div style={{ display: "flex", gap: "var(--space-4)" }}>
        <Button tone="primary" onClick={() => setLoading(!loading)}>
          <StableText
            current={loading ? "内容を表示" : "読み込み中に戻す"}
            variants={["内容を表示", "読み込み中に戻す"]}
            align="center"
          />
        </Button>
        <Button
          tone="ghost"
          aria-pressed={overlaid}
          onClick={() => setOverlaid(!overlaid)}
        >
          重ねて比べる
        </Button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)" }}>
        {overlaid ? (
          <>
            {waiting}
            {loaded}
          </>
        ) : (
          <Exchange value="list" loading={loading} skeleton={waiting}>
            {loaded}
          </Exchange>
        )}
      </div>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Badge, type BadgeProps } from "./ui/badge";
import { Button } from "./ui/button";
import { DayLabel } from "./ui/day-label";
import { Exchange } from "./ui/exchange";
import { Skeleton } from "./ui/skeleton";
import { StableText } from "./ui/stable-text";

const columns = {
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr) 84px 56px",
  alignItems: "center",
  gap: "var(--space-6)",
  height: 60,
  borderTop: "1px solid var(--color-border)",
} as const;

const list = {
  gridArea: "1 / 1",
  margin: 0,
  padding: 0,
  listStyle: "none",
} as const;

function Waiting() {
  return (
    <li style={columns}>
      <span>
        <Skeleton width="min(180px, 100%)" height={12} line={22} />
        <Skeleton width={56} height={10} line={18} />
      </span>
      <Skeleton width={84} height={12} line={22} />
      <Skeleton width={56} height={20} radius="tag" />
    </li>
  );
}

function Meeting({
  title,
  owner,
  at,
  state,
  tone,
}: {
  readonly title: string;
  readonly owner: string;
  readonly at: number;
  readonly state: string;
  readonly tone: BadgeProps["tone"];
}) {
  return (
    <li style={columns}>
      <span style={{ display: "grid" }}>
        <strong>{title}</strong>
        <span
          style={{
            color: "var(--color-text-3)",
            fontSize: "var(--text-xs)",
            lineHeight: "18px",
          }}
        >
          {owner}
        </span>
      </span>
      <DayLabel at={at} />
      <span style={{ display: "flex" }}>
        <Badge tone={tone}>{state}</Badge>
      </span>
    </li>
  );
}

export function LoadingList() {
  const [loading, setLoading] = useState(true);
  const [overlaid, setOverlaid] = useState(false);
  const waiting = (
    <ul style={list}>
      <Waiting />
      <Waiting />
      <Waiting />
    </ul>
  );
  const loaded = (
    <ul style={list}>
      <Meeting
        title="新服务上线咨询"
        owner="林 晓雯"
        at={new Date(2026, 11, 7).getTime()}
        state="准备中"
        tone="neutral"
      />
      <Meeting
        title="月度回顾"
        owner="陈 宇"
        at={new Date(2026, 11, 8).getTime()}
        state="已确认"
        tone="success"
      />
      <Meeting
        title="对齐招聘计划"
        owner="王 思远"
        at={new Date(2026, 11, 9).getTime()}
        state="准备中"
        tone="neutral"
      />
    </ul>
  );
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        gap: "var(--space-6)",
        width: 520,
      }}
    >
      <div style={{ display: "flex", gap: "var(--space-4)" }}>
        <Button tone="primary" onClick={() => setLoading(!loading)}>
          <StableText
            current={loading ? "显示内容" : "回到加载中"}
            variants={["显示内容", "回到加载中"]}
            align="center"
          />
        </Button>
        <Button
          tone="ghost"
          aria-pressed={overlaid}
          onClick={() => setOverlaid(!overlaid)}
        >
          叠在一起比较
        </Button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)" }}>
        {overlaid ? (
          <>
            {waiting}
            {loaded}
          </>
        ) : (
          <Exchange value="list" loading={loading} skeleton={waiting}>
            {loaded}
          </Exchange>
        )}
      </div>
    </div>
  );
}`,en:`import { useState } from "react";
import { Badge, type BadgeProps } from "./ui/badge";
import { Button } from "./ui/button";
import { DayLabel } from "./ui/day-label";
import { Exchange } from "./ui/exchange";
import { Skeleton } from "./ui/skeleton";
import { StableText } from "./ui/stable-text";

const columns = {
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr) 84px 56px",
  alignItems: "center",
  gap: "var(--space-6)",
  height: 60,
  borderTop: "1px solid var(--color-border)",
} as const;

const list = {
  gridArea: "1 / 1",
  margin: 0,
  padding: 0,
  listStyle: "none",
} as const;

function Waiting() {
  return (
    <li style={columns}>
      <span>
        <Skeleton width="min(180px, 100%)" height={12} line={22} />
        <Skeleton width={56} height={10} line={18} />
      </span>
      <Skeleton width={84} height={12} line={22} />
      <Skeleton width={56} height={20} radius="tag" />
    </li>
  );
}

function Meeting({
  title,
  owner,
  at,
  state,
  tone,
}: {
  readonly title: string;
  readonly owner: string;
  readonly at: number;
  readonly state: string;
  readonly tone: BadgeProps["tone"];
}) {
  return (
    <li style={columns}>
      <span style={{ display: "grid" }}>
        <strong>{title}</strong>
        <span
          style={{
            color: "var(--color-text-3)",
            fontSize: "var(--text-xs)",
            lineHeight: "18px",
          }}
        >
          {owner}
        </span>
      </span>
      <DayLabel at={at} />
      <span style={{ display: "flex" }}>
        <Badge tone={tone}>{state}</Badge>
      </span>
    </li>
  );
}

export function LoadingList() {
  const [loading, setLoading] = useState(true);
  const [overlaid, setOverlaid] = useState(false);
  const waiting = (
    <ul style={list}>
      <Waiting />
      <Waiting />
      <Waiting />
    </ul>
  );
  const loaded = (
    <ul style={list}>
      <Meeting
        title="Launch of the new service"
        owner="Maya Reed"
        at={new Date(2026, 11, 7).getTime()}
        state="Preparing"
        tone="neutral"
      />
      <Meeting
        title="Monthly review"
        owner="Owen Clarke"
        at={new Date(2026, 11, 8).getTime()}
        state="Confirmed"
        tone="success"
      />
      <Meeting
        title="Hiring plan"
        owner="Ines Duarte"
        at={new Date(2026, 11, 9).getTime()}
        state="Preparing"
        tone="neutral"
      />
    </ul>
  );
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        gap: "var(--space-6)",
        width: 520,
      }}
    >
      <div style={{ display: "flex", gap: "var(--space-4)" }}>
        <Button tone="primary" onClick={() => setLoading(!loading)}>
          <StableText
            current={loading ? "Show content" : "Back to loading"}
            variants={["Show content", "Back to loading"]}
            align="center"
          />
        </Button>
        <Button
          tone="ghost"
          aria-pressed={overlaid}
          onClick={() => setOverlaid(!overlaid)}
        >
          Lay one over the other
        </Button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)" }}>
        {overlaid ? (
          <>
            {waiting}
            {loaded}
          </>
        ) : (
          <Exchange value="list" loading={loading} skeleton={waiting}>
            {loaded}
          </Exchange>
        )}
      </div>
    </div>
  );
}`},needs:{parts:[`badge`,`button`,`day-label`,`exchange`,`stable-text`],packages:[]},title:e.scene,note:e.sceneNote,of:w})]})}export{T as default,g as meta};