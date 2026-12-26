import{t as e}from"./building-complex-DdYRgRwi.js";import{$c as t,Ac as n,Fr as r,Fs as i,Kc as a,Lr as o,Qc as s,Ss as c,ci as l,dr as u,fr as d,hc as f,mc as p,pc as m,pr as h,ui as g}from"./index-BarDOCiV.js";var _=t(s(),1),v=m();function y({tone:e=`neutral`,leading:t,trailing:n,children:r,...i}){let a={...i,children:(0,v.jsxs)(v.Fragment,{children:[t,(0,v.jsx)(`span`,{className:`ui-tabular`,children:r}),n]})};return f(`span`,p(`ui-chip ui-word`,`ui-chip--${e}`),a)}var b={title:{ja:`チップ`,zh:`标签`,en:`Chip`},group:`display`,order:2},x=l({ja:{basic:`基本`,basicNote:`バッジより軽く、見出しの横や絞り込みの結果に使います。`,tones:`色調`,before:`会議前`,guests:`参加者`,client:`取引先`,logged:`記録済み`,unsaved:`未保存`,three:`3件`,ai:`AI提案`,deeper:`濃い地の上`,leading:`前に置くもの`,loggedAt:`14:32に記録済み`,trailing:`後に置くもの`,name:`佐藤 美咲`,scene:`保存の状態`,sceneNote:`見出しを押すたびに、横の状態が切り替わります。`,title:`第4四半期の振り返り`,editing:`編集中`,saving:`保存中`,saved:`自動保存済み`},zh:{basic:`基本用法`,basicNote:`比徽标更轻，用在标题旁和筛选结果里。`,tones:`色调`,before:`会议前`,guests:`参会人`,client:`客户`,logged:`已记录`,unsaved:`未保存`,three:`3 项`,ai:`AI 建议`,deeper:`深一层底色上`,leading:`前置内容`,loggedAt:`14:32 已记录`,trailing:`后置内容`,name:`林 晓雯`,scene:`保存状态`,sceneNote:`每次点击标题，旁边的状态就会切换。`,title:`第四季度回顾`,editing:`编辑中`,saving:`正在保存`,saved:`已自动保存`},en:{basic:`Basic`,basicNote:`Lighter than a badge, for the side of a title or the result of a filter.`,tones:`Tones`,before:`Before the meeting`,guests:`Guests`,client:`Client`,logged:`Recorded`,unsaved:`Unsaved`,three:`3 items`,ai:`AI suggestion`,deeper:`On a darker ground`,leading:`With something before`,loggedAt:`Recorded at 14:32`,trailing:`With something after`,name:`Maya Reed`,scene:`State of saving`,sceneNote:`Press the title to go through the states beside it.`,title:`Fourth quarter review`,editing:`Editing`,saving:`Saving`,saved:`Saved`}});function S(){let e=g(x);return(0,v.jsx)(y,{children:e.before})}function C(){let e=g(x);return(0,v.jsxs)(h,{by:`tone`,children:[(0,v.jsx)(y,{tone:`neutral`,children:e.before}),(0,v.jsx)(y,{tone:`quiet`,children:e.guests}),(0,v.jsx)(y,{tone:`accent`,children:e.client}),(0,v.jsx)(y,{tone:`success`,children:e.logged}),(0,v.jsx)(y,{tone:`warning`,children:e.unsaved}),(0,v.jsx)(y,{tone:`danger`,children:e.three}),(0,v.jsx)(y,{tone:`ai`,children:e.ai})]})}function w(){return(0,v.jsx)(`div`,{style:{padding:`var(--space-4)`,borderRadius:`var(--surface-radius-control)`,background:`var(--color-sunken)`},children:(0,v.jsx)(y,{tone:`white`,children:`14:30`})})}function T(){let t=g(x);return(0,v.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`var(--group-gap)`},children:[(0,v.jsx)(y,{tone:`accent`,leading:(0,v.jsx)(c,{icon:e,size:14}),children:t.client}),(0,v.jsx)(y,{tone:`success`,leading:(0,v.jsx)(c,{icon:a,size:14}),children:t.loggedAt})]})}function E(){let e=g(x);return(0,v.jsx)(y,{trailing:(0,v.jsx)(c,{icon:n,size:14}),children:e.name})}function D(){let e=g(x),[t,n]=(0,_.useState)(0),a=t%3;return(0,v.jsx)(i,{tone:`plain`,onClick:()=>n(t+1),children:(0,v.jsxs)(`span`,{style:{display:`inline-flex`,alignItems:`center`,gap:`var(--space-5)`,fontSize:`var(--text-xl)`},children:[(0,v.jsx)(`strong`,{children:e.title}),(0,v.jsxs)(y,{tone:a===2?`success`:`quiet`,style:{justifyContent:`center`,minWidth:120},leading:a===2?(0,v.jsx)(r,{size:16}):void 0,children:[a===0&&e.editing,a===1&&(0,v.jsx)(o,{label:e.saving}),a===2&&e.saved]})]})})}function O(){let e=g(x);return(0,v.jsxs)(d,{children:[(0,v.jsx)(u,{id:`basic`,code:{ja:`import { Chip } from "./ui/chip";

export function Basic() {
  return <Chip>会議前</Chip>;
}`,zh:`import { Chip } from "./ui/chip";

export function Basic() {
  return <Chip>会议前</Chip>;
}`,en:`import { Chip } from "./ui/chip";

export function Basic() {
  return <Chip>Before the meeting</Chip>;
}`},needs:{parts:[],packages:[]},title:e.basic,note:e.basicNote,of:S}),(0,v.jsx)(u,{id:`tones`,code:{ja:`import { Chip } from "./ui/chip";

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
}`},needs:{parts:[],packages:[]},title:e.tones,of:C}),(0,v.jsx)(u,{id:`on-sunken`,code:{ja:`import { Chip } from "./ui/chip";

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
}`},needs:{parts:[],packages:[]},title:e.deeper,of:w}),(0,v.jsx)(u,{id:`with-icon`,code:{ja:`import { Building2, Check } from "lucide-react";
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
}`},needs:{parts:[`icon`],packages:[]},title:e.leading,of:T}),(0,v.jsx)(u,{id:`trailing`,code:{ja:`import { X } from "lucide-react";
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
}`},needs:{parts:[`icon`],packages:[]},title:e.trailing,of:E}),(0,v.jsx)(u,{id:`saving-state`,code:{ja:`import { useState } from "react";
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
}`},needs:{parts:[`button`,`feedback`],packages:[]},title:e.scene,note:e.sceneNote,of:D})]})}export{O as default,b as meta};