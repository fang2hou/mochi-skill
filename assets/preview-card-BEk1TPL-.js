import{$s as e,Dt as t,Et as n,Ot as r,Qs as i,Yr as a,Zr as o,o as s,s as c}from"./index-C9-qxVSJ.js";var l=e(),u={title:{ja:`プレビューカード`,zh:`预览卡片`,en:`Preview card`},group:`overlays`,order:8},d=a({ja:{scene:`文中のリンク`,sceneNote:`ポインターを重ねるかフォーカスすると、少し待って現れます。カードの上に移っても消えません。`,placing:`向きとそろえ方`,person:`森田 遥`,personLink:`森田さん`,planningDept:`企画部`,manager:`プロダクトマネージャー`,personNote:`料金プランの見直しを担当。次回の定例で移行スケジュールを共有する予定です。`,latest:`直近の会議`,latestAt:`12月22日の週次定例`,tasks:`担当タスク`,threeTasks:`3件、期限超過なし`,memo:`料金改定の検討メモ`,document:`ドキュメント`,memoAt:`12月19日に更新`,memoNote:`年額プランの割引率と、既存契約の据え置き期間について3案を比較しています。`,author:`作成者`,comments:`コメント`,twoOpen:`未解決 2件`,weekly:`週次定例`,meeting:`会議`,weeklyAt:`毎週火曜 10:00〜10:45`,weeklyNote:`前回は移行手順の確認まで。サポート窓口の体制は持ち越しになりました。`,guests:`参加者`,six:`6名`,nextOne:`次回`,nextAt:`12月29日`,p1:`年額プランの割引率は、`,p2:`がまとめた`,p3:`の第 2 案をもとに進めます。既存契約の扱いは次回の`,p4:`で決め、決定事項はその日のうちに関係者へ共有します。`},zh:{scene:`正文里的链接`,sceneNote:`悬停或用键盘聚焦链接，稍等即出现；移到卡片上不会消失。`,placing:`方向与对齐`,person:`林 晓雯`,personLink:`林晓雯`,planningDept:`策划部`,manager:`产品经理`,personNote:`负责调整价格方案，计划在下次例会上说明迁移日程。`,latest:`最近的会议`,latestAt:`12 月 22 日的每周例会`,tasks:`负责的任务`,threeTasks:`3 项，均未逾期`,memo:`价格调整备忘`,document:`文档`,memoAt:`12 月 19 日更新`,memoNote:`比较了年付折扣和现有合同保留期的三个方案。`,author:`作者`,comments:`评论`,twoOpen:`2 条未解决`,weekly:`每周例会`,meeting:`会议`,weeklyAt:`每周二 10:00–10:45`,weeklyNote:`上次确认到迁移步骤，支持窗口的人员安排留待下次。`,guests:`参会人`,six:`6 人`,nextOne:`下次`,nextAt:`12 月 29 日`,p1:`年付方案的折扣率，以`,p2:`整理的`,p3:`第二个方案为准。现有合同如何处理，将在下次`,p4:`上决定，结果当天告知相关人员。`},en:{scene:`Links in a text`,sceneNote:`Hover or focus a link and it appears after a moment. It stays while you move onto it.`,placing:`Side and alignment`,person:`Maya Reed`,personLink:`Maya`,planningDept:`Planning`,manager:`Product manager`,personNote:`Reworking the price plans. Will present the move at the next weekly meeting.`,latest:`Last meeting`,latestAt:`Weekly meeting, 22 Dec`,tasks:`Tasks`,threeTasks:`3, none overdue`,memo:`Notes on the new prices`,document:`Document`,memoAt:`Updated 19 Dec`,memoNote:`Compares three options for the yearly discount and for how long existing contracts keep their price.`,author:`Author`,comments:`Comments`,twoOpen:`2 open`,weekly:`Weekly meeting`,meeting:`Meeting`,weeklyAt:`Tuesdays 10:00–10:45`,weeklyNote:`Last time we got as far as the steps of the move. Who runs support is still open.`,guests:`Guests`,six:`6`,nextOne:`Next`,nextAt:`29 Dec`,p1:`The yearly discount follows the second option in `,p2:`’s `,p3:`. What happens to existing contracts is settled at the next `,p4:`, and everyone concerned hears about it the same day.`}});function f({summary:e}){return(0,l.jsxs)(`div`,{className:`pv-preview-card-person`,children:[(0,l.jsxs)(`div`,{children:[(0,l.jsx)(`p`,{className:`pv-preview-card-person__name`,children:e.title}),(0,l.jsxs)(`p`,{className:`pv-preview-card-person__role`,children:[(0,l.jsx)(i,{children:e.kind}),e.detail]})]}),(0,l.jsx)(`p`,{className:`pv-preview-card-person__note`,children:e.note}),(0,l.jsx)(`dl`,{className:`pv-preview-card-facts`,children:e.facts.map(([e,t])=>(0,l.jsxs)(`div`,{style:{display:`contents`},children:[(0,l.jsx)(`dt`,{children:e}),(0,l.jsx)(`dd`,{children:t})]},e))})]})}function p({summary:e,children:i,side:a,align:o,open:s}){return(0,l.jsxs)(n,{open:s,children:[(0,l.jsx)(r,{href:`#preview-card`,children:i}),(0,l.jsx)(t,{side:a,align:o,children:(0,l.jsx)(f,{summary:e})})]})}function m(){let e=o(d),t={title:e.person,kind:e.planningDept,detail:e.manager,note:e.personNote,facts:[[e.latest,e.latestAt],[e.tasks,e.threeTasks]]},n={title:e.memo,kind:e.document,detail:e.memoAt,note:e.memoNote,facts:[[e.author,e.person],[e.comments,e.twoOpen]]},r={title:e.weekly,kind:e.meeting,detail:e.weeklyAt,note:e.weeklyNote,facts:[[e.guests,e.six],[e.nextOne,e.nextAt]]};return(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(c,{title:e.scene,note:e.sceneNote,code:{ja:`import { type ReactNode } from "react";
import { Badge } from "./ui/badge";
import {
  PreviewCard,
  PreviewCardContent,
  type PreviewCardContentProps,
  PreviewCardTrigger,
} from "./ui/preview-card";

interface Summary {
  readonly title: string;
  readonly kind: string;
  readonly detail: string;
  readonly note: string;
  readonly facts: readonly (readonly [string, string])[];
}

function SummaryCard({ summary }: { readonly summary: Summary }) {
  return (
    <div>
      <div>
        <p>{summary.title}</p>
        <p>
          <Badge>{summary.kind}</Badge>
          {summary.detail}
        </p>
      </div>
      <p>{summary.note}</p>
      <dl>
        {summary.facts.map(([term, value]) => (
          <div key={term} style={{ display: "contents" }}>
            <dt>{term}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

interface LinkedProps {
  readonly summary: Summary;
  readonly children: ReactNode;
  readonly side?: PreviewCardContentProps["side"];
  readonly align?: PreviewCardContentProps["align"];
  readonly open?: boolean;
}

function Linked({ summary, children, side, align, open }: LinkedProps) {
  return (
    <PreviewCard open={open}>
      <PreviewCardTrigger href="#preview-card">{children}</PreviewCardTrigger>
      <PreviewCardContent side={side} align={align}>
        <SummaryCard summary={summary} />
      </PreviewCardContent>
    </PreviewCard>
  );
}

const person: Summary = {
  title: "森田 遥",
  kind: "企画部",
  detail: "プロダクトマネージャー",
  note: "料金プランの見直しを担当。次回の定例で移行スケジュールを共有する予定です。",
  facts: [
    ["直近の会議", "12月22日の週次定例"],
    ["担当タスク", "3件、期限超過なし"],
  ],
};
const memo: Summary = {
  title: "料金改定の検討メモ",
  kind: "ドキュメント",
  detail: "12月19日に更新",
  note: "年額プランの割引率と、既存契約の据え置き期間について3案を比較しています。",
  facts: [
    ["作成者", "森田 遥"],
    ["コメント", "未解決 2件"],
  ],
};
const meeting: Summary = {
  title: "週次定例",
  kind: "会議",
  detail: "毎週火曜 10:00〜10:45",
  note: "前回は移行手順の確認まで。サポート窓口の体制は持ち越しになりました。",
  facts: [
    ["参加者", "6名"],
    ["次回", "12月29日"],
  ],
};

<p>
  年額プランの割引率は、
  <Linked summary={person}>森田さん</Linked>
  がまとめた
  <Linked summary={memo}>料金改定の検討メモ</Linked>
  の第 2 案をもとに進めます。既存契約の扱いは次回の
  <Linked summary={meeting}>週次定例</Linked>
  で決め、決定事項はその日のうちに関係者へ共有します。
</p>`,zh:`import { type ReactNode } from "react";
import { Badge } from "./ui/badge";
import {
  PreviewCard,
  PreviewCardContent,
  type PreviewCardContentProps,
  PreviewCardTrigger,
} from "./ui/preview-card";

interface Summary {
  readonly title: string;
  readonly kind: string;
  readonly detail: string;
  readonly note: string;
  readonly facts: readonly (readonly [string, string])[];
}

function SummaryCard({ summary }: { readonly summary: Summary }) {
  return (
    <div>
      <div>
        <p>{summary.title}</p>
        <p>
          <Badge>{summary.kind}</Badge>
          {summary.detail}
        </p>
      </div>
      <p>{summary.note}</p>
      <dl>
        {summary.facts.map(([term, value]) => (
          <div key={term} style={{ display: "contents" }}>
            <dt>{term}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

interface LinkedProps {
  readonly summary: Summary;
  readonly children: ReactNode;
  readonly side?: PreviewCardContentProps["side"];
  readonly align?: PreviewCardContentProps["align"];
  readonly open?: boolean;
}

function Linked({ summary, children, side, align, open }: LinkedProps) {
  return (
    <PreviewCard open={open}>
      <PreviewCardTrigger href="#preview-card">{children}</PreviewCardTrigger>
      <PreviewCardContent side={side} align={align}>
        <SummaryCard summary={summary} />
      </PreviewCardContent>
    </PreviewCard>
  );
}

const person: Summary = {
  title: "林 晓雯",
  kind: "策划部",
  detail: "产品经理",
  note: "负责调整价格方案，计划在下次例会上说明迁移日程。",
  facts: [
    ["最近的会议", "12 月 22 日的每周例会"],
    ["负责的任务", "3 项，均未逾期"],
  ],
};
const memo: Summary = {
  title: "价格调整备忘",
  kind: "文档",
  detail: "12 月 19 日更新",
  note: "比较了年付折扣和现有合同保留期的三个方案。",
  facts: [
    ["作者", "林 晓雯"],
    ["评论", "2 条未解决"],
  ],
};
const meeting: Summary = {
  title: "每周例会",
  kind: "会议",
  detail: "每周二 10:00–10:45",
  note: "上次确认到迁移步骤，支持窗口的人员安排留待下次。",
  facts: [
    ["参会人", "6 人"],
    ["下次", "12 月 29 日"],
  ],
};

<p>
  年付方案的折扣率，以
  <Linked summary={person}>林晓雯</Linked>
  整理的
  <Linked summary={memo}>价格调整备忘</Linked>
  第二个方案为准。现有合同如何处理，将在下次
  <Linked summary={meeting}>每周例会</Linked>
  上决定，结果当天告知相关人员。
</p>`,en:`import { type ReactNode } from "react";
import { Badge } from "./ui/badge";
import {
  PreviewCard,
  PreviewCardContent,
  type PreviewCardContentProps,
  PreviewCardTrigger,
} from "./ui/preview-card";

interface Summary {
  readonly title: string;
  readonly kind: string;
  readonly detail: string;
  readonly note: string;
  readonly facts: readonly (readonly [string, string])[];
}

function SummaryCard({ summary }: { readonly summary: Summary }) {
  return (
    <div>
      <div>
        <p>{summary.title}</p>
        <p>
          <Badge>{summary.kind}</Badge>
          {summary.detail}
        </p>
      </div>
      <p>{summary.note}</p>
      <dl>
        {summary.facts.map(([term, value]) => (
          <div key={term} style={{ display: "contents" }}>
            <dt>{term}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

interface LinkedProps {
  readonly summary: Summary;
  readonly children: ReactNode;
  readonly side?: PreviewCardContentProps["side"];
  readonly align?: PreviewCardContentProps["align"];
  readonly open?: boolean;
}

function Linked({ summary, children, side, align, open }: LinkedProps) {
  return (
    <PreviewCard open={open}>
      <PreviewCardTrigger href="#preview-card">{children}</PreviewCardTrigger>
      <PreviewCardContent side={side} align={align}>
        <SummaryCard summary={summary} />
      </PreviewCardContent>
    </PreviewCard>
  );
}

const person: Summary = {
  title: "Maya Reed",
  kind: "Planning",
  detail: "Product manager",
  note: "Reworking the price plans. Will present the move at the next weekly meeting.",
  facts: [
    ["Last meeting", "Weekly meeting, 22 Dec"],
    ["Tasks", "3, none overdue"],
  ],
};
const memo: Summary = {
  title: "Notes on the new prices",
  kind: "Document",
  detail: "Updated 19 Dec",
  note: "Compares three options for the yearly discount and for how long existing contracts keep their price.",
  facts: [
    ["Author", "Maya Reed"],
    ["Comments", "2 open"],
  ],
};
const meeting: Summary = {
  title: "Weekly meeting",
  kind: "Meeting",
  detail: "Tuesdays 10:00–10:45",
  note: "Last time we got as far as the steps of the move. Who runs support is still open.",
  facts: [
    ["Guests", "6"],
    ["Next", "29 Dec"],
  ],
};

<p>
  {"The yearly discount follows the second option in "}
  <Linked summary={person}>Maya</Linked>
  {"’s "}
  <Linked summary={memo}>Notes on the new prices</Linked>
  {". What happens to existing contracts is settled at the next "}
  <Linked summary={meeting}>Weekly meeting</Linked>
  , and everyone concerned hears about it the same day.
</p>`},children:(0,l.jsxs)(`p`,{className:`pv-preview-card-text`,children:[e.p1,(0,l.jsx)(p,{summary:t,children:e.personLink}),e.p2,(0,l.jsx)(p,{summary:n,children:e.memo}),e.p3,(0,l.jsx)(p,{summary:r,children:e.weekly}),e.p4]})}),(0,l.jsxs)(c,{title:e.placing,props:[`side`,`align`],code:{ja:`import { type ReactNode } from "react";
import { Badge } from "./ui/badge";
import {
  PreviewCard,
  PreviewCardContent,
  type PreviewCardContentProps,
  PreviewCardTrigger,
} from "./ui/preview-card";

interface Summary {
  readonly title: string;
  readonly kind: string;
  readonly detail: string;
  readonly note: string;
  readonly facts: readonly (readonly [string, string])[];
}

function SummaryCard({ summary }: { readonly summary: Summary }) {
  return (
    <div>
      <div>
        <p>{summary.title}</p>
        <p>
          <Badge>{summary.kind}</Badge>
          {summary.detail}
        </p>
      </div>
      <p>{summary.note}</p>
      <dl>
        {summary.facts.map(([term, value]) => (
          <div key={term} style={{ display: "contents" }}>
            <dt>{term}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

interface LinkedProps {
  readonly summary: Summary;
  readonly children: ReactNode;
  readonly side?: PreviewCardContentProps["side"];
  readonly align?: PreviewCardContentProps["align"];
  readonly open?: boolean;
}

function Linked({ summary, children, side, align, open }: LinkedProps) {
  return (
    <PreviewCard open={open}>
      <PreviewCardTrigger href="#preview-card">{children}</PreviewCardTrigger>
      <PreviewCardContent side={side} align={align}>
        <SummaryCard summary={summary} />
      </PreviewCardContent>
    </PreviewCard>
  );
}

const person: Summary = {
  title: "森田 遥",
  kind: "企画部",
  detail: "プロダクトマネージャー",
  note: "料金プランの見直しを担当。次回の定例で移行スケジュールを共有する予定です。",
  facts: [
    ["直近の会議", "12月22日の週次定例"],
    ["担当タスク", "3件、期限超過なし"],
  ],
};
const memo: Summary = {
  title: "料金改定の検討メモ",
  kind: "ドキュメント",
  detail: "12月19日に更新",
  note: "年額プランの割引率と、既存契約の据え置き期間について3案を比較しています。",
  facts: [
    ["作成者", "森田 遥"],
    ["コメント", "未解決 2件"],
  ],
};
const meeting: Summary = {
  title: "週次定例",
  kind: "会議",
  detail: "毎週火曜 10:00〜10:45",
  note: "前回は移行手順の確認まで。サポート窓口の体制は持ち越しになりました。",
  facts: [
    ["参加者", "6名"],
    ["次回", "12月29日"],
  ],
};

<Linked summary={memo}>料金改定の検討メモ</Linked>

<Linked summary={meeting} side="top" align="center">
  週次定例
</Linked>

<Linked summary={person} side="right">
  森田さん
</Linked>`,zh:`import { type ReactNode } from "react";
import { Badge } from "./ui/badge";
import {
  PreviewCard,
  PreviewCardContent,
  type PreviewCardContentProps,
  PreviewCardTrigger,
} from "./ui/preview-card";

interface Summary {
  readonly title: string;
  readonly kind: string;
  readonly detail: string;
  readonly note: string;
  readonly facts: readonly (readonly [string, string])[];
}

function SummaryCard({ summary }: { readonly summary: Summary }) {
  return (
    <div>
      <div>
        <p>{summary.title}</p>
        <p>
          <Badge>{summary.kind}</Badge>
          {summary.detail}
        </p>
      </div>
      <p>{summary.note}</p>
      <dl>
        {summary.facts.map(([term, value]) => (
          <div key={term} style={{ display: "contents" }}>
            <dt>{term}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

interface LinkedProps {
  readonly summary: Summary;
  readonly children: ReactNode;
  readonly side?: PreviewCardContentProps["side"];
  readonly align?: PreviewCardContentProps["align"];
  readonly open?: boolean;
}

function Linked({ summary, children, side, align, open }: LinkedProps) {
  return (
    <PreviewCard open={open}>
      <PreviewCardTrigger href="#preview-card">{children}</PreviewCardTrigger>
      <PreviewCardContent side={side} align={align}>
        <SummaryCard summary={summary} />
      </PreviewCardContent>
    </PreviewCard>
  );
}

const person: Summary = {
  title: "林 晓雯",
  kind: "策划部",
  detail: "产品经理",
  note: "负责调整价格方案，计划在下次例会上说明迁移日程。",
  facts: [
    ["最近的会议", "12 月 22 日的每周例会"],
    ["负责的任务", "3 项，均未逾期"],
  ],
};
const memo: Summary = {
  title: "价格调整备忘",
  kind: "文档",
  detail: "12 月 19 日更新",
  note: "比较了年付折扣和现有合同保留期的三个方案。",
  facts: [
    ["作者", "林 晓雯"],
    ["评论", "2 条未解决"],
  ],
};
const meeting: Summary = {
  title: "每周例会",
  kind: "会议",
  detail: "每周二 10:00–10:45",
  note: "上次确认到迁移步骤，支持窗口的人员安排留待下次。",
  facts: [
    ["参会人", "6 人"],
    ["下次", "12 月 29 日"],
  ],
};

<Linked summary={memo}>价格调整备忘</Linked>

<Linked summary={meeting} side="top" align="center">
  每周例会
</Linked>

<Linked summary={person} side="right">
  林晓雯
</Linked>`,en:`import { type ReactNode } from "react";
import { Badge } from "./ui/badge";
import {
  PreviewCard,
  PreviewCardContent,
  type PreviewCardContentProps,
  PreviewCardTrigger,
} from "./ui/preview-card";

interface Summary {
  readonly title: string;
  readonly kind: string;
  readonly detail: string;
  readonly note: string;
  readonly facts: readonly (readonly [string, string])[];
}

function SummaryCard({ summary }: { readonly summary: Summary }) {
  return (
    <div>
      <div>
        <p>{summary.title}</p>
        <p>
          <Badge>{summary.kind}</Badge>
          {summary.detail}
        </p>
      </div>
      <p>{summary.note}</p>
      <dl>
        {summary.facts.map(([term, value]) => (
          <div key={term} style={{ display: "contents" }}>
            <dt>{term}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

interface LinkedProps {
  readonly summary: Summary;
  readonly children: ReactNode;
  readonly side?: PreviewCardContentProps["side"];
  readonly align?: PreviewCardContentProps["align"];
  readonly open?: boolean;
}

function Linked({ summary, children, side, align, open }: LinkedProps) {
  return (
    <PreviewCard open={open}>
      <PreviewCardTrigger href="#preview-card">{children}</PreviewCardTrigger>
      <PreviewCardContent side={side} align={align}>
        <SummaryCard summary={summary} />
      </PreviewCardContent>
    </PreviewCard>
  );
}

const person: Summary = {
  title: "Maya Reed",
  kind: "Planning",
  detail: "Product manager",
  note: "Reworking the price plans. Will present the move at the next weekly meeting.",
  facts: [
    ["Last meeting", "Weekly meeting, 22 Dec"],
    ["Tasks", "3, none overdue"],
  ],
};
const memo: Summary = {
  title: "Notes on the new prices",
  kind: "Document",
  detail: "Updated 19 Dec",
  note: "Compares three options for the yearly discount and for how long existing contracts keep their price.",
  facts: [
    ["Author", "Maya Reed"],
    ["Comments", "2 open"],
  ],
};
const meeting: Summary = {
  title: "Weekly meeting",
  kind: "Meeting",
  detail: "Tuesdays 10:00–10:45",
  note: "Last time we got as far as the steps of the move. Who runs support is still open.",
  facts: [
    ["Guests", "6"],
    ["Next", "29 Dec"],
  ],
};

<Linked summary={memo}>Notes on the new prices</Linked>

<Linked summary={meeting} side="top" align="center">
  Weekly meeting
</Linked>

<Linked summary={person} side="right">
  Maya
</Linked>`},children:[(0,l.jsx)(s,{name:[`bottom`,`start`],children:(0,l.jsx)(p,{summary:n,children:e.memo})}),(0,l.jsx)(s,{name:[`top`,`center`],children:(0,l.jsx)(p,{summary:r,side:`top`,align:`center`,children:e.weekly})}),(0,l.jsx)(s,{name:[`right`,`start`],children:(0,l.jsx)(p,{summary:t,side:`right`,children:e.personLink})})]})]})}export{m as default,u as meta};