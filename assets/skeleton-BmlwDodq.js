import{Gc as e,Kc as t,Ms as n,Nr as r,Ss as i,T as a,aa as o,ci as s,lc as c,mr as l,oi as u,pr as d,uc as f}from"./index-DxttYhgb.js";var p=t(e(),1),m=f(),h={title:{ja:`スケルトン`,zh:`骨架屏`,en:`Skeleton`},group:`display`,order:7},g=u({ja:{preparing:`準備中`,ready:`確認済み`,shape:`形`,scene:`読み込み中の一覧`,sceneNote:`届く内容と同じ場所を占めるので、切り替えても行の高さも列もボタンも動きません。`,show:`内容を表示`,back:`読み込み中に戻す`,compare:`重ねて比べる`,first:`新サービスの導入相談`,second:`月次レビュー`,third:`採用計画のすり合わせ`,sato:`佐藤 美咲`,takahashi:`高橋 健`,nakamura:`中村 葵`},zh:{preparing:`准备中`,ready:`已确认`,shape:`形状`,scene:`加载中的列表`,sceneNote:`骨架占的正是内容的位置，切换时行高、列和按钮都不动。`,show:`显示内容`,back:`回到加载中`,compare:`叠在一起比较`,first:`新服务上线咨询`,second:`月度回顾`,third:`对齐招聘计划`,sato:`林 晓雯`,takahashi:`陈 宇`,nakamura:`王 思远`},en:{preparing:`Preparing`,ready:`Confirmed`,shape:`Shape`,scene:`A list while it loads`,sceneNote:`It takes the very place of what will arrive, so rows, columns and buttons stay put.`,show:`Show content`,back:`Back to loading`,compare:`Lay one over the other`,first:`Launch of the new service`,second:`Monthly review`,third:`Hiring plan`,sato:`Maya Reed`,takahashi:`Owen Clarke`,nakamura:`Ines Duarte`}}),_=new Date(2026,11,7).getTime(),v=864e5;function y(){let e=s(g),t=[{title:e.first,owner:e.sato,ready:!1},{title:e.second,owner:e.takahashi,ready:!0},{title:e.third,owner:e.nakamura,ready:!1}],[a,c]=(0,p.useState)(!0),[u,f]=(0,p.useState)(!1);return(0,m.jsxs)(m.Fragment,{children:[(0,m.jsxs)(l,{title:e.shape,props:[`radius`],code:{ja:`import { Skeleton } from "./ui/skeleton";

<Skeleton width={180} />

<Skeleton width={64} height={20} radius="tag" />

<Skeleton width={96} height={36} radius="button" />
<Skeleton width={36} height={36} radius="button" />

<Skeleton width={180} height={6} radius="full" />`,zh:`import { Skeleton } from "./ui/skeleton";

<Skeleton width={180} />

<Skeleton width={64} height={20} radius="tag" />

<Skeleton width={96} height={36} radius="button" />
<Skeleton width={36} height={36} radius="button" />

<Skeleton width={180} height={6} radius="full" />`,en:`import { Skeleton } from "./ui/skeleton";

<Skeleton width={180} />

<Skeleton width={64} height={20} radius="tag" />

<Skeleton width={96} height={36} radius="button" />
<Skeleton width={36} height={36} radius="button" />

<Skeleton width={180} height={6} radius="full" />`},children:[(0,m.jsx)(d,{name:`text`,children:(0,m.jsx)(o,{width:180})}),(0,m.jsx)(d,{name:`tag`,children:(0,m.jsx)(o,{width:64,height:20,radius:`tag`})}),(0,m.jsxs)(d,{name:`button`,children:[(0,m.jsx)(o,{width:96,height:36,radius:`button`}),(0,m.jsx)(o,{width:36,height:36,radius:`button`})]}),(0,m.jsx)(d,{name:`full`,children:(0,m.jsx)(o,{width:180,height:6,radius:`full`})})]}),(0,m.jsxs)(l,{title:e.scene,note:e.sceneNote,code:{ja:`import { useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { DayLabel } from "./ui/day-label";
import { Exchange } from "./ui/exchange";
import { Skeleton } from "./ui/skeleton";
import { StableText } from "./ui/stable-text";

const firstDay = new Date(2026, 11, 7).getTime();

const dayMs = 86_400_000;

interface RowsProps {
  readonly rows: readonly {
    readonly title: string;
    readonly owner: string;
    readonly ready: boolean;
  }[];
}

function WaitingList({ rows }: RowsProps) {
  return (
    <ul>
      {rows.map((row) => (
        <li key={row.title}>
          <span>
            <Skeleton width={180} height={12} line={22} />
            <Skeleton width={56} height={10} line={18} />
          </span>
          <Skeleton width={84} height={12} line={22} />
          <Skeleton width={56} height={20} radius="tag" />
        </li>
      ))}
    </ul>
  );
}

function LoadedList({ rows }: RowsProps) {
  return (
    <ul>
      {rows.map((row, index) => (
        <li key={row.title}>
          <span>
            <strong>{row.title}</strong>
            <span>{row.owner}</span>
          </span>
          <DayLabel at={firstDay + index * dayMs} />
          <span>
            <Badge tone={!row.ready ? "neutral" : "success"}>
              {row.ready ? "確認済み" : "準備中"}
            </Badge>
          </span>
        </li>
      ))}
    </ul>
  );
}

const rows = [
  { title: "新サービスの導入相談", owner: "佐藤 美咲", ready: false },
  { title: "月次レビュー", owner: "高橋 健", ready: true },
  { title: "採用計画のすり合わせ", owner: "中村 葵", ready: false },
] as const;
const [loading, setLoading] = useState(true);
const [overlaid, setOverlaid] = useState(false);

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

<div>
  {overlaid ? (
    <>
      <WaitingList rows={rows} />
      <LoadedList rows={rows} />
    </>
  ) : (
    <Exchange
      value="list"
      loading={loading}
      skeleton={<WaitingList rows={rows} />}
    >
      <LoadedList rows={rows} />
    </Exchange>
  )}
</div>`,zh:`import { useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { DayLabel } from "./ui/day-label";
import { Exchange } from "./ui/exchange";
import { Skeleton } from "./ui/skeleton";
import { StableText } from "./ui/stable-text";

const firstDay = new Date(2026, 11, 7).getTime();

const dayMs = 86_400_000;

interface RowsProps {
  readonly rows: readonly {
    readonly title: string;
    readonly owner: string;
    readonly ready: boolean;
  }[];
}

function WaitingList({ rows }: RowsProps) {
  return (
    <ul>
      {rows.map((row) => (
        <li key={row.title}>
          <span>
            <Skeleton width={180} height={12} line={22} />
            <Skeleton width={56} height={10} line={18} />
          </span>
          <Skeleton width={84} height={12} line={22} />
          <Skeleton width={56} height={20} radius="tag" />
        </li>
      ))}
    </ul>
  );
}

function LoadedList({ rows }: RowsProps) {
  return (
    <ul>
      {rows.map((row, index) => (
        <li key={row.title}>
          <span>
            <strong>{row.title}</strong>
            <span>{row.owner}</span>
          </span>
          <DayLabel at={firstDay + index * dayMs} />
          <span>
            <Badge tone={!row.ready ? "neutral" : "success"}>
              {row.ready ? "已确认" : "准备中"}
            </Badge>
          </span>
        </li>
      ))}
    </ul>
  );
}

const rows = [
  { title: "新服务上线咨询", owner: "林 晓雯", ready: false },
  { title: "月度回顾", owner: "陈 宇", ready: true },
  { title: "对齐招聘计划", owner: "王 思远", ready: false },
] as const;
const [loading, setLoading] = useState(true);
const [overlaid, setOverlaid] = useState(false);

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

<div>
  {overlaid ? (
    <>
      <WaitingList rows={rows} />
      <LoadedList rows={rows} />
    </>
  ) : (
    <Exchange
      value="list"
      loading={loading}
      skeleton={<WaitingList rows={rows} />}
    >
      <LoadedList rows={rows} />
    </Exchange>
  )}
</div>`,en:`import { useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { DayLabel } from "./ui/day-label";
import { Exchange } from "./ui/exchange";
import { Skeleton } from "./ui/skeleton";
import { StableText } from "./ui/stable-text";

const firstDay = new Date(2026, 11, 7).getTime();

const dayMs = 86_400_000;

interface RowsProps {
  readonly rows: readonly {
    readonly title: string;
    readonly owner: string;
    readonly ready: boolean;
  }[];
}

function WaitingList({ rows }: RowsProps) {
  return (
    <ul>
      {rows.map((row) => (
        <li key={row.title}>
          <span>
            <Skeleton width={180} height={12} line={22} />
            <Skeleton width={56} height={10} line={18} />
          </span>
          <Skeleton width={84} height={12} line={22} />
          <Skeleton width={56} height={20} radius="tag" />
        </li>
      ))}
    </ul>
  );
}

function LoadedList({ rows }: RowsProps) {
  return (
    <ul>
      {rows.map((row, index) => (
        <li key={row.title}>
          <span>
            <strong>{row.title}</strong>
            <span>{row.owner}</span>
          </span>
          <DayLabel at={firstDay + index * dayMs} />
          <span>
            <Badge tone={!row.ready ? "neutral" : "success"}>
              {row.ready ? "Confirmed" : "Preparing"}
            </Badge>
          </span>
        </li>
      ))}
    </ul>
  );
}

const rows = [
  { title: "Launch of the new service", owner: "Maya Reed", ready: false },
  { title: "Monthly review", owner: "Owen Clarke", ready: true },
  { title: "Hiring plan", owner: "Ines Duarte", ready: false },
] as const;
const [loading, setLoading] = useState(true);
const [overlaid, setOverlaid] = useState(false);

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

<div>
  {overlaid ? (
    <>
      <WaitingList rows={rows} />
      <LoadedList rows={rows} />
    </>
  ) : (
    <Exchange
      value="list"
      loading={loading}
      skeleton={<WaitingList rows={rows} />}
    >
      <LoadedList rows={rows} />
    </Exchange>
  )}
</div>`},children:[(0,m.jsxs)(d,{children:[(0,m.jsx)(n,{tone:`primary`,onClick:()=>c(!a),children:(0,m.jsx)(r,{current:a?e.show:e.back,variants:[e.show,e.back],align:`center`})}),(0,m.jsx)(n,{tone:`ghost`,"aria-pressed":u,onClick:()=>f(!u),children:e.compare})]}),(0,m.jsx)(`div`,{className:`pv-skeleton-stage`,children:u?(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(b,{rows:t}),(0,m.jsx)(x,{rows:t})]}):(0,m.jsx)(i,{value:`list`,loading:a,skeleton:(0,m.jsx)(b,{rows:t}),children:(0,m.jsx)(x,{rows:t})})})]})]})}function b({rows:e}){return(0,m.jsx)(`ul`,{className:`pv-skeleton-list`,children:e.map(e=>(0,m.jsxs)(`li`,{children:[(0,m.jsxs)(`span`,{className:`pv-skeleton-text`,children:[(0,m.jsx)(o,{width:180,height:12,line:22}),(0,m.jsx)(o,{width:56,height:10,line:18})]}),(0,m.jsx)(o,{width:84,height:12,line:22}),(0,m.jsx)(o,{width:56,height:20,radius:`tag`})]},e.title))})}function x({rows:e}){let t=s(g);return(0,m.jsx)(`ul`,{className:`pv-skeleton-list`,children:e.map((e,n)=>(0,m.jsxs)(`li`,{children:[(0,m.jsxs)(`span`,{className:`pv-skeleton-text`,children:[(0,m.jsx)(`strong`,{children:e.title}),(0,m.jsx)(`span`,{className:`pv-skeleton-owner`,children:e.owner})]}),(0,m.jsx)(a,{at:_+n*v}),(0,m.jsx)(`span`,{className:`pv-skeleton-state`,children:(0,m.jsx)(c,{tone:e.ready?`success`:`neutral`,children:e.ready?t.ready:t.preparing})})]},e.title))})}export{y as default,h as meta};