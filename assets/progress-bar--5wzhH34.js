import{$c as e,Fs as t,Gn as n,Kn as r,Qc as i,Wn as a,ci as o,dr as s,fr as c,pc as l,pr as u,ui as d}from"./index-BEZZwldl.js";var f=e(i(),1),p=l(),m={title:{ja:`進捗バー`,zh:`进度条`,en:`Progress bar`},group:`display`,order:5},h=o({ja:{basic:`基本`,labelled:`ラベルと値`,empty:`空`,barely:`始まったばかり`,complete:`完了`,unknown:`長さが不明`,tones:`色調`,importing:`取り込みの進捗`,edges:`端の値`,edgesNote:`空、わずか、完了、そして長さがわからないときです。`,loading:`読み込みの進捗`,scene:`資料の取り込み`,sceneNote:`数字が変わっても幅は変わりません。`,files:`資料を取り込んでいます`,done:(e,t)=>`${t}件中${e}件`,back:`1件戻す`,forward:`1件進める`},zh:{basic:`基本用法`,labelled:`带标签和数值`,empty:`空`,barely:`刚开始`,complete:`完成`,unknown:`长度未知`,tones:`色调`,importing:`导入进度`,edges:`边界`,edgesNote:`空、极小、完成，以及长度未知。`,loading:`读取进度`,scene:`导入资料`,sceneNote:`数字变化时宽度不变。`,files:`正在导入资料`,done:(e,t)=>`共 ${t} 份，已完成 ${e} 份`,back:`退回一份`,forward:`前进一份`},en:{basic:`Basic`,labelled:`With a label and a value`,empty:`Empty`,barely:`Barely begun`,complete:`Complete`,unknown:`Unknown length`,tones:`Tones`,importing:`Import progress`,edges:`Edges`,edgesNote:`Empty, barely begun, complete, and of unknown length.`,loading:`Loading progress`,scene:`Importing files`,sceneNote:`The width holds while the figures change.`,files:`Importing files`,done:(e,t)=>`${e} of ${t}`,back:`One back`,forward:`One more`}});function g(){let e=d(h);return(0,p.jsx)(a,{value:40,label:e.loading,style:{width:320}})}function _(){let e=d(h);return(0,p.jsxs)(u,{by:`tone`,wide:!0,children:[(0,p.jsx)(a,{tone:`success`,value:18,label:e.importing}),(0,p.jsx)(a,{tone:`accent`,value:36,label:e.importing}),(0,p.jsx)(a,{tone:`ai`,value:54,label:e.importing}),(0,p.jsx)(a,{tone:`warning`,value:72,label:e.importing}),(0,p.jsx)(a,{tone:`danger`,value:90,label:e.importing})]})}function v(){let e=d(h);return(0,p.jsx)(`div`,{style:{width:320},children:(0,p.jsxs)(a,{value:45,children:[(0,p.jsx)(n,{children:e.files}),(0,p.jsx)(r,{})]})})}function y(){let e=d(h);return(0,p.jsx)(u,{by:`value`,children:(0,p.jsx)(a,{value:0,label:e.loading,style:{width:320}})})}function b(){let e=d(h);return(0,p.jsx)(u,{by:`value`,children:(0,p.jsx)(a,{value:2,label:e.loading,style:{width:320}})})}function x(){let e=d(h);return(0,p.jsx)(u,{by:`value`,children:(0,p.jsx)(a,{value:100,label:e.loading,style:{width:320}})})}function S(){let e=d(h);return(0,p.jsx)(u,{by:`value`,children:(0,p.jsx)(a,{value:null,label:e.loading,style:{width:320}})})}function C(){let e=d(h),[i,o]=(0,f.useState)(3);return(0,p.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-8)`,width:360},children:[(0,p.jsxs)(a,{value:i,max:8,children:[(0,p.jsx)(n,{children:e.files}),(0,p.jsx)(r,{children:()=>e.done(i,8)})]}),(0,p.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`1fr 1fr`,gap:`var(--space-4)`},children:[(0,p.jsx)(t,{tone:`ghost`,size:`small`,disabled:i===0,onClick:()=>o(i-1),children:e.back}),(0,p.jsx)(t,{tone:`primary`,size:`small`,disabled:i===8,onClick:()=>o(i+1),children:e.forward})]})]})}function w(){let e=d(h);return(0,p.jsxs)(c,{children:[(0,p.jsx)(s,{id:`basic`,code:{ja:`import { ProgressBar } from "./ui/progress-bar";

export function Basic() {
  return (
    <ProgressBar value={40} label="読み込みの進捗" style={{ width: 320 }} />
  );
}`,zh:`import { ProgressBar } from "./ui/progress-bar";

export function Basic() {
  return <ProgressBar value={40} label="读取进度" style={{ width: 320 }} />;
}`,en:`import { ProgressBar } from "./ui/progress-bar";

export function Basic() {
  return (
    <ProgressBar value={40} label="Loading progress" style={{ width: 320 }} />
  );
}`},needs:{parts:[],packages:[]},title:e.basic,of:g}),(0,p.jsx)(s,{id:`tones`,code:{ja:`import { ProgressBar } from "./ui/progress-bar";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <ProgressBar tone="success" value={18} label="取り込みの進捗" />
      <ProgressBar tone="accent" value={36} label="取り込みの進捗" />
      <ProgressBar tone="ai" value={54} label="取り込みの進捗" />
      <ProgressBar tone="warning" value={72} label="取り込みの進捗" />
      <ProgressBar tone="danger" value={90} label="取り込みの進捗" />
    </div>
  );
}`,zh:`import { ProgressBar } from "./ui/progress-bar";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <ProgressBar tone="success" value={18} label="导入进度" />
      <ProgressBar tone="accent" value={36} label="导入进度" />
      <ProgressBar tone="ai" value={54} label="导入进度" />
      <ProgressBar tone="warning" value={72} label="导入进度" />
      <ProgressBar tone="danger" value={90} label="导入进度" />
    </div>
  );
}`,en:`import { ProgressBar } from "./ui/progress-bar";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <ProgressBar tone="success" value={18} label="Import progress" />
      <ProgressBar tone="accent" value={36} label="Import progress" />
      <ProgressBar tone="ai" value={54} label="Import progress" />
      <ProgressBar tone="warning" value={72} label="Import progress" />
      <ProgressBar tone="danger" value={90} label="Import progress" />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.tones,of:_}),(0,p.jsx)(s,{id:`labelled`,code:{ja:`import { ProgressBar, ProgressLabel, ProgressValue } from "./ui/progress-bar";

export function Labelled() {
  return (
    <div style={{ width: 320 }}>
      <ProgressBar value={45}>
        <ProgressLabel>資料を取り込んでいます</ProgressLabel>
        <ProgressValue />
      </ProgressBar>
    </div>
  );
}`,zh:`import { ProgressBar, ProgressLabel, ProgressValue } from "./ui/progress-bar";

export function Labelled() {
  return (
    <div style={{ width: 320 }}>
      <ProgressBar value={45}>
        <ProgressLabel>正在导入资料</ProgressLabel>
        <ProgressValue />
      </ProgressBar>
    </div>
  );
}`,en:`import { ProgressBar, ProgressLabel, ProgressValue } from "./ui/progress-bar";

export function Labelled() {
  return (
    <div style={{ width: 320 }}>
      <ProgressBar value={45}>
        <ProgressLabel>Importing files</ProgressLabel>
        <ProgressValue />
      </ProgressBar>
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.labelled,of:v}),(0,p.jsx)(s,{id:`empty`,code:{ja:`import { ProgressBar } from "./ui/progress-bar";

export function Empty() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <ProgressBar value={0} label="読み込みの進捗" style={{ width: 320 }} />
    </div>
  );
}`,zh:`import { ProgressBar } from "./ui/progress-bar";

export function Empty() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <ProgressBar value={0} label="读取进度" style={{ width: 320 }} />
    </div>
  );
}`,en:`import { ProgressBar } from "./ui/progress-bar";

export function Empty() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <ProgressBar value={0} label="Loading progress" style={{ width: 320 }} />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.empty,of:y}),(0,p.jsx)(s,{id:`barely-begun`,code:{ja:`import { ProgressBar } from "./ui/progress-bar";

export function BarelyBegun() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <ProgressBar value={2} label="読み込みの進捗" style={{ width: 320 }} />
    </div>
  );
}`,zh:`import { ProgressBar } from "./ui/progress-bar";

export function BarelyBegun() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <ProgressBar value={2} label="读取进度" style={{ width: 320 }} />
    </div>
  );
}`,en:`import { ProgressBar } from "./ui/progress-bar";

export function BarelyBegun() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <ProgressBar value={2} label="Loading progress" style={{ width: 320 }} />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.barely,of:b}),(0,p.jsx)(s,{id:`complete`,code:{ja:`import { ProgressBar } from "./ui/progress-bar";

export function Complete() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <ProgressBar value={100} label="読み込みの進捗" style={{ width: 320 }} />
    </div>
  );
}`,zh:`import { ProgressBar } from "./ui/progress-bar";

export function Complete() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <ProgressBar value={100} label="读取进度" style={{ width: 320 }} />
    </div>
  );
}`,en:`import { ProgressBar } from "./ui/progress-bar";

export function Complete() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <ProgressBar
        value={100}
        label="Loading progress"
        style={{ width: 320 }}
      />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.complete,of:x}),(0,p.jsx)(s,{id:`unknown-length`,code:{ja:`import { ProgressBar } from "./ui/progress-bar";

export function UnknownLength() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <ProgressBar value={null} label="読み込みの進捗" style={{ width: 320 }} />
    </div>
  );
}`,zh:`import { ProgressBar } from "./ui/progress-bar";

export function UnknownLength() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <ProgressBar value={null} label="读取进度" style={{ width: 320 }} />
    </div>
  );
}`,en:`import { ProgressBar } from "./ui/progress-bar";

export function UnknownLength() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <ProgressBar
        value={null}
        label="Loading progress"
        style={{ width: 320 }}
      />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.unknown,of:S}),(0,p.jsx)(s,{id:`importing-files`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { ProgressBar, ProgressLabel, ProgressValue } from "./ui/progress-bar";

export function ImportingFiles() {
  const [finished, setFinished] = useState(3);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 360 }}>
      <ProgressBar value={finished} max={8}>
        <ProgressLabel>資料を取り込んでいます</ProgressLabel>
        <ProgressValue>{() => \`\${8}件中\${finished}件\`}</ProgressValue>
      </ProgressBar>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "var(--space-4)",
        }}
      >
        <Button
          tone="ghost"
          size="small"
          disabled={finished === 0}
          onClick={() => setFinished(finished - 1)}
        >
          1件戻す
        </Button>
        <Button
          tone="primary"
          size="small"
          disabled={finished === 8}
          onClick={() => setFinished(finished + 1)}
        >
          1件進める
        </Button>
      </div>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { ProgressBar, ProgressLabel, ProgressValue } from "./ui/progress-bar";

export function ImportingFiles() {
  const [finished, setFinished] = useState(3);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 360 }}>
      <ProgressBar value={finished} max={8}>
        <ProgressLabel>正在导入资料</ProgressLabel>
        <ProgressValue>
          {() => \`共 \${8} 份，已完成 \${finished} 份\`}
        </ProgressValue>
      </ProgressBar>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "var(--space-4)",
        }}
      >
        <Button
          tone="ghost"
          size="small"
          disabled={finished === 0}
          onClick={() => setFinished(finished - 1)}
        >
          退回一份
        </Button>
        <Button
          tone="primary"
          size="small"
          disabled={finished === 8}
          onClick={() => setFinished(finished + 1)}
        >
          前进一份
        </Button>
      </div>
    </div>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { ProgressBar, ProgressLabel, ProgressValue } from "./ui/progress-bar";

export function ImportingFiles() {
  const [finished, setFinished] = useState(3);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 360 }}>
      <ProgressBar value={finished} max={8}>
        <ProgressLabel>Importing files</ProgressLabel>
        <ProgressValue>{() => \`\${finished} of \${8}\`}</ProgressValue>
      </ProgressBar>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "var(--space-4)",
        }}
      >
        <Button
          tone="ghost"
          size="small"
          disabled={finished === 0}
          onClick={() => setFinished(finished - 1)}
        >
          One back
        </Button>
        <Button
          tone="primary"
          size="small"
          disabled={finished === 8}
          onClick={() => setFinished(finished + 1)}
        >
          One more
        </Button>
      </div>
    </div>
  );
}`},needs:{parts:[`button`],packages:[]},title:e.scene,note:e.sceneNote,of:C})]})}export{w as default,m as meta};