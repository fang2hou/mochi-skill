import{Bc as e,Fr as t,Ir as n,Lr as r,Ps as i,Qc as a,Rr as o,Yc as s,Zc as c,ci as l,dr as u,fc as d,fr as f,qc as p,ui as m,xs as h}from"./index-BwN-Vteh.js";import{t as g}from"./refresh-cw-DL5VP5hQ.js";var _={name:`save`,size:24,node:[[`path`,{d:`M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z`,key:`1c8476`}],[`path`,{d:`M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7`,key:`1ydtos`}],[`path`,{d:`M7 3v4a1 1 0 0 0 1 1h7`,key:`t51u73`}]]};_.node;var v=s(_),y=a(c(),1),b=d(),x={title:{ja:`操作の応答`,zh:`操作反馈`,en:`Feedback`},group:`display`,order:10},S=l({ja:{basic:`基本`,atRest:`待機中`,workingTitle:`処理中`,doneTitle:`完了`,thinking:`考え中の点`,check:`描かれるチェック`,states:`状態`,statesNote:`幅は最初から最後まで変わりません。`,saveChanges:`変更を保存`,copy:`コピー`,rewrite:`書き直す`,alone:`単体で使う`,drafting:`下書きを作成中`,working:`処理中`,again:`もう一度描く`,scene:`ボタンの中で完了まで`,sceneNote:`押すと1秒あまり処理し、緑のチェックを描き終えると、縁から光が一度だけ広がります。`,saving:`保存中`,saved:`保存しました`,copyMinutes:`議事録をコピー`,copying:`コピー中`,copied:`コピーしました`,summarise:`要約を作成`,writing:`作成中`,written:`作成しました`},zh:{basic:`基本用法`,atRest:`静止`,workingTitle:`处理中`,doneTitle:`完成`,thinking:`思考中的圆点`,check:`画出的对勾`,states:`状态`,statesNote:`宽度从头到尾不变。`,saveChanges:`保存更改`,copy:`复制`,rewrite:`改写`,alone:`单独使用`,drafting:`正在起草`,working:`处理中`,again:`再画一次`,scene:`在按钮里完成`,sceneNote:`点击后处理一秒多，再画出绿色的对勾，画完后边缘的光向外扩散一次。`,saving:`正在保存`,saved:`已保存`,copyMinutes:`复制会议纪要`,copying:`正在复制`,copied:`已复制`,summarise:`生成摘要`,writing:`正在生成`,written:`已生成`},en:{basic:`Basic`,atRest:`At rest`,workingTitle:`Working`,doneTitle:`Done`,thinking:`Thinking dots`,check:`Drawn check`,states:`States`,statesNote:`The width stays the same from start to finish.`,saveChanges:`Save changes`,copy:`Copy`,rewrite:`Rewrite`,alone:`On their own`,drafting:`Writing a draft`,working:`Working`,again:`Draw again`,scene:`From start to finish in the button`,sceneNote:`Press one: it works for a second or so, draws a green check, and then light spreads once from its edge.`,saving:`Saving`,saved:`Saved`,copyMinutes:`Copy the minutes`,copying:`Copying`,copied:`Copied`,summarise:`Summarise`,writing:`Writing`,written:`Written`}});function C(){let e=m(S),{state:t,run:r}=o(),i=()=>new Promise(e=>setTimeout(e,1400));return(0,b.jsx)(n,{tone:`primary`,feedback:t,leading:(0,b.jsx)(h,{icon:v}),onClick:()=>void r(i),children:e.saveChanges})}function w(){let t=m(S);return(0,b.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,justifyContent:`center`,gap:`var(--space-5)`},children:[(0,b.jsx)(n,{tone:`primary`,feedback:`idle`,leading:(0,b.jsx)(h,{icon:v}),children:t.saveChanges}),(0,b.jsx)(n,{tone:`ghost`,size:`small`,feedback:`idle`,leading:(0,b.jsx)(h,{icon:e}),children:t.copy}),(0,b.jsx)(n,{tone:`ai`,size:`compact`,feedback:`idle`,trailing:(0,b.jsx)(h,{icon:p}),children:t.rewrite})]})}function T(){let t=m(S);return(0,b.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,justifyContent:`center`,gap:`var(--space-5)`},children:[(0,b.jsx)(n,{tone:`primary`,feedback:`working`,leading:(0,b.jsx)(h,{icon:v}),children:t.saveChanges}),(0,b.jsx)(n,{tone:`ghost`,size:`small`,feedback:`working`,leading:(0,b.jsx)(h,{icon:e}),children:t.copy}),(0,b.jsx)(n,{tone:`ai`,size:`compact`,feedback:`working`,trailing:(0,b.jsx)(h,{icon:p}),children:t.rewrite})]})}function E(){let t=m(S);return(0,b.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,justifyContent:`center`,gap:`var(--space-5)`},children:[(0,b.jsx)(n,{tone:`primary`,feedback:`done`,leading:(0,b.jsx)(h,{icon:v}),children:t.saveChanges}),(0,b.jsx)(n,{tone:`ghost`,size:`small`,feedback:`done`,leading:(0,b.jsx)(h,{icon:e}),children:t.copy}),(0,b.jsx)(n,{tone:`ai`,size:`compact`,feedback:`done`,trailing:(0,b.jsx)(h,{icon:p}),children:t.rewrite})]})}function D(){let e=m(S);return(0,b.jsxs)(`div`,{style:{display:`flex`,gap:`var(--space-8)`},children:[(0,b.jsx)(r,{label:e.drafting}),(0,b.jsx)(r,{"aria-label":e.working})]})}function O(){let e=m(S),[n,r]=(0,y.useState)(0);return(0,b.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`var(--space-6)`},children:[(0,b.jsxs)(`span`,{style:{display:`inline-flex`,alignItems:`center`,gap:`var(--space-5)`,color:`var(--color-success)`},children:[(0,b.jsx)(t,{size:16}),(0,b.jsx)(t,{})]},n),(0,b.jsx)(i,{tone:`quiet`,size:`compact`,leading:(0,b.jsx)(h,{icon:g}),onClick:()=>r(n+1),children:e.again})]})}function k(){let t=m(S),r=o(),i=o(),a=o(),s=e=>new Promise(t=>setTimeout(t,e));return(0,b.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,justifyContent:`center`,gap:`var(--space-5)`},children:[(0,b.jsx)(n,{tone:`primary`,feedback:r.state,workingLabel:t.saving,doneLabel:t.saved,leading:(0,b.jsx)(h,{icon:v}),onClick:()=>void r.run(()=>s(1400)),children:t.saveChanges}),(0,b.jsx)(n,{tone:`ghost`,feedback:i.state,workingLabel:t.copying,doneLabel:t.copied,leading:(0,b.jsx)(h,{icon:e}),onClick:()=>void i.run(()=>s(200)),children:t.copyMinutes}),(0,b.jsx)(n,{tone:`ai`,feedback:a.state,workingLabel:t.writing,doneLabel:t.written,onClick:()=>void a.run(()=>s(2400)),children:t.summarise})]})}function A(){let e=m(S);return(0,b.jsxs)(f,{children:[(0,b.jsx)(u,{id:`basic`,code:{ja:`import { Save } from "lucide-react";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function Basic() {
  const { state, run } = useFeedback();
  const save = () => new Promise<void>((done) => setTimeout(done, 1400));
  return (
    <FeedbackButton
      tone="primary"
      feedback={state}
      leading={<Icon icon={Save} />}
      onClick={() => void run(save)}
    >
      変更を保存
    </FeedbackButton>
  );
}`,zh:`import { Save } from "lucide-react";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function Basic() {
  const { state, run } = useFeedback();
  const save = () => new Promise<void>((done) => setTimeout(done, 1400));
  return (
    <FeedbackButton
      tone="primary"
      feedback={state}
      leading={<Icon icon={Save} />}
      onClick={() => void run(save)}
    >
      保存更改
    </FeedbackButton>
  );
}`,en:`import { Save } from "lucide-react";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function Basic() {
  const { state, run } = useFeedback();
  const save = () => new Promise<void>((done) => setTimeout(done, 1400));
  return (
    <FeedbackButton
      tone="primary"
      feedback={state}
      leading={<Icon icon={Save} />}
      onClick={() => void run(save)}
    >
      Save changes
    </FeedbackButton>
  );
}`},needs:{parts:[],packages:[]},title:e.basic,of:C}),(0,b.jsx)(u,{id:`at-rest`,code:{ja:`import { ArrowRight, Copy, Save } from "lucide-react";
import { FeedbackButton } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function AtRest() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-5)",
      }}
    >
      <FeedbackButton
        tone="primary"
        feedback="idle"
        leading={<Icon icon={Save} />}
      >
        変更を保存
      </FeedbackButton>
      <FeedbackButton
        tone="ghost"
        size="small"
        feedback="idle"
        leading={<Icon icon={Copy} />}
      >
        コピー
      </FeedbackButton>
      <FeedbackButton
        tone="ai"
        size="compact"
        feedback="idle"
        trailing={<Icon icon={ArrowRight} />}
      >
        書き直す
      </FeedbackButton>
    </div>
  );
}`,zh:`import { ArrowRight, Copy, Save } from "lucide-react";
import { FeedbackButton } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function AtRest() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-5)",
      }}
    >
      <FeedbackButton
        tone="primary"
        feedback="idle"
        leading={<Icon icon={Save} />}
      >
        保存更改
      </FeedbackButton>
      <FeedbackButton
        tone="ghost"
        size="small"
        feedback="idle"
        leading={<Icon icon={Copy} />}
      >
        复制
      </FeedbackButton>
      <FeedbackButton
        tone="ai"
        size="compact"
        feedback="idle"
        trailing={<Icon icon={ArrowRight} />}
      >
        改写
      </FeedbackButton>
    </div>
  );
}`,en:`import { ArrowRight, Copy, Save } from "lucide-react";
import { FeedbackButton } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function AtRest() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-5)",
      }}
    >
      <FeedbackButton
        tone="primary"
        feedback="idle"
        leading={<Icon icon={Save} />}
      >
        Save changes
      </FeedbackButton>
      <FeedbackButton
        tone="ghost"
        size="small"
        feedback="idle"
        leading={<Icon icon={Copy} />}
      >
        Copy
      </FeedbackButton>
      <FeedbackButton
        tone="ai"
        size="compact"
        feedback="idle"
        trailing={<Icon icon={ArrowRight} />}
      >
        Rewrite
      </FeedbackButton>
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.atRest,of:w}),(0,b.jsx)(u,{id:`working`,code:{ja:`import { ArrowRight, Copy, Save } from "lucide-react";
import { FeedbackButton } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function Working() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-5)",
      }}
    >
      <FeedbackButton
        tone="primary"
        feedback="working"
        leading={<Icon icon={Save} />}
      >
        変更を保存
      </FeedbackButton>
      <FeedbackButton
        tone="ghost"
        size="small"
        feedback="working"
        leading={<Icon icon={Copy} />}
      >
        コピー
      </FeedbackButton>
      <FeedbackButton
        tone="ai"
        size="compact"
        feedback="working"
        trailing={<Icon icon={ArrowRight} />}
      >
        書き直す
      </FeedbackButton>
    </div>
  );
}`,zh:`import { ArrowRight, Copy, Save } from "lucide-react";
import { FeedbackButton } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function Working() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-5)",
      }}
    >
      <FeedbackButton
        tone="primary"
        feedback="working"
        leading={<Icon icon={Save} />}
      >
        保存更改
      </FeedbackButton>
      <FeedbackButton
        tone="ghost"
        size="small"
        feedback="working"
        leading={<Icon icon={Copy} />}
      >
        复制
      </FeedbackButton>
      <FeedbackButton
        tone="ai"
        size="compact"
        feedback="working"
        trailing={<Icon icon={ArrowRight} />}
      >
        改写
      </FeedbackButton>
    </div>
  );
}`,en:`import { ArrowRight, Copy, Save } from "lucide-react";
import { FeedbackButton } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function Working() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-5)",
      }}
    >
      <FeedbackButton
        tone="primary"
        feedback="working"
        leading={<Icon icon={Save} />}
      >
        Save changes
      </FeedbackButton>
      <FeedbackButton
        tone="ghost"
        size="small"
        feedback="working"
        leading={<Icon icon={Copy} />}
      >
        Copy
      </FeedbackButton>
      <FeedbackButton
        tone="ai"
        size="compact"
        feedback="working"
        trailing={<Icon icon={ArrowRight} />}
      >
        Rewrite
      </FeedbackButton>
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.workingTitle,note:e.statesNote,of:T}),(0,b.jsx)(u,{id:`done`,code:{ja:`import { ArrowRight, Copy, Save } from "lucide-react";
import { FeedbackButton } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function Done() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-5)",
      }}
    >
      <FeedbackButton
        tone="primary"
        feedback="done"
        leading={<Icon icon={Save} />}
      >
        変更を保存
      </FeedbackButton>
      <FeedbackButton
        tone="ghost"
        size="small"
        feedback="done"
        leading={<Icon icon={Copy} />}
      >
        コピー
      </FeedbackButton>
      <FeedbackButton
        tone="ai"
        size="compact"
        feedback="done"
        trailing={<Icon icon={ArrowRight} />}
      >
        書き直す
      </FeedbackButton>
    </div>
  );
}`,zh:`import { ArrowRight, Copy, Save } from "lucide-react";
import { FeedbackButton } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function Done() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-5)",
      }}
    >
      <FeedbackButton
        tone="primary"
        feedback="done"
        leading={<Icon icon={Save} />}
      >
        保存更改
      </FeedbackButton>
      <FeedbackButton
        tone="ghost"
        size="small"
        feedback="done"
        leading={<Icon icon={Copy} />}
      >
        复制
      </FeedbackButton>
      <FeedbackButton
        tone="ai"
        size="compact"
        feedback="done"
        trailing={<Icon icon={ArrowRight} />}
      >
        改写
      </FeedbackButton>
    </div>
  );
}`,en:`import { ArrowRight, Copy, Save } from "lucide-react";
import { FeedbackButton } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function Done() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-5)",
      }}
    >
      <FeedbackButton
        tone="primary"
        feedback="done"
        leading={<Icon icon={Save} />}
      >
        Save changes
      </FeedbackButton>
      <FeedbackButton
        tone="ghost"
        size="small"
        feedback="done"
        leading={<Icon icon={Copy} />}
      >
        Copy
      </FeedbackButton>
      <FeedbackButton
        tone="ai"
        size="compact"
        feedback="done"
        trailing={<Icon icon={ArrowRight} />}
      >
        Rewrite
      </FeedbackButton>
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.doneTitle,of:E}),(0,b.jsx)(u,{id:`thinking-dots`,code:{ja:`import { Thinking } from "./ui/feedback";

export function ThinkingDots() {
  return (
    <div style={{ display: "flex", gap: "var(--space-8)" }}>
      <Thinking label="下書きを作成中" />
      <Thinking aria-label="処理中" />
    </div>
  );
}`,zh:`import { Thinking } from "./ui/feedback";

export function ThinkingDots() {
  return (
    <div style={{ display: "flex", gap: "var(--space-8)" }}>
      <Thinking label="正在起草" />
      <Thinking aria-label="处理中" />
    </div>
  );
}`,en:`import { Thinking } from "./ui/feedback";

export function ThinkingDots() {
  return (
    <div style={{ display: "flex", gap: "var(--space-8)" }}>
      <Thinking label="Writing a draft" />
      <Thinking aria-label="Working" />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.thinking,of:D}),(0,b.jsx)(u,{id:`check`,code:{ja:`import { RefreshCw } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { DrawnCheck } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function Check() {
  const [round, setRound] = useState(0);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--space-6)",
      }}
    >
      <span
        key={round}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "var(--space-5)",
          color: "var(--color-success)",
        }}
      >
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
      </Button>
    </div>
  );
}`,zh:`import { RefreshCw } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { DrawnCheck } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function Check() {
  const [round, setRound] = useState(0);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--space-6)",
      }}
    >
      <span
        key={round}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "var(--space-5)",
          color: "var(--color-success)",
        }}
      >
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
      </Button>
    </div>
  );
}`,en:`import { RefreshCw } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { DrawnCheck } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function Check() {
  const [round, setRound] = useState(0);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--space-6)",
      }}
    >
      <span
        key={round}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "var(--space-5)",
          color: "var(--color-success)",
        }}
      >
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
      </Button>
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.check,of:O}),(0,b.jsx)(u,{id:`to-the-end`,code:{ja:`import { Copy, Save } from "lucide-react";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function ToTheEnd() {
  const saving = useFeedback();
  const copying = useFeedback();
  const writing = useFeedback();
  const wait = (ms: number) =>
    new Promise<void>((done) => setTimeout(done, ms));
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "var(--space-5)",
      }}
    >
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
        feedback={writing.state}
        workingLabel="作成中"
        doneLabel="作成しました"
        onClick={() => void writing.run(() => wait(2400))}
      >
        要約を作成
      </FeedbackButton>
    </div>
  );
}`,zh:`import { Copy, Save } from "lucide-react";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function ToTheEnd() {
  const saving = useFeedback();
  const copying = useFeedback();
  const writing = useFeedback();
  const wait = (ms: number) =>
    new Promise<void>((done) => setTimeout(done, ms));
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "var(--space-5)",
      }}
    >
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
        feedback={writing.state}
        workingLabel="正在生成"
        doneLabel="已生成"
        onClick={() => void writing.run(() => wait(2400))}
      >
        生成摘要
      </FeedbackButton>
    </div>
  );
}`,en:`import { Copy, Save } from "lucide-react";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function ToTheEnd() {
  const saving = useFeedback();
  const copying = useFeedback();
  const writing = useFeedback();
  const wait = (ms: number) =>
    new Promise<void>((done) => setTimeout(done, ms));
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "var(--space-5)",
      }}
    >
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
        feedback={writing.state}
        workingLabel="Writing"
        doneLabel="Written"
        onClick={() => void writing.run(() => wait(2400))}
      >
        Summarise
      </FeedbackButton>
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.scene,note:e.sceneNote,of:k})]})}export{A as default,x as meta};