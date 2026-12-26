import{Oc as e,_ as t,ai as n,g as r,gl as i,h as a,hl as o,si as s}from"./index-CP-9kgOF.js";import{i as c,n as l,r as u,t as d}from"./tabs-waXkpaL0.js";var f=i(o(),1),p=e(),m={title:{ja:`タブ`,zh:`标签页`,en:`Tabs`},group:`inputs`,order:15},h=n({ja:{sizes:`サイズ`,basic:`基本`,basicNote:`左右キーで切り替えます。Tab キーで止まるのは全体で一度だけです。`,switch:`表示の切り替え`,withDisabled:`無効なタブ`,scene:`サイドバー`,sceneNote:`タブが幅いっぱいに広がります。右下の角を引くと幅が変わります。`,info:`会議の情報`,list:`確認リスト`,listText:`導入の時期、役割の分担、既存の仕組みとの連携の3点を確認します。`,digest:`要点`,digestText:`来月の導入に向けて、見積もりを2案で提出することになりました。`,talk:`文字起こし`,talkText:`「まずは現場の声を聞かせてください」という一言から始まりました。`,memo:`メモ`,memoText:`次回は開発チームにも声をかける。`,three:`3件の確認事項があります。`,later:`要点は会議のあとに届きます。`},zh:{sizes:`尺寸`,basic:`平常`,basicNote:`左右键切换，整组只占一个 Tab 位。`,switch:`切换视图`,withDisabled:`有禁用项`,scene:`侧栏`,sceneNote:`标签占满侧栏。拖动右下角可以改变宽度。`,info:`会议信息`,list:`确认清单`,listText:`需要确认三点：上线时间、分工，以及与现有系统的衔接。`,digest:`要点`,digestText:`为了下个月上线，决定提交两个报价方案。`,talk:`逐字记录`,talkText:`会议从一句“先听听一线的声音”开始。`,memo:`备忘`,memoText:`下次也叫上开发团队。`,three:`有 3 项需要确认。`,later:`要点会在会后送达。`},en:{sizes:`Sizes`,basic:`Basic`,basicNote:`The arrow keys switch; Tab stops only once for the whole row.`,switch:`Switch the view`,withDisabled:`With a disabled tab`,scene:`Side panel`,sceneNote:`The tabs fill the panel. Drag the lower right corner to change its width.`,info:`About the meeting`,list:`Checklist`,listText:`Three things to confirm: the launch date, who does what, and how it connects to what exists.`,digest:`Key points`,digestText:`We agreed to send two quotes ahead of next month’s launch.`,talk:`Transcript`,talkText:`It began with “Let us hear from the people who use it first.”`,memo:`Notes`,memoText:`Bring in the developers next time.`,three:`There are three things to confirm.`,later:`The key points arrive after the meeting.`}});function g(){let e=s(h);return(0,p.jsxs)(d,{defaultValue:`digest`,style:{width:420},children:[(0,p.jsxs)(l,{label:e.switch,children:[(0,p.jsx)(c,{value:`list`,children:e.list}),(0,p.jsx)(c,{value:`digest`,children:e.digest}),(0,p.jsx)(c,{value:`talk`,children:e.talk}),(0,p.jsx)(c,{value:`memo`,children:e.memo})]}),(0,p.jsx)(u,{value:`list`,children:e.listText}),(0,p.jsx)(u,{value:`digest`,children:e.digestText}),(0,p.jsx)(u,{value:`talk`,children:e.talkText}),(0,p.jsx)(u,{value:`memo`,children:e.memoText})]})}function _({size:e}){let t=s(h);return(0,p.jsx)(d,{defaultValue:`list`,children:(0,p.jsxs)(l,{label:t.switch,size:e,children:[(0,p.jsx)(c,{value:`list`,children:t.list}),(0,p.jsx)(c,{value:`digest`,children:t.digest})]})})}function v(){return(0,p.jsxs)(t,{by:`size`,wide:!0,children:[(0,p.jsx)(_,{size:`large`}),(0,p.jsx)(_,{size:`regular`}),(0,p.jsx)(_,{size:`compact`})]})}function y(){let e=s(h);return(0,p.jsxs)(d,{defaultValue:`list`,style:{width:420},children:[(0,p.jsxs)(l,{label:e.switch,size:`compact`,children:[(0,p.jsx)(c,{value:`list`,children:e.list}),(0,p.jsx)(c,{value:`digest`,children:e.digest}),(0,p.jsx)(c,{value:`talk`,disabled:!0,children:e.talk})]}),(0,p.jsx)(u,{value:`list`,children:e.three}),(0,p.jsx)(u,{value:`digest`,children:e.later})]})}function b(){let e=s(h),[t,n]=(0,f.useState)(`digest`);return(0,p.jsx)(`div`,{style:{width:400,minWidth:320,maxWidth:`100%`,height:160,padding:`var(--space-7)`,borderRadius:`var(--surface-radius-section)`,cornerShape:`squircle`,boxShadow:`inset 0 0 0 1px var(--color-border)`,overflow:`hidden`,resize:`horizontal`},children:(0,p.jsxs)(d,{value:t,onValueChange:n,children:[(0,p.jsxs)(l,{label:e.info,fill:!0,children:[(0,p.jsx)(c,{value:`list`,children:e.list}),(0,p.jsx)(c,{value:`digest`,children:e.digest}),(0,p.jsx)(c,{value:`talk`,children:e.talk}),(0,p.jsx)(c,{value:`memo`,children:e.memo})]}),(0,p.jsx)(u,{value:`list`,children:e.listText}),(0,p.jsx)(u,{value:`digest`,children:e.digestText}),(0,p.jsx)(u,{value:`talk`,children:e.talkText}),(0,p.jsx)(u,{value:`memo`,children:e.memoText})]})})}function x(){let e=s(h);return(0,p.jsxs)(r,{children:[(0,p.jsx)(a,{id:`basic`,code:{ja:`import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function Basic() {
  return (
    <Tabs defaultValue="digest" style={{ width: 420 }}>
      <TabsList label="表示の切り替え">
        <TabsTab value="list">確認リスト</TabsTab>
        <TabsTab value="digest">要点</TabsTab>
        <TabsTab value="talk">文字起こし</TabsTab>
        <TabsTab value="memo">メモ</TabsTab>
      </TabsList>
      <TabsPanel value="list">
        導入の時期、役割の分担、既存の仕組みとの連携の3点を確認します。
      </TabsPanel>
      <TabsPanel value="digest">
        来月の導入に向けて、見積もりを2案で提出することになりました。
      </TabsPanel>
      <TabsPanel value="talk">
        「まずは現場の声を聞かせてください」という一言から始まりました。
      </TabsPanel>
      <TabsPanel value="memo">次回は開発チームにも声をかける。</TabsPanel>
    </Tabs>
  );
}`,zh:`import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function Basic() {
  return (
    <Tabs defaultValue="digest" style={{ width: 420 }}>
      <TabsList label="切换视图">
        <TabsTab value="list">确认清单</TabsTab>
        <TabsTab value="digest">要点</TabsTab>
        <TabsTab value="talk">逐字记录</TabsTab>
        <TabsTab value="memo">备忘</TabsTab>
      </TabsList>
      <TabsPanel value="list">
        需要确认三点：上线时间、分工，以及与现有系统的衔接。
      </TabsPanel>
      <TabsPanel value="digest">
        为了下个月上线，决定提交两个报价方案。
      </TabsPanel>
      <TabsPanel value="talk">会议从一句“先听听一线的声音”开始。</TabsPanel>
      <TabsPanel value="memo">下次也叫上开发团队。</TabsPanel>
    </Tabs>
  );
}`,en:`import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function Basic() {
  return (
    <Tabs defaultValue="digest" style={{ width: 420 }}>
      <TabsList label="Switch the view">
        <TabsTab value="list">Checklist</TabsTab>
        <TabsTab value="digest">Key points</TabsTab>
        <TabsTab value="talk">Transcript</TabsTab>
        <TabsTab value="memo">Notes</TabsTab>
      </TabsList>
      <TabsPanel value="list">
        Three things to confirm: the launch date, who does what, and how it
        connects to what exists.
      </TabsPanel>
      <TabsPanel value="digest">
        We agreed to send two quotes ahead of next month’s launch.
      </TabsPanel>
      <TabsPanel value="talk">
        It began with “Let us hear from the people who use it first.”
      </TabsPanel>
      <TabsPanel value="memo">Bring in the developers next time.</TabsPanel>
    </Tabs>
  );
}`},needs:{parts:[],packages:[]},title:e.basic,note:e.basicNote,of:g}),(0,p.jsx)(a,{id:`sizes`,code:{ja:`import { Tabs, TabsList, TabsTab } from "./ui/tabs";

function SizedTabs({
  size,
}: {
  readonly size: "large" | "regular" | "compact";
}) {
  return (
    <Tabs defaultValue="list">
      <TabsList label="表示の切り替え" size={size}>
        <TabsTab value="list">確認リスト</TabsTab>
        <TabsTab value="digest">要点</TabsTab>
      </TabsList>
    </Tabs>
  );
}

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <SizedTabs size="large" />
      <SizedTabs size="regular" />
      <SizedTabs size="compact" />
    </div>
  );
}`,zh:`import { Tabs, TabsList, TabsTab } from "./ui/tabs";

function SizedTabs({
  size,
}: {
  readonly size: "large" | "regular" | "compact";
}) {
  return (
    <Tabs defaultValue="list">
      <TabsList label="切换视图" size={size}>
        <TabsTab value="list">确认清单</TabsTab>
        <TabsTab value="digest">要点</TabsTab>
      </TabsList>
    </Tabs>
  );
}

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <SizedTabs size="large" />
      <SizedTabs size="regular" />
      <SizedTabs size="compact" />
    </div>
  );
}`,en:`import { Tabs, TabsList, TabsTab } from "./ui/tabs";

function SizedTabs({
  size,
}: {
  readonly size: "large" | "regular" | "compact";
}) {
  return (
    <Tabs defaultValue="list">
      <TabsList label="Switch the view" size={size}>
        <TabsTab value="list">Checklist</TabsTab>
        <TabsTab value="digest">Key points</TabsTab>
      </TabsList>
    </Tabs>
  );
}

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <SizedTabs size="large" />
      <SizedTabs size="regular" />
      <SizedTabs size="compact" />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.sizes,of:v}),(0,p.jsx)(a,{id:`disabled`,code:{ja:`import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function Disabled() {
  return (
    <Tabs defaultValue="list" style={{ width: 420 }}>
      <TabsList label="表示の切り替え" size="compact">
        <TabsTab value="list">確認リスト</TabsTab>
        <TabsTab value="digest">要点</TabsTab>
        <TabsTab value="talk" disabled>
          文字起こし
        </TabsTab>
      </TabsList>
      <TabsPanel value="list">3件の確認事項があります。</TabsPanel>
      <TabsPanel value="digest">要点は会議のあとに届きます。</TabsPanel>
    </Tabs>
  );
}`,zh:`import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function Disabled() {
  return (
    <Tabs defaultValue="list" style={{ width: 420 }}>
      <TabsList label="切换视图" size="compact">
        <TabsTab value="list">确认清单</TabsTab>
        <TabsTab value="digest">要点</TabsTab>
        <TabsTab value="talk" disabled>
          逐字记录
        </TabsTab>
      </TabsList>
      <TabsPanel value="list">有 3 项需要确认。</TabsPanel>
      <TabsPanel value="digest">要点会在会后送达。</TabsPanel>
    </Tabs>
  );
}`,en:`import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function Disabled() {
  return (
    <Tabs defaultValue="list" style={{ width: 420 }}>
      <TabsList label="Switch the view" size="compact">
        <TabsTab value="list">Checklist</TabsTab>
        <TabsTab value="digest">Key points</TabsTab>
        <TabsTab value="talk" disabled>
          Transcript
        </TabsTab>
      </TabsList>
      <TabsPanel value="list">There are three things to confirm.</TabsPanel>
      <TabsPanel value="digest">
        The key points arrive after the meeting.
      </TabsPanel>
    </Tabs>
  );
}`},needs:{parts:[],packages:[]},title:e.withDisabled,of:y}),(0,p.jsx)(a,{id:`side-panel`,code:{ja:`import { useState } from "react";
import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function SidePanel() {
  const [page, setPage] = useState("digest");
  return (
    <div
      style={{
        width: 400,
        minWidth: 320,
        maxWidth: "100%",
        height: 160,
        padding: "var(--space-7)",
        borderRadius: "var(--surface-radius-section)",
        cornerShape: "squircle",
        boxShadow: "inset 0 0 0 1px var(--color-border)",
        overflow: "hidden",
        resize: "horizontal",
      }}
    >
      <Tabs value={page} onValueChange={setPage}>
        <TabsList label="会議の情報" fill>
          <TabsTab value="list">確認リスト</TabsTab>
          <TabsTab value="digest">要点</TabsTab>
          <TabsTab value="talk">文字起こし</TabsTab>
          <TabsTab value="memo">メモ</TabsTab>
        </TabsList>
        <TabsPanel value="list">
          導入の時期、役割の分担、既存の仕組みとの連携の3点を確認します。
        </TabsPanel>
        <TabsPanel value="digest">
          来月の導入に向けて、見積もりを2案で提出することになりました。
        </TabsPanel>
        <TabsPanel value="talk">
          「まずは現場の声を聞かせてください」という一言から始まりました。
        </TabsPanel>
        <TabsPanel value="memo">次回は開発チームにも声をかける。</TabsPanel>
      </Tabs>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function SidePanel() {
  const [page, setPage] = useState("digest");
  return (
    <div
      style={{
        width: 400,
        minWidth: 320,
        maxWidth: "100%",
        height: 160,
        padding: "var(--space-7)",
        borderRadius: "var(--surface-radius-section)",
        cornerShape: "squircle",
        boxShadow: "inset 0 0 0 1px var(--color-border)",
        overflow: "hidden",
        resize: "horizontal",
      }}
    >
      <Tabs value={page} onValueChange={setPage}>
        <TabsList label="会议信息" fill>
          <TabsTab value="list">确认清单</TabsTab>
          <TabsTab value="digest">要点</TabsTab>
          <TabsTab value="talk">逐字记录</TabsTab>
          <TabsTab value="memo">备忘</TabsTab>
        </TabsList>
        <TabsPanel value="list">
          需要确认三点：上线时间、分工，以及与现有系统的衔接。
        </TabsPanel>
        <TabsPanel value="digest">
          为了下个月上线，决定提交两个报价方案。
        </TabsPanel>
        <TabsPanel value="talk">会议从一句“先听听一线的声音”开始。</TabsPanel>
        <TabsPanel value="memo">下次也叫上开发团队。</TabsPanel>
      </Tabs>
    </div>
  );
}`,en:`import { useState } from "react";
import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function SidePanel() {
  const [page, setPage] = useState("digest");
  return (
    <div
      style={{
        width: 400,
        minWidth: 320,
        maxWidth: "100%",
        height: 160,
        padding: "var(--space-7)",
        borderRadius: "var(--surface-radius-section)",
        cornerShape: "squircle",
        boxShadow: "inset 0 0 0 1px var(--color-border)",
        overflow: "hidden",
        resize: "horizontal",
      }}
    >
      <Tabs value={page} onValueChange={setPage}>
        <TabsList label="About the meeting" fill>
          <TabsTab value="list">Checklist</TabsTab>
          <TabsTab value="digest">Key points</TabsTab>
          <TabsTab value="talk">Transcript</TabsTab>
          <TabsTab value="memo">Notes</TabsTab>
        </TabsList>
        <TabsPanel value="list">
          Three things to confirm: the launch date, who does what, and how it
          connects to what exists.
        </TabsPanel>
        <TabsPanel value="digest">
          We agreed to send two quotes ahead of next month’s launch.
        </TabsPanel>
        <TabsPanel value="talk">
          It began with “Let us hear from the people who use it first.”
        </TabsPanel>
        <TabsPanel value="memo">Bring in the developers next time.</TabsPanel>
      </Tabs>
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.scene,note:e.sceneNote,of:b})]})}export{x as default,m as meta};