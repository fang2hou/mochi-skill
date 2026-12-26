import{n as e,r as t,t as n}from"./meter-Rbz6H7vQ.js";import{ci as r,dr as i,fr as a,pc as o,pr as s,ui as c}from"./index-BarDOCiV.js";var l=o(),u={title:{ja:`メーター`,zh:`用量条`,en:`Meter`},group:`display`,order:6},d=r({ja:{basic:`基本`,withLabel:`名前と値を添える`,tones:`色調`,tonesNote:`量がどれだけを占めるかを示します。進み具合には進捗バーを使います。`,usage:`使用量`,scene:`保存容量`,sceneNote:`それぞれ 50 GB まで使えます。`,audio:`録音データ`,attached:`添付ファイル`,exported:`書き出し`},zh:{basic:`基本用法`,withLabel:`带名称和数值`,tones:`色调`,tonesNote:`表示一个量占了多少。表示进展请用进度条。`,usage:`用量`,scene:`存储空间`,sceneNote:`每一类最多可用 50 GB。`,audio:`录音`,attached:`附件`,exported:`导出文件`},en:{basic:`Basic`,withLabel:`With a name and a value`,tones:`Tones`,tonesNote:`Shows how much of something is taken. For progress, use the progress bar.`,usage:`Usage`,scene:`Storage`,sceneNote:`Each kind can take up to 50 GB.`,audio:`Recordings`,attached:`Attachments`,exported:`Exports`}});function f(){let e=c(d);return(0,l.jsx)(n,{value:60,label:e.usage,style:{width:320}})}function p(){let e=c(d);return(0,l.jsxs)(s,{by:`tone`,wide:!0,children:[(0,l.jsx)(n,{tone:`accent`,value:20,label:e.usage,style:{width:200}}),(0,l.jsx)(n,{tone:`success`,value:36,label:e.usage,style:{width:200}}),(0,l.jsx)(n,{tone:`ai`,value:52,label:e.usage,style:{width:200}}),(0,l.jsx)(n,{tone:`warning`,value:68,label:e.usage,style:{width:200}}),(0,l.jsx)(n,{tone:`danger`,value:84,label:e.usage,style:{width:200}})]})}function m(){let r=c(d);return(0,l.jsxs)(n,{value:41.2,max:50,style:{width:360},children:[(0,l.jsx)(e,{children:r.attached}),(0,l.jsx)(t,{children:()=>`41.2 GB`})]})}function h(){let r=c(d);return(0,l.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-8)`,width:360},children:[(0,l.jsxs)(n,{value:18.4,max:50,tone:`accent`,children:[(0,l.jsx)(e,{children:r.audio}),(0,l.jsx)(t,{children:()=>`18.4 GB`})]}),(0,l.jsxs)(n,{value:41.2,max:50,tone:`warning`,children:[(0,l.jsx)(e,{children:r.attached}),(0,l.jsx)(t,{children:()=>`41.2 GB`})]}),(0,l.jsxs)(n,{value:2.6,max:50,tone:`success`,children:[(0,l.jsx)(e,{children:r.exported}),(0,l.jsx)(t,{children:()=>`2.6 GB`})]})]})}function g(){let e=c(d);return(0,l.jsxs)(a,{children:[(0,l.jsx)(i,{id:`basic`,code:{ja:`import { Meter } from "./ui/meter";

export function Basic() {
  return <Meter value={60} label="使用量" style={{ width: 320 }} />;
}`,zh:`import { Meter } from "./ui/meter";

export function Basic() {
  return <Meter value={60} label="用量" style={{ width: 320 }} />;
}`,en:`import { Meter } from "./ui/meter";

export function Basic() {
  return <Meter value={60} label="Usage" style={{ width: 320 }} />;
}`},needs:{parts:[],packages:[]},title:e.basic,note:e.tonesNote,of:f}),(0,l.jsx)(i,{id:`tones`,code:{ja:`import { Meter } from "./ui/meter";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Meter tone="accent" value={20} label="使用量" style={{ width: 200 }} />
      <Meter tone="success" value={36} label="使用量" style={{ width: 200 }} />
      <Meter tone="ai" value={52} label="使用量" style={{ width: 200 }} />
      <Meter tone="warning" value={68} label="使用量" style={{ width: 200 }} />
      <Meter tone="danger" value={84} label="使用量" style={{ width: 200 }} />
    </div>
  );
}`,zh:`import { Meter } from "./ui/meter";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Meter tone="accent" value={20} label="用量" style={{ width: 200 }} />
      <Meter tone="success" value={36} label="用量" style={{ width: 200 }} />
      <Meter tone="ai" value={52} label="用量" style={{ width: 200 }} />
      <Meter tone="warning" value={68} label="用量" style={{ width: 200 }} />
      <Meter tone="danger" value={84} label="用量" style={{ width: 200 }} />
    </div>
  );
}`,en:`import { Meter } from "./ui/meter";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Meter tone="accent" value={20} label="Usage" style={{ width: 200 }} />
      <Meter tone="success" value={36} label="Usage" style={{ width: 200 }} />
      <Meter tone="ai" value={52} label="Usage" style={{ width: 200 }} />
      <Meter tone="warning" value={68} label="Usage" style={{ width: 200 }} />
      <Meter tone="danger" value={84} label="Usage" style={{ width: 200 }} />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.tones,of:p}),(0,l.jsx)(i,{id:`with-label`,code:{ja:`import { Meter, MeterLabel, MeterValue } from "./ui/meter";

export function WithLabel() {
  return (
    <Meter value={41.2} max={50} style={{ width: 360 }}>
      <MeterLabel>添付ファイル</MeterLabel>
      <MeterValue>{() => "41.2 GB"}</MeterValue>
    </Meter>
  );
}`,zh:`import { Meter, MeterLabel, MeterValue } from "./ui/meter";

export function WithLabel() {
  return (
    <Meter value={41.2} max={50} style={{ width: 360 }}>
      <MeterLabel>附件</MeterLabel>
      <MeterValue>{() => "41.2 GB"}</MeterValue>
    </Meter>
  );
}`,en:`import { Meter, MeterLabel, MeterValue } from "./ui/meter";

export function WithLabel() {
  return (
    <Meter value={41.2} max={50} style={{ width: 360 }}>
      <MeterLabel>Attachments</MeterLabel>
      <MeterValue>{() => "41.2 GB"}</MeterValue>
    </Meter>
  );
}`},needs:{parts:[],packages:[]},title:e.withLabel,of:m}),(0,l.jsx)(i,{id:`storage`,code:{ja:`import { Meter, MeterLabel, MeterValue } from "./ui/meter";

export function Storage() {
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 360 }}>
      <Meter value={18.4} max={50} tone="accent">
        <MeterLabel>録音データ</MeterLabel>
        <MeterValue>{() => "18.4 GB"}</MeterValue>
      </Meter>
      <Meter value={41.2} max={50} tone="warning">
        <MeterLabel>添付ファイル</MeterLabel>
        <MeterValue>{() => "41.2 GB"}</MeterValue>
      </Meter>
      <Meter value={2.6} max={50} tone="success">
        <MeterLabel>書き出し</MeterLabel>
        <MeterValue>{() => "2.6 GB"}</MeterValue>
      </Meter>
    </div>
  );
}`,zh:`import { Meter, MeterLabel, MeterValue } from "./ui/meter";

export function Storage() {
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 360 }}>
      <Meter value={18.4} max={50} tone="accent">
        <MeterLabel>录音</MeterLabel>
        <MeterValue>{() => "18.4 GB"}</MeterValue>
      </Meter>
      <Meter value={41.2} max={50} tone="warning">
        <MeterLabel>附件</MeterLabel>
        <MeterValue>{() => "41.2 GB"}</MeterValue>
      </Meter>
      <Meter value={2.6} max={50} tone="success">
        <MeterLabel>导出文件</MeterLabel>
        <MeterValue>{() => "2.6 GB"}</MeterValue>
      </Meter>
    </div>
  );
}`,en:`import { Meter, MeterLabel, MeterValue } from "./ui/meter";

export function Storage() {
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 360 }}>
      <Meter value={18.4} max={50} tone="accent">
        <MeterLabel>Recordings</MeterLabel>
        <MeterValue>{() => "18.4 GB"}</MeterValue>
      </Meter>
      <Meter value={41.2} max={50} tone="warning">
        <MeterLabel>Attachments</MeterLabel>
        <MeterValue>{() => "41.2 GB"}</MeterValue>
      </Meter>
      <Meter value={2.6} max={50} tone="success">
        <MeterLabel>Exports</MeterLabel>
        <MeterValue>{() => "2.6 GB"}</MeterValue>
      </Meter>
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.scene,note:e.sceneNote,of:h})]})}export{g as default,u as meta};