import{Gc as e,Kc as t,ci as n,mr as r,oi as i,pr as a,uc as o}from"./index-DxttYhgb.js";import{t as s}from"./model-picker-NYMY96j0.js";var c=t(e(),1),l=o(),u={title:{ja:`モデルの選択`,zh:`模型选择`,en:`Model picker`},group:`agents`,order:3},d=i({ja:{both:`モデルと考える時間`,bothNote:`選び直しても幅が変わらないので、隣のボタンは動きません。`,one:`モデルだけ`,disabled:`無効`,models:[[`standard`,`標準`,`ふだんの仕事に向いています`],[`fast`,`高速`,`短い質問にすぐ答えます`],[`deep`,`熟考`,`込み入った課題に時間をかけます`]],efforts:[[`short`,`短め`,`すぐに答え始めます`],[`medium`,`ふつう`,`必要なだけ考えます`],[`long`,`長め`,`答えを何度も確かめます`]]},zh:{both:`模型和思考时间`,bothNote:`换了选项宽度也不变，旁边的按钮不会移动。`,one:`只选模型`,disabled:`禁用`,models:[[`standard`,`标准`,`适合日常工作`],[`fast`,`快速`,`简短的问题马上回答`],[`deep`,`深思`,`遇到复杂的问题多花些时间`]],efforts:[[`short`,`较短`,`很快开始回答`],[`medium`,`适中`,`需要多久就想多久`],[`long`,`较长`,`反复核对答案`]]},en:{both:`Model and thinking time`,bothNote:`The width stays the same whatever is chosen, so the buttons beside it do not move.`,one:`Model only`,disabled:`Disabled`,models:[[`standard`,`Standard`,`For everyday work`],[`fast`,`Fast`,`Quick answers to short questions`],[`deep`,`Thorough`,`Takes its time over difficult work`]],efforts:[[`short`,`Brief`,`Starts to answer at once`],[`medium`,`Normal`,`Thinks as long as it needs to`],[`long`,`Long`,`Checks its answer several times`]]}}),f=e=>e.map(([e=``,t=``,n])=>({value:e,label:t,note:n}));function p(){let e=n(d),[t,i]=(0,c.useState)(`standard`),[o,u]=(0,c.useState)(`medium`),p=f(e.models),m=f(e.efforts);return(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(r,{title:e.both,props:[`models`,`efforts`],note:e.bothNote,code:{ja:`import { useState } from "react";
import { ModelPicker } from "./ui/model-picker";

const optionsOf = (rows: readonly (readonly string[])[]) =>
  rows.map(([value = "", label = "", note]) => ({ value, label, note }));

const [model, setModel] = useState("standard");
const [effort, setEffort] = useState("medium");
  const models = optionsOf([
  ["standard", "標準", "ふだんの仕事に向いています"],
  ["fast", "高速", "短い質問にすぐ答えます"],
  ["deep", "熟考", "込み入った課題に時間をかけます"],
]);
  const efforts = optionsOf([
  ["short", "短め", "すぐに答え始めます"],
  ["medium", "ふつう", "必要なだけ考えます"],
  ["long", "長め", "答えを何度も確かめます"],
]);

<ModelPicker
  models={models}
  model={model}
  onModelChange={setModel}
  efforts={efforts}
  effort={effort}
  onEffortChange={setEffort}
/>`,zh:`import { useState } from "react";
import { ModelPicker } from "./ui/model-picker";

const optionsOf = (rows: readonly (readonly string[])[]) =>
  rows.map(([value = "", label = "", note]) => ({ value, label, note }));

const [model, setModel] = useState("standard");
const [effort, setEffort] = useState("medium");
  const models = optionsOf([
  ["standard", "标准", "适合日常工作"],
  ["fast", "快速", "简短的问题马上回答"],
  ["deep", "深思", "遇到复杂的问题多花些时间"],
]);
  const efforts = optionsOf([
  ["short", "较短", "很快开始回答"],
  ["medium", "适中", "需要多久就想多久"],
  ["long", "较长", "反复核对答案"],
]);

<ModelPicker
  models={models}
  model={model}
  onModelChange={setModel}
  efforts={efforts}
  effort={effort}
  onEffortChange={setEffort}
/>`,en:`import { useState } from "react";
import { ModelPicker } from "./ui/model-picker";

const optionsOf = (rows: readonly (readonly string[])[]) =>
  rows.map(([value = "", label = "", note]) => ({ value, label, note }));

const [model, setModel] = useState("standard");
const [effort, setEffort] = useState("medium");
  const models = optionsOf([
  ["standard", "Standard", "For everyday work"],
  ["fast", "Fast", "Quick answers to short questions"],
  ["deep", "Thorough", "Takes its time over difficult work"],
]);
  const efforts = optionsOf([
  ["short", "Brief", "Starts to answer at once"],
  ["medium", "Normal", "Thinks as long as it needs to"],
  ["long", "Long", "Checks its answer several times"],
]);

<ModelPicker
  models={models}
  model={model}
  onModelChange={setModel}
  efforts={efforts}
  effort={effort}
  onEffortChange={setEffort}
/>`},children:(0,l.jsx)(a,{measure:`32px`,children:(0,l.jsx)(s,{models:p,model:t,onModelChange:i,efforts:m,effort:o,onEffortChange:u})})}),(0,l.jsx)(r,{title:e.one,props:[`models`],code:{ja:`import { useState } from "react";
import { ModelPicker } from "./ui/model-picker";

const optionsOf = (rows: readonly (readonly string[])[]) =>
  rows.map(([value = "", label = "", note]) => ({ value, label, note }));

const [model, setModel] = useState("standard");
  const models = optionsOf([
  ["standard", "標準", "ふだんの仕事に向いています"],
  ["fast", "高速", "短い質問にすぐ答えます"],
  ["deep", "熟考", "込み入った課題に時間をかけます"],
]);

<ModelPicker models={models} model={model} onModelChange={setModel} />`,zh:`import { useState } from "react";
import { ModelPicker } from "./ui/model-picker";

const optionsOf = (rows: readonly (readonly string[])[]) =>
  rows.map(([value = "", label = "", note]) => ({ value, label, note }));

const [model, setModel] = useState("standard");
  const models = optionsOf([
  ["standard", "标准", "适合日常工作"],
  ["fast", "快速", "简短的问题马上回答"],
  ["deep", "深思", "遇到复杂的问题多花些时间"],
]);

<ModelPicker models={models} model={model} onModelChange={setModel} />`,en:`import { useState } from "react";
import { ModelPicker } from "./ui/model-picker";

const optionsOf = (rows: readonly (readonly string[])[]) =>
  rows.map(([value = "", label = "", note]) => ({ value, label, note }));

const [model, setModel] = useState("standard");
  const models = optionsOf([
  ["standard", "Standard", "For everyday work"],
  ["fast", "Fast", "Quick answers to short questions"],
  ["deep", "Thorough", "Takes its time over difficult work"],
]);

<ModelPicker models={models} model={model} onModelChange={setModel} />`},children:(0,l.jsx)(a,{children:(0,l.jsx)(s,{models:p,model:t,onModelChange:i})})}),(0,l.jsx)(r,{title:e.disabled,props:[`disabled`],code:{ja:`import { useState } from "react";
import { ModelPicker } from "./ui/model-picker";

const optionsOf = (rows: readonly (readonly string[])[]) =>
  rows.map(([value = "", label = "", note]) => ({ value, label, note }));

const [model, setModel] = useState("standard");
const [effort, setEffort] = useState("medium");
  const models = optionsOf([
  ["standard", "標準", "ふだんの仕事に向いています"],
  ["fast", "高速", "短い質問にすぐ答えます"],
  ["deep", "熟考", "込み入った課題に時間をかけます"],
]);
  const efforts = optionsOf([
  ["short", "短め", "すぐに答え始めます"],
  ["medium", "ふつう", "必要なだけ考えます"],
  ["long", "長め", "答えを何度も確かめます"],
]);

<ModelPicker
  disabled
  models={models}
  model={model}
  onModelChange={setModel}
  efforts={efforts}
  effort={effort}
  onEffortChange={setEffort}
/>`,zh:`import { useState } from "react";
import { ModelPicker } from "./ui/model-picker";

const optionsOf = (rows: readonly (readonly string[])[]) =>
  rows.map(([value = "", label = "", note]) => ({ value, label, note }));

const [model, setModel] = useState("standard");
const [effort, setEffort] = useState("medium");
  const models = optionsOf([
  ["standard", "标准", "适合日常工作"],
  ["fast", "快速", "简短的问题马上回答"],
  ["deep", "深思", "遇到复杂的问题多花些时间"],
]);
  const efforts = optionsOf([
  ["short", "较短", "很快开始回答"],
  ["medium", "适中", "需要多久就想多久"],
  ["long", "较长", "反复核对答案"],
]);

<ModelPicker
  disabled
  models={models}
  model={model}
  onModelChange={setModel}
  efforts={efforts}
  effort={effort}
  onEffortChange={setEffort}
/>`,en:`import { useState } from "react";
import { ModelPicker } from "./ui/model-picker";

const optionsOf = (rows: readonly (readonly string[])[]) =>
  rows.map(([value = "", label = "", note]) => ({ value, label, note }));

const [model, setModel] = useState("standard");
const [effort, setEffort] = useState("medium");
  const models = optionsOf([
  ["standard", "Standard", "For everyday work"],
  ["fast", "Fast", "Quick answers to short questions"],
  ["deep", "Thorough", "Takes its time over difficult work"],
]);
  const efforts = optionsOf([
  ["short", "Brief", "Starts to answer at once"],
  ["medium", "Normal", "Thinks as long as it needs to"],
  ["long", "Long", "Checks its answer several times"],
]);

<ModelPicker
  disabled
  models={models}
  model={model}
  onModelChange={setModel}
  efforts={efforts}
  effort={effort}
  onEffortChange={setEffort}
/>`},children:(0,l.jsx)(a,{children:(0,l.jsx)(s,{disabled:!0,models:p,model:t,onModelChange:i,efforts:m,effort:o,onEffortChange:u})})})]})}export{p as default,u as meta};