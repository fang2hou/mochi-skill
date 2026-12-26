import{n as e,r as t,t as n}from"./meter-CX3c-hjr.js";import{ci as r,mr as i,oi as a,pr as o,uc as s}from"./index-DxttYhgb.js";var c=s(),l={title:{ja:`メーター`,zh:`用量条`,en:`Meter`},group:`display`,order:6},u=a({ja:{tones:`色調`,tonesNote:`量がどれだけを占めるかを示します。進み具合には進捗バーを使います。`,usage:`使用量`,scene:`保存容量`,sceneNote:`それぞれ 50 GB まで使えます。`,audio:`録音データ`,attached:`添付ファイル`,exported:`書き出し`},zh:{tones:`色调`,tonesNote:`表示一个量占了多少。表示进展请用进度条。`,usage:`用量`,scene:`存储空间`,sceneNote:`每一类最多可用 50 GB。`,audio:`录音`,attached:`附件`,exported:`导出文件`},en:{tones:`Tones`,tonesNote:`Shows how much of something is taken. For progress, use the progress bar.`,usage:`Usage`,scene:`Storage`,sceneNote:`Each kind can take up to 50 GB.`,audio:`Recordings`,attached:`Attachments`,exported:`Exports`}}),d=[`accent`,`success`,`ai`,`warning`,`danger`];function f(){let a=r(u),s=[[a.audio,18.4,`accent`],[a.attached,41.2,`warning`],[a.exported,2.6,`success`]];return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(i,{title:a.tones,props:[`tone`],note:a.tonesNote,code:{ja:`import { Meter, type MeterTone } from "./ui/meter";

const tones: readonly MeterTone[] = [
  "accent",
  "success",
  "ai",
  "warning",
  "danger",
];

const storage: readonly (readonly [string, number, MeterTone])[] = [
  ["録音データ", 18.4, "accent"],
  ["添付ファイル", 41.2, "warning"],
  ["書き出し", 2.6, "success"],
];

{tones.map((tone, index) => (
  <div key={tone}>
    <div>
      <Meter value={20 + index * 16} tone={tone} label="使用量" />
    </div>
  </div>
))}`,zh:`import { Meter, type MeterTone } from "./ui/meter";

const tones: readonly MeterTone[] = [
  "accent",
  "success",
  "ai",
  "warning",
  "danger",
];

const storage: readonly (readonly [string, number, MeterTone])[] = [
  ["录音", 18.4, "accent"],
  ["附件", 41.2, "warning"],
  ["导出文件", 2.6, "success"],
];

{tones.map((tone, index) => (
  <div key={tone}>
    <div>
      <Meter value={20 + index * 16} tone={tone} label="用量" />
    </div>
  </div>
))}`,en:`import { Meter, type MeterTone } from "./ui/meter";

const tones: readonly MeterTone[] = [
  "accent",
  "success",
  "ai",
  "warning",
  "danger",
];

const storage: readonly (readonly [string, number, MeterTone])[] = [
  ["Recordings", 18.4, "accent"],
  ["Attachments", 41.2, "warning"],
  ["Exports", 2.6, "success"],
];

{tones.map((tone, index) => (
  <div key={tone}>
    <div>
      <Meter value={20 + index * 16} tone={tone} label="Usage" />
    </div>
  </div>
))}`},children:d.map((e,t)=>(0,c.jsx)(o,{name:e,children:(0,c.jsx)(`div`,{className:`pv-meter-width`,children:(0,c.jsx)(n,{value:20+t*16,tone:e,label:a.usage})})},e))}),(0,c.jsx)(i,{title:a.scene,note:a.sceneNote,code:{ja:`import { Meter, MeterLabel, type MeterTone, MeterValue } from "./ui/meter";

const tones: readonly MeterTone[] = [
  "accent",
  "success",
  "ai",
  "warning",
  "danger",
];

const storage: readonly (readonly [string, number, MeterTone])[] = [
  ["録音データ", 18.4, "accent"],
  ["添付ファイル", 41.2, "warning"],
  ["書き出し", 2.6, "success"],
];

<div>
  {storage.map(([name, used, tone]) => (
    <Meter key={name} value={used} max={50} tone={tone}>
      <MeterLabel>{name}</MeterLabel>
      <MeterValue>{() => \`\${used.toFixed(1)} GB\`}</MeterValue>
    </Meter>
  ))}
</div>`,zh:`import { Meter, MeterLabel, type MeterTone, MeterValue } from "./ui/meter";

const tones: readonly MeterTone[] = [
  "accent",
  "success",
  "ai",
  "warning",
  "danger",
];

const storage: readonly (readonly [string, number, MeterTone])[] = [
  ["录音", 18.4, "accent"],
  ["附件", 41.2, "warning"],
  ["导出文件", 2.6, "success"],
];

<div>
  {storage.map(([name, used, tone]) => (
    <Meter key={name} value={used} max={50} tone={tone}>
      <MeterLabel>{name}</MeterLabel>
      <MeterValue>{() => \`\${used.toFixed(1)} GB\`}</MeterValue>
    </Meter>
  ))}
</div>`,en:`import { Meter, MeterLabel, type MeterTone, MeterValue } from "./ui/meter";

const tones: readonly MeterTone[] = [
  "accent",
  "success",
  "ai",
  "warning",
  "danger",
];

const storage: readonly (readonly [string, number, MeterTone])[] = [
  ["Recordings", 18.4, "accent"],
  ["Attachments", 41.2, "warning"],
  ["Exports", 2.6, "success"],
];

<div>
  {storage.map(([name, used, tone]) => (
    <Meter key={name} value={used} max={50} tone={tone}>
      <MeterLabel>{name}</MeterLabel>
      <MeterValue>{() => \`\${used.toFixed(1)} GB\`}</MeterValue>
    </Meter>
  ))}
</div>`},children:(0,c.jsx)(`div`,{className:`pv-meter-scene`,children:s.map(([r,i,a])=>(0,c.jsxs)(n,{value:i,max:50,tone:a,children:[(0,c.jsx)(e,{children:r}),(0,c.jsx)(t,{children:()=>`${i.toFixed(1)} GB`})]},r))})})]})}export{f as default,l as meta};