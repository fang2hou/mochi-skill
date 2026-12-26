import{Ar as e,Ec as t,Ic as n,Lc as r,Mc as i,Or as a,Pc as o,Ts as s,ei as c,jr as l,kr as u,ni as d,o as f,ps as p,rc as m,s as h}from"./index-tch2V-rW.js";import{t as g}from"./refresh-cw-BZ61gzZu.js";var _={name:`save`,size:24,node:[[`path`,{d:`M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z`,key:`1c8476`}],[`path`,{d:`M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7`,key:`1ydtos`}],[`path`,{d:`M7 3v4a1 1 0 0 0 1 1h7`,key:`t51u73`}]]};_.node;var v=o(_),y=r(n(),1),b=m(),x={title:{ja:`操作の応答`,zh:`操作反馈`,en:`Feedback`},group:`display`,order:10},S=c({ja:{states:`状態`,statesNote:`幅は最初から最後まで変わりません。`,saveChanges:`変更を保存`,copy:`コピー`,rewrite:`書き直す`,alone:`単体で使う`,drafting:`下書きを作成中`,working:`処理中`,again:`もう一度描く`,scene:`ボタンの中で完了まで`,sceneNote:`押すと1秒あまり処理し、緑のチェックを描き終えると、縁から光が一度だけ広がります。`,saving:`保存中`,saved:`保存しました`,copyMinutes:`議事録をコピー`,copying:`コピー中`,copied:`コピーしました`,summarise:`要約を作成`,writing:`作成中`,written:`作成しました`},zh:{states:`状态`,statesNote:`宽度从头到尾不变。`,saveChanges:`保存更改`,copy:`复制`,rewrite:`改写`,alone:`单独使用`,drafting:`正在起草`,working:`处理中`,again:`再画一次`,scene:`在按钮里完成`,sceneNote:`点击后处理一秒多，再画出绿色的对勾，画完后边缘的光向外扩散一次。`,saving:`正在保存`,saved:`已保存`,copyMinutes:`复制会议纪要`,copying:`正在复制`,copied:`已复制`,summarise:`生成摘要`,writing:`正在生成`,written:`已生成`},en:{states:`States`,statesNote:`The width stays the same from start to finish.`,saveChanges:`Save changes`,copy:`Copy`,rewrite:`Rewrite`,alone:`On their own`,drafting:`Writing a draft`,working:`Working`,again:`Draw again`,scene:`From start to finish in the button`,sceneNote:`Press one: it works for a second or so, draws a green check, and then light spreads once from its edge.`,saving:`Saving`,saved:`Saved`,copyMinutes:`Copy the minutes`,copying:`Copying`,copied:`Copied`,summarise:`Summarise`,writing:`Writing`,written:`Written`}}),C=[`idle`,`working`,`done`],w=e=>new Promise(t=>{window.setTimeout(t,e)});function T(){let n=d(S),[r,o]=(0,y.useState)(0),c=l(),m=l(),_=l();return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(h,{title:n.states,props:[`feedback`],note:n.statesNote,code:{ja:`import { ArrowRight, Copy, Save } from "lucide-react";
import { type Feedback, FeedbackButton } from "./ui/feedback";
import { Icon } from "./ui/icon";

const states: readonly Feedback[] = ["idle", "working", "done"];

{states.map((state) => (
  <div key={state}>
    <FeedbackButton
      tone="primary"
      feedback={state}
      leading={<Icon icon={Save} />}
    >
      変更を保存
    </FeedbackButton>
    <FeedbackButton
      tone="ghost"
      size="small"
      feedback={state}
      leading={<Icon icon={Copy} />}
    >
      コピー
    </FeedbackButton>
    <FeedbackButton
      tone="ai"
      size="compact"
      feedback={state}
      trailing={<Icon icon={ArrowRight} />}
    >
      書き直す
    </FeedbackButton>
  </div>
))}`,zh:`import { ArrowRight, Copy, Save } from "lucide-react";
import { type Feedback, FeedbackButton } from "./ui/feedback";
import { Icon } from "./ui/icon";

const states: readonly Feedback[] = ["idle", "working", "done"];

{states.map((state) => (
  <div key={state}>
    <FeedbackButton
      tone="primary"
      feedback={state}
      leading={<Icon icon={Save} />}
    >
      保存更改
    </FeedbackButton>
    <FeedbackButton
      tone="ghost"
      size="small"
      feedback={state}
      leading={<Icon icon={Copy} />}
    >
      复制
    </FeedbackButton>
    <FeedbackButton
      tone="ai"
      size="compact"
      feedback={state}
      trailing={<Icon icon={ArrowRight} />}
    >
      改写
    </FeedbackButton>
  </div>
))}`,en:`import { ArrowRight, Copy, Save } from "lucide-react";
import { type Feedback, FeedbackButton } from "./ui/feedback";
import { Icon } from "./ui/icon";

const states: readonly Feedback[] = ["idle", "working", "done"];

{states.map((state) => (
  <div key={state}>
    <FeedbackButton
      tone="primary"
      feedback={state}
      leading={<Icon icon={Save} />}
    >
      Save changes
    </FeedbackButton>
    <FeedbackButton
      tone="ghost"
      size="small"
      feedback={state}
      leading={<Icon icon={Copy} />}
    >
      Copy
    </FeedbackButton>
    <FeedbackButton
      tone="ai"
      size="compact"
      feedback={state}
      trailing={<Icon icon={ArrowRight} />}
    >
      Rewrite
    </FeedbackButton>
  </div>
))}`},children:C.map(e=>(0,b.jsxs)(f,{name:e,children:[(0,b.jsx)(u,{tone:`primary`,feedback:e,leading:(0,b.jsx)(p,{icon:v}),children:n.saveChanges}),(0,b.jsx)(u,{tone:`ghost`,size:`small`,feedback:e,leading:(0,b.jsx)(p,{icon:t}),children:n.copy}),(0,b.jsx)(u,{tone:`ai`,size:`compact`,feedback:e,trailing:(0,b.jsx)(p,{icon:i}),children:n.rewrite})]},e))}),(0,b.jsxs)(h,{title:n.alone,props:[`Thinking`,`DrawnCheck`],code:{ja:`import { RefreshCw } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { DrawnCheck, Thinking } from "./ui/feedback";
import { Icon } from "./ui/icon";

const [round, setRound] = useState(0);

<Thinking label="下書きを作成中" />
<Thinking aria-label="処理中" />

<span key={round}>
  <DrawnCheck size={16} />
  <DrawnCheck />
</span>
<Button
  tone="quiet"
  size="compact"
  leading={<Icon icon={RefreshCw} />}
  onClick={() => setRound(round + 1)}
>
  もう一度描く
</Button>`,zh:`import { RefreshCw } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { DrawnCheck, Thinking } from "./ui/feedback";
import { Icon } from "./ui/icon";

const [round, setRound] = useState(0);

<Thinking label="正在起草" />
<Thinking aria-label="处理中" />

<span key={round}>
  <DrawnCheck size={16} />
  <DrawnCheck />
</span>
<Button
  tone="quiet"
  size="compact"
  leading={<Icon icon={RefreshCw} />}
  onClick={() => setRound(round + 1)}
>
  再画一次
</Button>`,en:`import { RefreshCw } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { DrawnCheck, Thinking } from "./ui/feedback";
import { Icon } from "./ui/icon";

const [round, setRound] = useState(0);

<Thinking label="Writing a draft" />
<Thinking aria-label="Working" />

<span key={round}>
  <DrawnCheck size={16} />
  <DrawnCheck />
</span>
<Button
  tone="quiet"
  size="compact"
  leading={<Icon icon={RefreshCw} />}
  onClick={() => setRound(round + 1)}
>
  Draw again
</Button>`},children:[(0,b.jsxs)(f,{name:`Thinking`,children:[(0,b.jsx)(e,{label:n.drafting}),(0,b.jsx)(e,{"aria-label":n.working})]}),(0,b.jsxs)(f,{name:`DrawnCheck`,children:[(0,b.jsxs)(`span`,{className:`pv-feedback-checks`,children:[(0,b.jsx)(a,{size:16}),(0,b.jsx)(a,{})]},r),(0,b.jsx)(s,{tone:`quiet`,size:`compact`,leading:(0,b.jsx)(p,{icon:g}),onClick:()=>o(r+1),children:n.again})]})]}),(0,b.jsx)(h,{title:n.scene,props:[`FeedbackButton`,`useFeedback`],note:n.sceneNote,code:{ja:`import { Copy, Save } from "lucide-react";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Icon } from "./ui/icon";

const wait = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

const saving = useFeedback();
const copying = useFeedback();
const sending = useFeedback();

<FeedbackButton
  tone="primary"
  feedback={saving.state}
  workingLabel="保存中"
  doneLabel="保存しました"
  leading={<Icon icon={Save} />}
  onClick={() => void saving.run(() => wait(1400))}
>
  変更を保存
</FeedbackButton>
<FeedbackButton
  tone="ghost"
  feedback={copying.state}
  workingLabel="コピー中"
  doneLabel="コピーしました"
  leading={<Icon icon={Copy} />}
  onClick={() => void copying.run(() => wait(200))}
>
  議事録をコピー
</FeedbackButton>
<FeedbackButton
  tone="ai"
  feedback={sending.state}
  workingLabel="作成中"
  doneLabel="作成しました"
  onClick={() => void sending.run(() => wait(2400))}
>
  要約を作成
</FeedbackButton>`,zh:`import { Copy, Save } from "lucide-react";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Icon } from "./ui/icon";

const wait = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

const saving = useFeedback();
const copying = useFeedback();
const sending = useFeedback();

<FeedbackButton
  tone="primary"
  feedback={saving.state}
  workingLabel="正在保存"
  doneLabel="已保存"
  leading={<Icon icon={Save} />}
  onClick={() => void saving.run(() => wait(1400))}
>
  保存更改
</FeedbackButton>
<FeedbackButton
  tone="ghost"
  feedback={copying.state}
  workingLabel="正在复制"
  doneLabel="已复制"
  leading={<Icon icon={Copy} />}
  onClick={() => void copying.run(() => wait(200))}
>
  复制会议纪要
</FeedbackButton>
<FeedbackButton
  tone="ai"
  feedback={sending.state}
  workingLabel="正在生成"
  doneLabel="已生成"
  onClick={() => void sending.run(() => wait(2400))}
>
  生成摘要
</FeedbackButton>`,en:`import { Copy, Save } from "lucide-react";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Icon } from "./ui/icon";

const wait = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

const saving = useFeedback();
const copying = useFeedback();
const sending = useFeedback();

<FeedbackButton
  tone="primary"
  feedback={saving.state}
  workingLabel="Saving"
  doneLabel="Saved"
  leading={<Icon icon={Save} />}
  onClick={() => void saving.run(() => wait(1400))}
>
  Save changes
</FeedbackButton>
<FeedbackButton
  tone="ghost"
  feedback={copying.state}
  workingLabel="Copying"
  doneLabel="Copied"
  leading={<Icon icon={Copy} />}
  onClick={() => void copying.run(() => wait(200))}
>
  Copy the minutes
</FeedbackButton>
<FeedbackButton
  tone="ai"
  feedback={sending.state}
  workingLabel="Writing"
  doneLabel="Written"
  onClick={() => void sending.run(() => wait(2400))}
>
  Summarise
</FeedbackButton>`},children:(0,b.jsxs)(f,{children:[(0,b.jsx)(u,{tone:`primary`,feedback:c.state,workingLabel:n.saving,doneLabel:n.saved,leading:(0,b.jsx)(p,{icon:v}),onClick:()=>void c.run(()=>w(1400)),children:n.saveChanges}),(0,b.jsx)(u,{tone:`ghost`,feedback:m.state,workingLabel:n.copying,doneLabel:n.copied,leading:(0,b.jsx)(p,{icon:t}),onClick:()=>void m.run(()=>w(200)),children:n.copyMinutes}),(0,b.jsx)(u,{tone:`ai`,feedback:_.state,workingLabel:n.writing,doneLabel:n.written,onClick:()=>void _.run(()=>w(2400)),children:n.summarise})]})})]})}export{T as default,x as meta};