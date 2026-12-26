import{t as e}from"./building-complex-By-nT-d2.js";import{Cl as t,Fr as n,Hs as r,Nc as i,Nr as a,Sl as o,Xc as s,_ as c,ci as l,g as u,gl as d,h as f,oi as p,tc as m}from"./index-m7bek6sq.js";import{t as h}from"./chip-Cgxf5fsh.js";var g=t(o(),1),_=i(),v={title:{ja:`チップ`,zh:`标签`,en:`Chip`},group:`display`,order:2},y=p({ja:{basic:`基本`,basicNote:`バッジより軽く、見出しの横や絞り込みの結果に使います。`,tones:`色調`,before:`会議前`,guests:`参加者`,client:`取引先`,logged:`記録済み`,unsaved:`未保存`,three:`3件`,ai:`AI提案`,deeper:`濃い地の上`,leading:`前に置くもの`,loggedAt:`14:32に記録済み`,trailing:`後に置くもの`,name:`佐藤 美咲`,scene:`保存の状態`,sceneNote:`見出しを押すたびに、横の状態が切り替わります。`,title:`第4四半期の振り返り`,editing:`編集中`,saving:`保存中`,saved:`自動保存済み`},zh:{basic:`基本用法`,basicNote:`比徽标更轻，用在标题旁和筛选结果里。`,tones:`色调`,before:`会议前`,guests:`参会人`,client:`客户`,logged:`已记录`,unsaved:`未保存`,three:`3 项`,ai:`AI 建议`,deeper:`深一层底色上`,leading:`前置内容`,loggedAt:`14:32 已记录`,trailing:`后置内容`,name:`林 晓雯`,scene:`保存状态`,sceneNote:`每次点击标题，旁边的状态就会切换。`,title:`第四季度回顾`,editing:`编辑中`,saving:`正在保存`,saved:`已自动保存`},en:{basic:`Basic`,basicNote:`Lighter than a badge, for the side of a title or the result of a filter.`,tones:`Tones`,before:`Before the meeting`,guests:`Guests`,client:`Client`,logged:`Recorded`,unsaved:`Unsaved`,three:`3 items`,ai:`AI suggestion`,deeper:`On a darker ground`,leading:`With something before`,loggedAt:`Recorded at 14:32`,trailing:`With something after`,name:`Maya Reed`,scene:`State of saving`,sceneNote:`Press the title to go through the states beside it.`,title:`Fourth quarter review`,editing:`Editing`,saving:`Saving`,saved:`Saved`}});function b(){let e=l(y);return(0,_.jsx)(h,{children:e.before})}function x(){let e=l(y);return(0,_.jsxs)(c,{by:`tone`,children:[(0,_.jsx)(h,{tone:`neutral`,children:e.before}),(0,_.jsx)(h,{tone:`quiet`,children:e.guests}),(0,_.jsx)(h,{tone:`accent`,children:e.client}),(0,_.jsx)(h,{tone:`success`,children:e.logged}),(0,_.jsx)(h,{tone:`warning`,children:e.unsaved}),(0,_.jsx)(h,{tone:`danger`,children:e.three}),(0,_.jsx)(h,{tone:`ai`,children:e.ai})]})}function S(){return(0,_.jsx)(`div`,{style:{padding:`var(--space-4)`,borderRadius:`var(--surface-radius-control)`,background:`var(--color-sunken)`},children:(0,_.jsx)(h,{tone:`white`,children:`14:30`})})}function C(){let t=l(y);return(0,_.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`var(--group-gap)`},children:[(0,_.jsx)(h,{tone:`accent`,leading:(0,_.jsx)(r,{icon:e,size:14}),children:t.client}),(0,_.jsx)(h,{tone:`success`,leading:(0,_.jsx)(r,{icon:d,size:14}),children:t.loggedAt})]})}function w(){let e=l(y);return(0,_.jsx)(h,{trailing:(0,_.jsx)(r,{icon:s,size:14}),children:e.name})}function T(){let e=l(y),[t,r]=(0,g.useState)(0),i=t%3;return(0,_.jsx)(m,{tone:`plain`,onClick:()=>r(t+1),children:(0,_.jsxs)(`span`,{style:{display:`inline-flex`,alignItems:`center`,gap:`var(--space-5)`,fontSize:`var(--text-xl)`},children:[(0,_.jsx)(`strong`,{children:e.title}),(0,_.jsxs)(h,{tone:i===2?`success`:`quiet`,style:{justifyContent:`center`,minWidth:120},leading:i===2?(0,_.jsx)(a,{size:16}):void 0,children:[i===0&&e.editing,i===1&&(0,_.jsx)(n,{label:e.saving}),i===2&&e.saved]})]})})}function E(){let e=l(y);return(0,_.jsxs)(u,{children:[(0,_.jsx)(f,{id:`basic`,code:{ja:`import { Chip } from "./ui/chip";

export function Basic() {
  return <Chip>会議前</Chip>;
}`,zh:`import { Chip } from "./ui/chip";

export function Basic() {
  return <Chip>会议前</Chip>;
}`,en:`import { Chip } from "./ui/chip";

export function Basic() {
  return <Chip>Before the meeting</Chip>;
}`},needs:{parts:[],packages:[]},title:e.basic,note:e.basicNote,of:b}),(0,_.jsx)(f,{id:`tones`,code:{ja:`import { Chip } from "./ui/chip";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Chip tone="neutral">会議前</Chip>
      <Chip tone="quiet">参加者</Chip>
      <Chip tone="accent">取引先</Chip>
      <Chip tone="success">記録済み</Chip>
      <Chip tone="warning">未保存</Chip>
      <Chip tone="danger">3件</Chip>
      <Chip tone="ai">AI提案</Chip>
    </div>
  );
}`,zh:`import { Chip } from "./ui/chip";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Chip tone="neutral">会议前</Chip>
      <Chip tone="quiet">参会人</Chip>
      <Chip tone="accent">客户</Chip>
      <Chip tone="success">已记录</Chip>
      <Chip tone="warning">未保存</Chip>
      <Chip tone="danger">3 项</Chip>
      <Chip tone="ai">AI 建议</Chip>
    </div>
  );
}`,en:`import { Chip } from "./ui/chip";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Chip tone="neutral">Before the meeting</Chip>
      <Chip tone="quiet">Guests</Chip>
      <Chip tone="accent">Client</Chip>
      <Chip tone="success">Recorded</Chip>
      <Chip tone="warning">Unsaved</Chip>
      <Chip tone="danger">3 items</Chip>
      <Chip tone="ai">AI suggestion</Chip>
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.tones,of:x}),(0,_.jsx)(f,{id:`on-sunken`,code:{ja:`import { Chip } from "./ui/chip";

export function OnSunken() {
  return (
    <div
      style={{
        padding: "var(--space-4)",
        borderRadius: "var(--surface-radius-control)",
        background: "var(--color-sunken)",
      }}
    >
      <Chip tone="white">14:30</Chip>
    </div>
  );
}`,zh:`import { Chip } from "./ui/chip";

export function OnSunken() {
  return (
    <div
      style={{
        padding: "var(--space-4)",
        borderRadius: "var(--surface-radius-control)",
        background: "var(--color-sunken)",
      }}
    >
      <Chip tone="white">14:30</Chip>
    </div>
  );
}`,en:`import { Chip } from "./ui/chip";

export function OnSunken() {
  return (
    <div
      style={{
        padding: "var(--space-4)",
        borderRadius: "var(--surface-radius-control)",
        background: "var(--color-sunken)",
      }}
    >
      <Chip tone="white">14:30</Chip>
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.deeper,of:S}),(0,_.jsx)(f,{id:`with-icon`,code:{ja:`import { Building2, Check } from "lucide-react";
import { Chip } from "./ui/chip";
import { Icon } from "./ui/icon";

export function WithIcon() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--group-gap)" }}>
      <Chip tone="accent" leading={<Icon icon={Building2} size={14} />}>
        取引先
      </Chip>
      <Chip tone="success" leading={<Icon icon={Check} size={14} />}>
        14:32に記録済み
      </Chip>
    </div>
  );
}`,zh:`import { Building2, Check } from "lucide-react";
import { Chip } from "./ui/chip";
import { Icon } from "./ui/icon";

export function WithIcon() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--group-gap)" }}>
      <Chip tone="accent" leading={<Icon icon={Building2} size={14} />}>
        客户
      </Chip>
      <Chip tone="success" leading={<Icon icon={Check} size={14} />}>
        14:32 已记录
      </Chip>
    </div>
  );
}`,en:`import { Building2, Check } from "lucide-react";
import { Chip } from "./ui/chip";
import { Icon } from "./ui/icon";

export function WithIcon() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--group-gap)" }}>
      <Chip tone="accent" leading={<Icon icon={Building2} size={14} />}>
        Client
      </Chip>
      <Chip tone="success" leading={<Icon icon={Check} size={14} />}>
        Recorded at 14:32
      </Chip>
    </div>
  );
}`},needs:{parts:[`icon`],packages:[]},title:e.leading,of:C}),(0,_.jsx)(f,{id:`trailing`,code:{ja:`import { X } from "lucide-react";
import { Chip } from "./ui/chip";
import { Icon } from "./ui/icon";

export function Trailing() {
  return <Chip trailing={<Icon icon={X} size={14} />}>佐藤 美咲</Chip>;
}`,zh:`import { X } from "lucide-react";
import { Chip } from "./ui/chip";
import { Icon } from "./ui/icon";

export function Trailing() {
  return <Chip trailing={<Icon icon={X} size={14} />}>林 晓雯</Chip>;
}`,en:`import { X } from "lucide-react";
import { Chip } from "./ui/chip";
import { Icon } from "./ui/icon";

export function Trailing() {
  return <Chip trailing={<Icon icon={X} size={14} />}>Maya Reed</Chip>;
}`},needs:{parts:[`icon`],packages:[]},title:e.trailing,of:w}),(0,_.jsx)(f,{id:`saving-state`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { Chip } from "./ui/chip";
import { DrawnCheck, Thinking } from "./ui/feedback";

export function SavingState() {
  const [step, setStep] = useState(0);
  const state = step % 3;
  return (
    <Button tone="plain" onClick={() => setStep(step + 1)}>
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "var(--space-5)",
          fontSize: "var(--text-xl)",
        }}
      >
        <strong>第4四半期の振り返り</strong>
        <Chip
          tone={state === 2 ? "success" : "quiet"}
          style={{ justifyContent: "center", minWidth: 120 }}
          leading={state === 2 ? <DrawnCheck size={16} /> : undefined}
        >
          {state === 0 && "編集中"}
          {state === 1 && <Thinking label="保存中" />}
          {state === 2 && "自動保存済み"}
        </Chip>
      </span>
    </Button>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { Chip } from "./ui/chip";
import { DrawnCheck, Thinking } from "./ui/feedback";

export function SavingState() {
  const [step, setStep] = useState(0);
  const state = step % 3;
  return (
    <Button tone="plain" onClick={() => setStep(step + 1)}>
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "var(--space-5)",
          fontSize: "var(--text-xl)",
        }}
      >
        <strong>第四季度回顾</strong>
        <Chip
          tone={state === 2 ? "success" : "quiet"}
          style={{ justifyContent: "center", minWidth: 120 }}
          leading={state === 2 ? <DrawnCheck size={16} /> : undefined}
        >
          {state === 0 && "编辑中"}
          {state === 1 && <Thinking label="正在保存" />}
          {state === 2 && "已自动保存"}
        </Chip>
      </span>
    </Button>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { Chip } from "./ui/chip";
import { DrawnCheck, Thinking } from "./ui/feedback";

export function SavingState() {
  const [step, setStep] = useState(0);
  const state = step % 3;
  return (
    <Button tone="plain" onClick={() => setStep(step + 1)}>
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "var(--space-5)",
          fontSize: "var(--text-xl)",
        }}
      >
        <strong>Fourth quarter review</strong>
        <Chip
          tone={state === 2 ? "success" : "quiet"}
          style={{ justifyContent: "center", minWidth: 120 }}
          leading={state === 2 ? <DrawnCheck size={16} /> : undefined}
        >
          {state === 0 && "Editing"}
          {state === 1 && <Thinking label="Saving" />}
          {state === 2 && "Saved"}
        </Chip>
      </span>
    </Button>
  );
}`},needs:{parts:[`button`,`feedback`],packages:[]},title:e.scene,note:e.sceneNote,of:T})]})}export{E as default,v as meta};