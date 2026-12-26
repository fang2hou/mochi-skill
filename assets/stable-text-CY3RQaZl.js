import{$s as e,Bs as t,Vs as n,_ as r,ai as i,el as a,g as o,h as s,jc as c,jr as l,si as u,vl as d,yl as f}from"./index-Cam3-4Um.js";var p=f(d(),1),m=c(),h={title:{ja:`幅の変わらない文字`,zh:`定宽文字`,en:`Stable text`},group:`display`,order:3},g=i({ja:{basic:`基本`,change:`切り替える`,align:`そろえ方`,alignNote:`幅はいつもいちばん長い文字に合わせてあります。押すと切り替わります。`,body:`本文`,heading:`見出し`,numbered:`番号付きリスト`,quote:`引用`,scene:`録音の操作`,sceneNote:`文字が変わっても、隣のボタンは動きません。`,pause:`一時停止`,resume:`録音を再開する`,end:`会議を終了`},zh:{basic:`基本用法`,change:`切换`,align:`对齐`,alignNote:`宽度始终等于最长的那一项。点击切换。`,body:`正文`,heading:`标题`,numbered:`编号列表`,quote:`引用`,scene:`录音操作`,sceneNote:`文字变化时，旁边的按钮不移动。`,pause:`暂停`,resume:`继续录音`,end:`结束会议`},en:{basic:`Basic`,change:`Change`,align:`Alignment`,alignNote:`The width is always that of the longest text. Press to change it.`,body:`Body`,heading:`Heading`,numbered:`Numbered list`,quote:`Quote`,scene:`Recording controls`,sceneNote:`When the text changes, the button beside it stays put.`,pause:`Pause`,resume:`Resume recording`,end:`End meeting`}});function _(){let t=u(g),n=[t.body,t.heading,t.numbered,t.quote],[r,i]=(0,p.useState)(0);return(0,m.jsx)(e,{tone:`ghost`,onClick:()=>i((r+1)%n.length),children:(0,m.jsx)(l,{current:n[r]??``,variants:n})})}function v(){let t=u(g),n=[t.body,t.heading,t.numbered,t.quote],[i,a]=(0,p.useState)(0);return(0,m.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`minmax(0, 1fr)`,justifyItems:`center`,gap:`var(--space-8)`,width:`100%`},children:[(0,m.jsxs)(r,{by:`align`,children:[(0,m.jsx)(l,{current:n[i]??``,variants:n,align:`start`}),(0,m.jsx)(l,{current:n[i]??``,variants:n,align:`center`}),(0,m.jsx)(l,{current:n[i]??``,variants:n,align:`end`})]}),(0,m.jsx)(e,{tone:`ghost`,onClick:()=>a((i+1)%n.length),children:t.change})]})}function y(){let r=u(g),[i,o]=(0,p.useState)(!1);return(0,m.jsxs)(`div`,{style:{display:`flex`,gap:`var(--group-gap)`},children:[(0,m.jsx)(e,{tone:`primary`,leading:i?(0,m.jsx)(n,{size:16}):(0,m.jsx)(t,{icon:a}),onClick:()=>o(!i),children:(0,m.jsx)(l,{current:i?r.pause:r.resume,variants:[r.pause,r.resume],align:`center`})}),(0,m.jsx)(e,{tone:`ghost`,children:r.end})]})}function b(){let e=u(g);return(0,m.jsxs)(o,{children:[(0,m.jsx)(s,{id:`basic`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { StableText } from "./ui/stable-text";

export function Basic() {
  const views = ["本文", "見出し", "番号付きリスト", "引用"];
  const [view, setView] = useState(0);
  return (
    <Button tone="ghost" onClick={() => setView((view + 1) % views.length)}>
      <StableText current={views[view] ?? ""} variants={views} />
    </Button>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { StableText } from "./ui/stable-text";

export function Basic() {
  const views = ["正文", "标题", "编号列表", "引用"];
  const [view, setView] = useState(0);
  return (
    <Button tone="ghost" onClick={() => setView((view + 1) % views.length)}>
      <StableText current={views[view] ?? ""} variants={views} />
    </Button>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { StableText } from "./ui/stable-text";

export function Basic() {
  const views = ["Body", "Heading", "Numbered list", "Quote"];
  const [view, setView] = useState(0);
  return (
    <Button tone="ghost" onClick={() => setView((view + 1) % views.length)}>
      <StableText current={views[view] ?? ""} variants={views} />
    </Button>
  );
}`},needs:{parts:[`button`],packages:[]},title:e.basic,note:e.alignNote,of:_}),(0,m.jsx)(s,{id:`alignment`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { StableText } from "./ui/stable-text";

export function Alignment() {
  const views = ["本文", "見出し", "番号付きリスト", "引用"];
  const [view, setView] = useState(0);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "center",
        gap: "var(--space-8)",
        width: "100%",
      }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
        <StableText
          current={views[view] ?? ""}
          variants={views}
          align="start"
        />
        <StableText
          current={views[view] ?? ""}
          variants={views}
          align="center"
        />
        <StableText current={views[view] ?? ""} variants={views} align="end" />
      </div>
      <Button tone="ghost" onClick={() => setView((view + 1) % views.length)}>
        切り替える
      </Button>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { StableText } from "./ui/stable-text";

export function Alignment() {
  const views = ["正文", "标题", "编号列表", "引用"];
  const [view, setView] = useState(0);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "center",
        gap: "var(--space-8)",
        width: "100%",
      }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
        <StableText
          current={views[view] ?? ""}
          variants={views}
          align="start"
        />
        <StableText
          current={views[view] ?? ""}
          variants={views}
          align="center"
        />
        <StableText current={views[view] ?? ""} variants={views} align="end" />
      </div>
      <Button tone="ghost" onClick={() => setView((view + 1) % views.length)}>
        切换
      </Button>
    </div>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { StableText } from "./ui/stable-text";

export function Alignment() {
  const views = ["Body", "Heading", "Numbered list", "Quote"];
  const [view, setView] = useState(0);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "center",
        gap: "var(--space-8)",
        width: "100%",
      }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
        <StableText
          current={views[view] ?? ""}
          variants={views}
          align="start"
        />
        <StableText
          current={views[view] ?? ""}
          variants={views}
          align="center"
        />
        <StableText current={views[view] ?? ""} variants={views} align="end" />
      </div>
      <Button tone="ghost" onClick={() => setView((view + 1) % views.length)}>
        Change
      </Button>
    </div>
  );
}`},needs:{parts:[`button`],packages:[]},title:e.align,of:v}),(0,m.jsx)(s,{id:`recording`,code:{ja:`import { Play } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Icon, PauseGlyph } from "./ui/icon";
import { StableText } from "./ui/stable-text";

export function Recording() {
  const [running, setRunning] = useState(false);
  return (
    <div style={{ display: "flex", gap: "var(--group-gap)" }}>
      <Button
        tone="primary"
        leading={running ? <PauseGlyph size={16} /> : <Icon icon={Play} />}
        onClick={() => setRunning(!running)}
      >
        <StableText
          current={running ? "一時停止" : "録音を再開する"}
          variants={["一時停止", "録音を再開する"]}
          align="center"
        />
      </Button>
      <Button tone="ghost">会議を終了</Button>
    </div>
  );
}`,zh:`import { Play } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Icon, PauseGlyph } from "./ui/icon";
import { StableText } from "./ui/stable-text";

export function Recording() {
  const [running, setRunning] = useState(false);
  return (
    <div style={{ display: "flex", gap: "var(--group-gap)" }}>
      <Button
        tone="primary"
        leading={running ? <PauseGlyph size={16} /> : <Icon icon={Play} />}
        onClick={() => setRunning(!running)}
      >
        <StableText
          current={running ? "暂停" : "继续录音"}
          variants={["暂停", "继续录音"]}
          align="center"
        />
      </Button>
      <Button tone="ghost">结束会议</Button>
    </div>
  );
}`,en:`import { Play } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Icon, PauseGlyph } from "./ui/icon";
import { StableText } from "./ui/stable-text";

export function Recording() {
  const [running, setRunning] = useState(false);
  return (
    <div style={{ display: "flex", gap: "var(--group-gap)" }}>
      <Button
        tone="primary"
        leading={running ? <PauseGlyph size={16} /> : <Icon icon={Play} />}
        onClick={() => setRunning(!running)}
      >
        <StableText
          current={running ? "Pause" : "Resume recording"}
          variants={["Pause", "Resume recording"]}
          align="center"
        />
      </Button>
      <Button tone="ghost">End meeting</Button>
    </div>
  );
}`},needs:{parts:[`button`,`icon`],packages:[]},title:e.scene,note:e.sceneNote,of:y})]})}export{b as default,h as meta};