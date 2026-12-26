import{Qc as e,Zc as t,ci as n,dr as r,fc as i,fr as a,ui as o}from"./index-BwN-Vteh.js";import{t as s}from"./model-picker-Bs6D90Eg.js";var c=e(t(),1),l=i(),u={title:{ja:`モデルの選択`,zh:`模型选择`,en:`Model picker`},group:`agents`,order:3},d=n({ja:{basic:`モデルだけ`,effort:`モデルと考える時間`,effortNote:`選び直しても幅が変わらないので、隣のボタンは動きません。`,disabled:`無効`,standard:`標準`,standardNote:`ふだんの仕事に向いています`,fast:`高速`,fastNote:`短い質問にすぐ答えます`,deep:`熟考`,deepNote:`込み入った課題に時間をかけます`,short:`短め`,shortNote:`すぐに答え始めます`,medium:`ふつう`,mediumNote:`必要なだけ考えます`,long:`長め`,longNote:`答えを何度も確かめます`},zh:{basic:`只选模型`,effort:`模型和思考时间`,effortNote:`换了选项宽度也不变，旁边的按钮不会移动。`,disabled:`禁用`,standard:`标准`,standardNote:`适合日常工作`,fast:`快速`,fastNote:`简短的问题马上回答`,deep:`深思`,deepNote:`遇到复杂的问题多花些时间`,short:`较短`,shortNote:`很快开始回答`,medium:`适中`,mediumNote:`需要多久就想多久`,long:`较长`,longNote:`反复核对答案`},en:{basic:`Model only`,effort:`Model and thinking time`,effortNote:`The width stays the same whatever is chosen, so the buttons beside it do not move.`,disabled:`Disabled`,standard:`Standard`,standardNote:`For everyday work`,fast:`Fast`,fastNote:`Quick answers to short questions`,deep:`Thorough`,deepNote:`Takes its time over difficult work`,short:`Brief`,shortNote:`Starts to answer at once`,medium:`Normal`,mediumNote:`Thinks as long as it needs to`,long:`Long`,longNote:`Checks its answer several times`}});function f(){let e=o(d),[t,n]=(0,c.useState)(`standard`);return(0,l.jsx)(s,{models:[{value:`standard`,label:e.standard,note:e.standardNote},{value:`fast`,label:e.fast,note:e.fastNote},{value:`deep`,label:e.deep,note:e.deepNote}],model:t,onModelChange:n})}function p(){let e=o(d),[t,n]=(0,c.useState)(`standard`),[r,i]=(0,c.useState)(`medium`);return(0,l.jsx)(s,{models:[{value:`standard`,label:e.standard,note:e.standardNote},{value:`fast`,label:e.fast,note:e.fastNote},{value:`deep`,label:e.deep,note:e.deepNote}],model:t,onModelChange:n,efforts:[{value:`short`,label:e.short,note:e.shortNote},{value:`medium`,label:e.medium,note:e.mediumNote},{value:`long`,label:e.long,note:e.longNote}],effort:r,onEffortChange:i})}function m(){let e=o(d);return(0,l.jsx)(s,{disabled:!0,models:[{value:`standard`,label:e.standard}],model:`standard`,onModelChange:()=>void 0,efforts:[{value:`medium`,label:e.medium}],effort:`medium`})}function h(){let e=o(d);return(0,l.jsxs)(a,{children:[(0,l.jsx)(r,{id:`basic`,code:{ja:`import { useState } from "react";
import { ModelPicker } from "./ui/model-picker";

export function Basic() {
  const [model, setModel] = useState("standard");
  return (
    <ModelPicker
      models={[
        {
          value: "standard",
          label: "標準",
          note: "ふだんの仕事に向いています",
        },
        { value: "fast", label: "高速", note: "短い質問にすぐ答えます" },
        {
          value: "deep",
          label: "熟考",
          note: "込み入った課題に時間をかけます",
        },
      ]}
      model={model}
      onModelChange={setModel}
    />
  );
}`,zh:`import { useState } from "react";
import { ModelPicker } from "./ui/model-picker";

export function Basic() {
  const [model, setModel] = useState("standard");
  return (
    <ModelPicker
      models={[
        { value: "standard", label: "标准", note: "适合日常工作" },
        { value: "fast", label: "快速", note: "简短的问题马上回答" },
        { value: "deep", label: "深思", note: "遇到复杂的问题多花些时间" },
      ]}
      model={model}
      onModelChange={setModel}
    />
  );
}`,en:`import { useState } from "react";
import { ModelPicker } from "./ui/model-picker";

export function Basic() {
  const [model, setModel] = useState("standard");
  return (
    <ModelPicker
      models={[
        { value: "standard", label: "Standard", note: "For everyday work" },
        {
          value: "fast",
          label: "Fast",
          note: "Quick answers to short questions",
        },
        {
          value: "deep",
          label: "Thorough",
          note: "Takes its time over difficult work",
        },
      ]}
      model={model}
      onModelChange={setModel}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.basic,of:f}),(0,l.jsx)(r,{id:`with-effort`,code:{ja:`import { useState } from "react";
import { ModelPicker } from "./ui/model-picker";

export function WithEffort() {
  const [model, setModel] = useState("standard");
  const [effort, setEffort] = useState("medium");
  return (
    <ModelPicker
      models={[
        {
          value: "standard",
          label: "標準",
          note: "ふだんの仕事に向いています",
        },
        { value: "fast", label: "高速", note: "短い質問にすぐ答えます" },
        {
          value: "deep",
          label: "熟考",
          note: "込み入った課題に時間をかけます",
        },
      ]}
      model={model}
      onModelChange={setModel}
      efforts={[
        { value: "short", label: "短め", note: "すぐに答え始めます" },
        { value: "medium", label: "ふつう", note: "必要なだけ考えます" },
        { value: "long", label: "長め", note: "答えを何度も確かめます" },
      ]}
      effort={effort}
      onEffortChange={setEffort}
    />
  );
}`,zh:`import { useState } from "react";
import { ModelPicker } from "./ui/model-picker";

export function WithEffort() {
  const [model, setModel] = useState("standard");
  const [effort, setEffort] = useState("medium");
  return (
    <ModelPicker
      models={[
        { value: "standard", label: "标准", note: "适合日常工作" },
        { value: "fast", label: "快速", note: "简短的问题马上回答" },
        { value: "deep", label: "深思", note: "遇到复杂的问题多花些时间" },
      ]}
      model={model}
      onModelChange={setModel}
      efforts={[
        { value: "short", label: "较短", note: "很快开始回答" },
        { value: "medium", label: "适中", note: "需要多久就想多久" },
        { value: "long", label: "较长", note: "反复核对答案" },
      ]}
      effort={effort}
      onEffortChange={setEffort}
    />
  );
}`,en:`import { useState } from "react";
import { ModelPicker } from "./ui/model-picker";

export function WithEffort() {
  const [model, setModel] = useState("standard");
  const [effort, setEffort] = useState("medium");
  return (
    <ModelPicker
      models={[
        { value: "standard", label: "Standard", note: "For everyday work" },
        {
          value: "fast",
          label: "Fast",
          note: "Quick answers to short questions",
        },
        {
          value: "deep",
          label: "Thorough",
          note: "Takes its time over difficult work",
        },
      ]}
      model={model}
      onModelChange={setModel}
      efforts={[
        { value: "short", label: "Brief", note: "Starts to answer at once" },
        {
          value: "medium",
          label: "Normal",
          note: "Thinks as long as it needs to",
        },
        {
          value: "long",
          label: "Long",
          note: "Checks its answer several times",
        },
      ]}
      effort={effort}
      onEffortChange={setEffort}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.effort,note:e.effortNote,of:p}),(0,l.jsx)(r,{id:`disabled`,code:{ja:`import { ModelPicker } from "./ui/model-picker";

export function Disabled() {
  return (
    <ModelPicker
      disabled
      models={[{ value: "standard", label: "標準" }]}
      model="standard"
      onModelChange={() => undefined}
      efforts={[{ value: "medium", label: "ふつう" }]}
      effort="medium"
    />
  );
}`,zh:`import { ModelPicker } from "./ui/model-picker";

export function Disabled() {
  return (
    <ModelPicker
      disabled
      models={[{ value: "standard", label: "标准" }]}
      model="standard"
      onModelChange={() => undefined}
      efforts={[{ value: "medium", label: "适中" }]}
      effort="medium"
    />
  );
}`,en:`import { ModelPicker } from "./ui/model-picker";

export function Disabled() {
  return (
    <ModelPicker
      disabled
      models={[{ value: "standard", label: "Standard" }]}
      model="standard"
      onModelChange={() => undefined}
      efforts={[{ value: "medium", label: "Normal" }]}
      effort="medium"
    />
  );
}`},needs:{parts:[],packages:[]},title:e.disabled,of:m})]})}export{h as default,u as meta};