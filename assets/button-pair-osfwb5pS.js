import{t as e}from"./arrow-left-CgKwPvDe.js";import{$r as t,Cl as n,Nc as r,Sl as i,ci as a,g as o,h as s,ii as c,oi as l,ri as u,tc as d,vl as f}from"./index-D_pk6Zef.js";import{t as p}from"./button-pair-DUjCyF0W.js";var m=n(i(),1),h=r(),g={title:{ja:`ボタンのペア`,zh:`按钮对`,en:`Button pair`},group:`layout`,order:4},_=l({ja:{basic:`基本`,arrow:`片方を矢印にする`,stacked:`上下に並ぶ`,basicNote:`幅が足りれば、二つとも文字で並びます。`,arrowNote:`狭い幅では片方が矢印になり、重ねるかフォーカスすると文字と入れ替わります。`,back:`一覧へ戻る`,start:`会議を開始`,scene:`カードの中で`,prepare:`会議の準備`,prepareText:`確認リストに8件あります。開始してからも追加できます。`,width:`幅を切り替える`},zh:{basic:`基本用法`,arrow:`一个收成箭头`,stacked:`上下排列`,basicNote:`宽度够时，两个按钮都显示文字。`,arrowNote:`较窄时一个收成箭头，悬停或聚焦时箭头与文字互换。`,back:`返回列表`,start:`开始会议`,scene:`在卡片里`,prepare:`会议准备`,prepareText:`确认清单里有 8 项，开始后也能继续添加。`,width:`切换宽度`},en:{basic:`Basic`,arrow:`One as an arrow`,stacked:`One above the other`,basicNote:`With room enough, both show their text.`,arrowNote:`In less room one is an arrow, and hover or focus swaps the arrow and the text.`,back:`Back to the list`,start:`Start meeting`,scene:`In a card`,prepare:`Getting ready`,prepareText:`There are eight things on the checklist. You can add more once it has begun.`,width:`Change the width`}});function v(){let t=a(_);return(0,h.jsx)(`div`,{style:{width:360},children:(0,h.jsx)(p,{first:{label:t.back,icon:e,tone:`ghost`},second:{label:t.start,icon:f,tone:`primary`}})})}function y(){let t=a(_);return(0,h.jsx)(`div`,{style:{width:200},children:(0,h.jsx)(p,{first:{label:t.back,icon:e,tone:`ghost`},second:{label:t.start,icon:f,tone:`primary`}})})}function b(){let t=a(_);return(0,h.jsx)(`div`,{style:{width:140},children:(0,h.jsx)(p,{first:{label:t.back,icon:e,tone:`ghost`},second:{label:t.start,icon:f,tone:`primary`}})})}function x(){let n=a(_),[r,i]=(0,m.useState)(!1);return(0,h.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`minmax(0, 1fr)`,justifyItems:`start`,gap:`var(--space-8)`,width:420},children:[(0,h.jsx)(d,{tone:`ghost`,size:`small`,onClick:()=>i(!r),children:n.width}),(0,h.jsxs)(t,{style:{width:r?280:420,maxWidth:`100%`},children:[(0,h.jsx)(u,{children:(0,h.jsx)(c,{children:n.prepare})}),n.prepareText,(0,h.jsx)(p,{first:{label:n.back,icon:e,tone:`ghost`},second:{label:n.start,icon:f,tone:`primary`}})]})]})}function S(){let e=a(_);return(0,h.jsxs)(o,{children:[(0,h.jsx)(s,{id:`basic`,code:{ja:`import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonPair } from "./ui/button-pair";

export function Basic() {
  return (
    <div style={{ width: 360 }}>
      <ButtonPair
        first={{ label: "一覧へ戻る", icon: ArrowLeft, tone: "ghost" }}
        second={{ label: "会議を開始", icon: ArrowRight, tone: "primary" }}
      />
    </div>
  );
}`,zh:`import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonPair } from "./ui/button-pair";

export function Basic() {
  return (
    <div style={{ width: 360 }}>
      <ButtonPair
        first={{ label: "返回列表", icon: ArrowLeft, tone: "ghost" }}
        second={{ label: "开始会议", icon: ArrowRight, tone: "primary" }}
      />
    </div>
  );
}`,en:`import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonPair } from "./ui/button-pair";

export function Basic() {
  return (
    <div style={{ width: 360 }}>
      <ButtonPair
        first={{ label: "Back to the list", icon: ArrowLeft, tone: "ghost" }}
        second={{ label: "Start meeting", icon: ArrowRight, tone: "primary" }}
      />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.basic,note:e.basicNote,of:v}),(0,h.jsx)(s,{id:`with-arrow`,code:{ja:`import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonPair } from "./ui/button-pair";

export function WithArrow() {
  return (
    <div style={{ width: 200 }}>
      <ButtonPair
        first={{ label: "一覧へ戻る", icon: ArrowLeft, tone: "ghost" }}
        second={{ label: "会議を開始", icon: ArrowRight, tone: "primary" }}
      />
    </div>
  );
}`,zh:`import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonPair } from "./ui/button-pair";

export function WithArrow() {
  return (
    <div style={{ width: 200 }}>
      <ButtonPair
        first={{ label: "返回列表", icon: ArrowLeft, tone: "ghost" }}
        second={{ label: "开始会议", icon: ArrowRight, tone: "primary" }}
      />
    </div>
  );
}`,en:`import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonPair } from "./ui/button-pair";

export function WithArrow() {
  return (
    <div style={{ width: 200 }}>
      <ButtonPair
        first={{ label: "Back to the list", icon: ArrowLeft, tone: "ghost" }}
        second={{ label: "Start meeting", icon: ArrowRight, tone: "primary" }}
      />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.arrow,note:e.arrowNote,of:y}),(0,h.jsx)(s,{id:`stacked`,code:{ja:`import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonPair } from "./ui/button-pair";

export function Stacked() {
  return (
    <div style={{ width: 140 }}>
      <ButtonPair
        first={{ label: "一覧へ戻る", icon: ArrowLeft, tone: "ghost" }}
        second={{ label: "会議を開始", icon: ArrowRight, tone: "primary" }}
      />
    </div>
  );
}`,zh:`import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonPair } from "./ui/button-pair";

export function Stacked() {
  return (
    <div style={{ width: 140 }}>
      <ButtonPair
        first={{ label: "返回列表", icon: ArrowLeft, tone: "ghost" }}
        second={{ label: "开始会议", icon: ArrowRight, tone: "primary" }}
      />
    </div>
  );
}`,en:`import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonPair } from "./ui/button-pair";

export function Stacked() {
  return (
    <div style={{ width: 140 }}>
      <ButtonPair
        first={{ label: "Back to the list", icon: ArrowLeft, tone: "ghost" }}
        second={{ label: "Start meeting", icon: ArrowRight, tone: "primary" }}
      />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.stacked,of:b}),(0,h.jsx)(s,{id:`in-a-card`,code:{ja:`import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { ButtonPair } from "./ui/button-pair";
import { Card, CardHeader, CardTitle } from "./ui/card";

export function InACard() {
  const [narrow, setNarrow] = useState(false);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "start",
        gap: "var(--space-8)",
        width: 420,
      }}
    >
      <Button tone="ghost" size="small" onClick={() => setNarrow(!narrow)}>
        幅を切り替える
      </Button>
      <Card style={{ width: narrow ? 280 : 420, maxWidth: "100%" }}>
        <CardHeader>
          <CardTitle>会議の準備</CardTitle>
        </CardHeader>
        確認リストに8件あります。開始してからも追加できます。
        <ButtonPair
          first={{ label: "一覧へ戻る", icon: ArrowLeft, tone: "ghost" }}
          second={{ label: "会議を開始", icon: ArrowRight, tone: "primary" }}
        />
      </Card>
    </div>
  );
}`,zh:`import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { ButtonPair } from "./ui/button-pair";
import { Card, CardHeader, CardTitle } from "./ui/card";

export function InACard() {
  const [narrow, setNarrow] = useState(false);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "start",
        gap: "var(--space-8)",
        width: 420,
      }}
    >
      <Button tone="ghost" size="small" onClick={() => setNarrow(!narrow)}>
        切换宽度
      </Button>
      <Card style={{ width: narrow ? 280 : 420, maxWidth: "100%" }}>
        <CardHeader>
          <CardTitle>会议准备</CardTitle>
        </CardHeader>
        确认清单里有 8 项，开始后也能继续添加。
        <ButtonPair
          first={{ label: "返回列表", icon: ArrowLeft, tone: "ghost" }}
          second={{ label: "开始会议", icon: ArrowRight, tone: "primary" }}
        />
      </Card>
    </div>
  );
}`,en:`import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { ButtonPair } from "./ui/button-pair";
import { Card, CardHeader, CardTitle } from "./ui/card";

export function InACard() {
  const [narrow, setNarrow] = useState(false);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "start",
        gap: "var(--space-8)",
        width: 420,
      }}
    >
      <Button tone="ghost" size="small" onClick={() => setNarrow(!narrow)}>
        Change the width
      </Button>
      <Card style={{ width: narrow ? 280 : 420, maxWidth: "100%" }}>
        <CardHeader>
          <CardTitle>Getting ready</CardTitle>
        </CardHeader>
        There are eight things on the checklist. You can add more once it has
        begun.
        <ButtonPair
          first={{ label: "Back to the list", icon: ArrowLeft, tone: "ghost" }}
          second={{ label: "Start meeting", icon: ArrowRight, tone: "primary" }}
        />
      </Card>
    </div>
  );
}`},needs:{parts:[`card`],packages:[]},title:e.scene,ground:`desk`,of:x})]})}export{S as default,g as meta};