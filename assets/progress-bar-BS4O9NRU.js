import{Gc as e,Hn as t,Kc as n,Ms as r,Un as i,Wn as a,ci as o,mr as s,oi as c,pr as l,uc as u}from"./index-DxttYhgb.js";var d=n(e(),1),f=u(),p={title:{ja:`進捗バー`,zh:`进度条`,en:`Progress bar`},group:`display`,order:5},m=c({ja:{tones:`色調`,importing:`取り込みの進捗`,edges:`端の値`,edgesNote:`空、わずか、完了、そして長さがわからないときです。`,loading:`読み込みの進捗`,scene:`資料の取り込み`,sceneNote:`数字が変わっても幅は変わりません。`,files:`資料を取り込んでいます`,done:(e,t)=>`${t}件中${e}件`,back:`1件戻す`,forward:`1件進める`},zh:{tones:`色调`,importing:`导入进度`,edges:`边界`,edgesNote:`空、极小、完成，以及长度未知。`,loading:`读取进度`,scene:`导入资料`,sceneNote:`数字变化时宽度不变。`,files:`正在导入资料`,done:(e,t)=>`共 ${t} 份，已完成 ${e} 份`,back:`退回一份`,forward:`前进一份`},en:{tones:`Tones`,importing:`Import progress`,edges:`Edges`,edgesNote:`Empty, barely begun, complete, and of unknown length.`,loading:`Loading progress`,scene:`Importing files`,sceneNote:`The width holds while the figures change.`,files:`Importing files`,done:(e,t)=>`${e} of ${t}`,back:`One back`,forward:`One more`}}),h=[`success`,`accent`,`ai`,`warning`,`danger`],g=8;function _(){let e=o(m),[n,c]=(0,d.useState)(3);return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(s,{title:e.tones,props:[`tone`],code:{ja:`import { ProgressBar, type ProgressTone } from "./ui/progress-bar";

const tones: readonly ProgressTone[] = [
  "success",
  "accent",
  "ai",
  "warning",
  "danger",
];

{tones.map((tone, index) => (
  <div key={tone}>
    <div>
      <ProgressBar
        value={(index + 1) * 18}
        tone={tone}
        label="取り込みの進捗"
      />
    </div>
  </div>
))}`,zh:`import { ProgressBar, type ProgressTone } from "./ui/progress-bar";

const tones: readonly ProgressTone[] = [
  "success",
  "accent",
  "ai",
  "warning",
  "danger",
];

{tones.map((tone, index) => (
  <div key={tone}>
    <div>
      <ProgressBar
        value={(index + 1) * 18}
        tone={tone}
        label="导入进度"
      />
    </div>
  </div>
))}`,en:`import { ProgressBar, type ProgressTone } from "./ui/progress-bar";

const tones: readonly ProgressTone[] = [
  "success",
  "accent",
  "ai",
  "warning",
  "danger",
];

{tones.map((tone, index) => (
  <div key={tone}>
    <div>
      <ProgressBar
        value={(index + 1) * 18}
        tone={tone}
        label="Import progress"
      />
    </div>
  </div>
))}`},children:h.map((n,r)=>(0,f.jsx)(l,{name:n,children:(0,f.jsx)(`div`,{className:`pv-progress-bar-width`,children:(0,f.jsx)(t,{value:(r+1)*18,tone:n,label:e.importing})})},n))}),(0,f.jsx)(s,{title:e.edges,props:[`value`],note:e.edgesNote,code:{ja:`import { ProgressBar } from "./ui/progress-bar";

{[0, 2, 100, null].map((value) => (
  <div key={value}>
    <div>
      <ProgressBar value={value} label="読み込みの進捗" />
    </div>
  </div>
))}`,zh:`import { ProgressBar } from "./ui/progress-bar";

{[0, 2, 100, null].map((value) => (
  <div key={value}>
    <div>
      <ProgressBar value={value} label="读取进度" />
    </div>
  </div>
))}`,en:`import { ProgressBar } from "./ui/progress-bar";

{[0, 2, 100, null].map((value) => (
  <div key={value}>
    <div>
      <ProgressBar value={value} label="Loading progress" />
    </div>
  </div>
))}`},children:[0,2,100,null].map(n=>(0,f.jsx)(l,{name:String(n),children:(0,f.jsx)(`div`,{className:`pv-progress-bar-width`,children:(0,f.jsx)(t,{value:n,label:e.loading})})},n))}),(0,f.jsx)(s,{title:e.scene,note:e.sceneNote,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import {
  ProgressBar,
  ProgressLabel,
  ProgressValue,
} from "./ui/progress-bar";

const fileCount = 8;

const [finished, setFinished] = useState(3);

<div>
  <ProgressBar value={finished} max={fileCount}>
    <ProgressLabel>資料を取り込んでいます</ProgressLabel>
    <ProgressValue>{() => (done, all) => \`\${all}\\u4EF6\\u4E2D\${done}\\u4EF6\`(finished, fileCount)}</ProgressValue>
  </ProgressBar>
  <div>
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
      disabled={finished === fileCount}
      onClick={() => setFinished(finished + 1)}
    >
      1件進める
    </Button>
  </div>
</div>`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import {
  ProgressBar,
  ProgressLabel,
  ProgressValue,
} from "./ui/progress-bar";

const fileCount = 8;

const [finished, setFinished] = useState(3);

<div>
  <ProgressBar value={finished} max={fileCount}>
    <ProgressLabel>正在导入资料</ProgressLabel>
    <ProgressValue>{() => (done, all) => \`\\u5171 \${all} \\u4EFD\\uFF0C\\u5DF2\\u5B8C\\u6210 \${done} \\u4EFD\`(finished, fileCount)}</ProgressValue>
  </ProgressBar>
  <div>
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
      disabled={finished === fileCount}
      onClick={() => setFinished(finished + 1)}
    >
      前进一份
    </Button>
  </div>
</div>`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import {
  ProgressBar,
  ProgressLabel,
  ProgressValue,
} from "./ui/progress-bar";

const fileCount = 8;

const [finished, setFinished] = useState(3);

<div>
  <ProgressBar value={finished} max={fileCount}>
    <ProgressLabel>Importing files</ProgressLabel>
    <ProgressValue>{() => (done, all) => \`\${done} of \${all}\`(finished, fileCount)}</ProgressValue>
  </ProgressBar>
  <div>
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
      disabled={finished === fileCount}
      onClick={() => setFinished(finished + 1)}
    >
      One more
    </Button>
  </div>
</div>`},children:(0,f.jsxs)(`div`,{className:`pv-progress-bar-scene`,children:[(0,f.jsxs)(t,{value:n,max:g,children:[(0,f.jsx)(i,{children:e.files}),(0,f.jsx)(a,{children:()=>e.done(n,g)})]}),(0,f.jsxs)(`div`,{className:`pv-progress-bar-actions`,children:[(0,f.jsx)(r,{tone:`ghost`,size:`small`,disabled:n===0,onClick:()=>c(n-1),children:e.back}),(0,f.jsx)(r,{tone:`primary`,size:`small`,disabled:n===g,onClick:()=>c(n+1),children:e.forward})]})]})})]})}export{_ as default,p as meta};