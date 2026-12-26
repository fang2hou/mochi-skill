import{$c as e,Mn as t,Nn as n,Pn as r,Qc as i,ci as a,dr as o,fr as s,pc as c,pr as l,ui as u}from"./index-BEZZwldl.js";import{t as d}from"./number-field-CdlIDik1.js";var f=e(i(),1),p=c(),m={title:{ja:`数値入力`,zh:`数字输入`,en:`Number field`},group:`inputs`,order:6},h=a({ja:{basic:`基本`,basicNote:`上下キーで増減し、Shift を押しながらだと十ずつ動きます。`,unit:`単位を付ける`,limits:`範囲と刻み`,money:`金額`,moneyNote:`大きな値には、増減のボタンを外します。`,percent:`割合`,sizes:`サイズ`,empty:`空の欄`,disabled:`無効`,readOnly:`読み取り専用`,invalid:`入力の誤り`,over:`定員の30名を超えています`,time:`時間`,minutes:`分`,people:`人数`,amount:`金額`,rate:`割合`,limit:`上限`,noLimit:`上限なし`,items:`件`,scene:`会議室の料金`,persons:`名`,upTo:`30名まで入室できます`,perPerson:`1名あたりの料金`,yen:`円`,sum:`合計`},zh:{basic:`基本用法`,basicNote:`上下键加减，按住 Shift 一次十格。`,unit:`带单位`,limits:`范围与步长`,money:`金额`,moneyNote:`数值很大时，去掉加减按钮。`,percent:`百分比`,sizes:`尺寸`,empty:`空值`,disabled:`禁用`,readOnly:`只读`,invalid:`输入有误`,over:`超过了 30 人的上限`,time:`时长`,minutes:`分钟`,people:`人数`,amount:`金额`,rate:`百分比`,limit:`上限`,noLimit:`不限`,items:`件`,scene:`会议室费用`,persons:`人`,upTo:`最多可容纳 30 人`,perPerson:`每人费用`,yen:`日元`,sum:`合计`},en:{basic:`Basic`,basicNote:`The arrow keys change it by one step, with Shift by ten.`,unit:`With a unit`,limits:`Limits and step`,money:`Money`,moneyNote:`For large values, leave out the two buttons.`,percent:`Percent`,sizes:`Sizes`,empty:`Empty`,disabled:`Disabled`,readOnly:`Read only`,invalid:`Invalid`,over:`More than the 30 the room holds`,time:`Length`,minutes:`min`,people:`People`,amount:`Amount`,rate:`Percent`,limit:`Limit`,noLimit:`No limit`,items:`items`,scene:`Cost of a room`,persons:`people`,upTo:`The room holds up to 30`,perPerson:`Price per person`,yen:`yen`,sum:`Total`}});function g(){let e=u(h);return(0,p.jsx)(d,{label:e.people,defaultValue:1,style:{width:184}})}function _(){let e=u(h);return(0,p.jsx)(d,{label:e.time,defaultValue:30,unit:e.minutes,style:{width:184}})}function v(){let e=u(h);return(0,p.jsx)(d,{label:e.time,defaultValue:30,min:0,max:120,step:5,unit:e.minutes,style:{width:184}})}function y(){let e=u(h);return(0,p.jsx)(d,{label:e.amount,defaultValue:128e3,step:1e3,leading:`¥`,steppers:!1,style:{width:184}})}function b(){let e=u(h);return(0,p.jsx)(d,{label:e.rate,defaultValue:.35,min:0,max:1,step:.05,format:{style:`percent`},style:{width:184}})}function x(){let e=u(h);return(0,p.jsxs)(l,{by:`size`,wide:!0,children:[(0,p.jsx)(d,{size:`large`,label:e.time,defaultValue:30,unit:e.minutes}),(0,p.jsx)(d,{size:`regular`,label:e.time,defaultValue:30,unit:e.minutes}),(0,p.jsx)(d,{size:`small`,label:e.time,defaultValue:30,unit:e.minutes}),(0,p.jsx)(d,{size:`compact`,label:e.time,defaultValue:30,unit:e.minutes})]})}function S(){let e=u(h);return(0,p.jsx)(d,{label:e.limit,placeholder:e.noLimit,unit:e.items,style:{width:184}})}function C(){let e=u(h);return(0,p.jsx)(d,{disabled:!0,label:e.time,defaultValue:45,unit:e.minutes,style:{width:184}})}function w(){let e=u(h);return(0,p.jsx)(d,{readOnly:!0,label:e.time,defaultValue:45,unit:e.minutes,style:{width:184}})}function T(){let e=u(h);return(0,p.jsxs)(t,{invalid:!0,style:{width:240},children:[(0,p.jsx)(n,{children:e.people}),(0,p.jsx)(d,{defaultValue:42,unit:e.persons}),(0,p.jsx)(r,{error:e.over})]})}function E(){let e=u(h),[i,a]=(0,f.useState)(8),[o,s]=(0,f.useState)(4800);return(0,p.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-8)`,width:320},children:[(0,p.jsxs)(t,{children:[(0,p.jsx)(n,{children:e.people}),(0,p.jsx)(d,{value:i,onValueChange:a,min:1,max:30,unit:e.persons}),(0,p.jsx)(r,{children:e.upTo})]}),(0,p.jsxs)(t,{children:[(0,p.jsx)(n,{children:e.perPerson}),(0,p.jsx)(d,{value:o,onValueChange:s,min:0,step:100,unit:e.yen})]}),(0,p.jsxs)(`p`,{style:{display:`flex`,alignItems:`baseline`,justifyContent:`space-between`,margin:0},children:[(0,p.jsx)(`span`,{style:{color:`var(--color-text-2)`,fontSize:`var(--text-sm)`},children:e.sum}),(0,p.jsxs)(`strong`,{className:`ui-tabular`,style:{fontSize:`var(--text-2xl)`},children:[((i??0)*(o??0)).toLocaleString(),` `,e.yen]})]})]})}function D(){let e=u(h);return(0,p.jsxs)(s,{children:[(0,p.jsx)(o,{id:`basic`,code:{ja:`import { NumberField } from "./ui/number-field";

export function Basic() {
  return <NumberField label="人数" defaultValue={1} style={{ width: 184 }} />;
}`,zh:`import { NumberField } from "./ui/number-field";

export function Basic() {
  return <NumberField label="人数" defaultValue={1} style={{ width: 184 }} />;
}`,en:`import { NumberField } from "./ui/number-field";

export function Basic() {
  return <NumberField label="People" defaultValue={1} style={{ width: 184 }} />;
}`},needs:{parts:[],packages:[]},title:e.basic,note:e.basicNote,of:g}),(0,p.jsx)(o,{id:`with-unit`,code:{ja:`import { NumberField } from "./ui/number-field";

export function WithUnit() {
  return (
    <NumberField
      label="時間"
      defaultValue={30}
      unit="分"
      style={{ width: 184 }}
    />
  );
}`,zh:`import { NumberField } from "./ui/number-field";

export function WithUnit() {
  return (
    <NumberField
      label="时长"
      defaultValue={30}
      unit="分钟"
      style={{ width: 184 }}
    />
  );
}`,en:`import { NumberField } from "./ui/number-field";

export function WithUnit() {
  return (
    <NumberField
      label="Length"
      defaultValue={30}
      unit="min"
      style={{ width: 184 }}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.unit,of:_}),(0,p.jsx)(o,{id:`limits`,code:{ja:`import { NumberField } from "./ui/number-field";

export function Limits() {
  return (
    <NumberField
      label="時間"
      defaultValue={30}
      min={0}
      max={120}
      step={5}
      unit="分"
      style={{ width: 184 }}
    />
  );
}`,zh:`import { NumberField } from "./ui/number-field";

export function Limits() {
  return (
    <NumberField
      label="时长"
      defaultValue={30}
      min={0}
      max={120}
      step={5}
      unit="分钟"
      style={{ width: 184 }}
    />
  );
}`,en:`import { NumberField } from "./ui/number-field";

export function Limits() {
  return (
    <NumberField
      label="Length"
      defaultValue={30}
      min={0}
      max={120}
      step={5}
      unit="min"
      style={{ width: 184 }}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.limits,of:v}),(0,p.jsx)(o,{id:`money`,code:{ja:`import { NumberField } from "./ui/number-field";

export function Money() {
  return (
    <NumberField
      label="金額"
      defaultValue={128000}
      step={1000}
      leading="¥"
      steppers={false}
      style={{ width: 184 }}
    />
  );
}`,zh:`import { NumberField } from "./ui/number-field";

export function Money() {
  return (
    <NumberField
      label="金额"
      defaultValue={128000}
      step={1000}
      leading="¥"
      steppers={false}
      style={{ width: 184 }}
    />
  );
}`,en:`import { NumberField } from "./ui/number-field";

export function Money() {
  return (
    <NumberField
      label="Amount"
      defaultValue={128000}
      step={1000}
      leading="¥"
      steppers={false}
      style={{ width: 184 }}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.money,note:e.moneyNote,of:y}),(0,p.jsx)(o,{id:`percent`,code:{ja:`import { NumberField } from "./ui/number-field";

export function Percent() {
  return (
    <NumberField
      label="割合"
      defaultValue={0.35}
      min={0}
      max={1}
      step={0.05}
      format={{ style: "percent" }}
      style={{ width: 184 }}
    />
  );
}`,zh:`import { NumberField } from "./ui/number-field";

export function Percent() {
  return (
    <NumberField
      label="百分比"
      defaultValue={0.35}
      min={0}
      max={1}
      step={0.05}
      format={{ style: "percent" }}
      style={{ width: 184 }}
    />
  );
}`,en:`import { NumberField } from "./ui/number-field";

export function Percent() {
  return (
    <NumberField
      label="Percent"
      defaultValue={0.35}
      min={0}
      max={1}
      step={0.05}
      format={{ style: "percent" }}
      style={{ width: 184 }}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.percent,of:b}),(0,p.jsx)(o,{id:`sizes`,code:{ja:`import { NumberField } from "./ui/number-field";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <NumberField size="large" label="時間" defaultValue={30} unit="分" />
      <NumberField size="regular" label="時間" defaultValue={30} unit="分" />
      <NumberField size="small" label="時間" defaultValue={30} unit="分" />
      <NumberField size="compact" label="時間" defaultValue={30} unit="分" />
    </div>
  );
}`,zh:`import { NumberField } from "./ui/number-field";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <NumberField size="large" label="时长" defaultValue={30} unit="分钟" />
      <NumberField size="regular" label="时长" defaultValue={30} unit="分钟" />
      <NumberField size="small" label="时长" defaultValue={30} unit="分钟" />
      <NumberField size="compact" label="时长" defaultValue={30} unit="分钟" />
    </div>
  );
}`,en:`import { NumberField } from "./ui/number-field";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <NumberField size="large" label="Length" defaultValue={30} unit="min" />
      <NumberField size="regular" label="Length" defaultValue={30} unit="min" />
      <NumberField size="small" label="Length" defaultValue={30} unit="min" />
      <NumberField size="compact" label="Length" defaultValue={30} unit="min" />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.sizes,of:x}),(0,p.jsx)(o,{id:`empty`,code:{ja:`import { NumberField } from "./ui/number-field";

export function Empty() {
  return (
    <NumberField
      label="上限"
      placeholder="上限なし"
      unit="件"
      style={{ width: 184 }}
    />
  );
}`,zh:`import { NumberField } from "./ui/number-field";

export function Empty() {
  return (
    <NumberField
      label="上限"
      placeholder="不限"
      unit="件"
      style={{ width: 184 }}
    />
  );
}`,en:`import { NumberField } from "./ui/number-field";

export function Empty() {
  return (
    <NumberField
      label="Limit"
      placeholder="No limit"
      unit="items"
      style={{ width: 184 }}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.empty,of:S}),(0,p.jsx)(o,{id:`disabled`,code:{ja:`import { NumberField } from "./ui/number-field";

export function Disabled() {
  return (
    <NumberField
      disabled
      label="時間"
      defaultValue={45}
      unit="分"
      style={{ width: 184 }}
    />
  );
}`,zh:`import { NumberField } from "./ui/number-field";

export function Disabled() {
  return (
    <NumberField
      disabled
      label="时长"
      defaultValue={45}
      unit="分钟"
      style={{ width: 184 }}
    />
  );
}`,en:`import { NumberField } from "./ui/number-field";

export function Disabled() {
  return (
    <NumberField
      disabled
      label="Length"
      defaultValue={45}
      unit="min"
      style={{ width: 184 }}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.disabled,of:C}),(0,p.jsx)(o,{id:`read-only`,code:{ja:`import { NumberField } from "./ui/number-field";

export function ReadOnly() {
  return (
    <NumberField
      readOnly
      label="時間"
      defaultValue={45}
      unit="分"
      style={{ width: 184 }}
    />
  );
}`,zh:`import { NumberField } from "./ui/number-field";

export function ReadOnly() {
  return (
    <NumberField
      readOnly
      label="时长"
      defaultValue={45}
      unit="分钟"
      style={{ width: 184 }}
    />
  );
}`,en:`import { NumberField } from "./ui/number-field";

export function ReadOnly() {
  return (
    <NumberField
      readOnly
      label="Length"
      defaultValue={45}
      unit="min"
      style={{ width: 184 }}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.readOnly,of:w}),(0,p.jsx)(o,{id:`invalid`,code:{ja:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { NumberField } from "./ui/number-field";

export function Invalid() {
  return (
    <Field invalid style={{ width: 240 }}>
      <FieldLabel>人数</FieldLabel>
      <NumberField defaultValue={42} unit="名" />
      <FieldMessage error="定員の30名を超えています" />
    </Field>
  );
}`,zh:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { NumberField } from "./ui/number-field";

export function Invalid() {
  return (
    <Field invalid style={{ width: 240 }}>
      <FieldLabel>人数</FieldLabel>
      <NumberField defaultValue={42} unit="人" />
      <FieldMessage error="超过了 30 人的上限" />
    </Field>
  );
}`,en:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { NumberField } from "./ui/number-field";

export function Invalid() {
  return (
    <Field invalid style={{ width: 240 }}>
      <FieldLabel>People</FieldLabel>
      <NumberField defaultValue={42} unit="people" />
      <FieldMessage error="More than the 30 the room holds" />
    </Field>
  );
}`},needs:{parts:[`field`],packages:[]},title:e.invalid,of:T}),(0,p.jsx)(o,{id:`room-cost`,code:{ja:`import { useState } from "react";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { NumberField } from "./ui/number-field";

export function RoomCost() {
  const [people, setPeople] = useState<number | null>(8);
  const [price, setPrice] = useState<number | null>(4800);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 320 }}>
      <Field>
        <FieldLabel>人数</FieldLabel>
        <NumberField
          value={people}
          onValueChange={setPeople}
          min={1}
          max={30}
          unit="名"
        />
        <FieldMessage>30名まで入室できます</FieldMessage>
      </Field>
      <Field>
        <FieldLabel>1名あたりの料金</FieldLabel>
        <NumberField
          value={price}
          onValueChange={setPrice}
          min={0}
          step={100}
          unit="円"
        />
      </Field>
      <p
        style={{
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
          margin: 0,
        }}
      >
        <span
          style={{ color: "var(--color-text-2)", fontSize: "var(--text-sm)" }}
        >
          合計
        </span>
        <strong className="ui-tabular" style={{ fontSize: "var(--text-2xl)" }}>
          {((people ?? 0) * (price ?? 0)).toLocaleString()} 円
        </strong>
      </p>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { NumberField } from "./ui/number-field";

export function RoomCost() {
  const [people, setPeople] = useState<number | null>(8);
  const [price, setPrice] = useState<number | null>(4800);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 320 }}>
      <Field>
        <FieldLabel>人数</FieldLabel>
        <NumberField
          value={people}
          onValueChange={setPeople}
          min={1}
          max={30}
          unit="人"
        />
        <FieldMessage>最多可容纳 30 人</FieldMessage>
      </Field>
      <Field>
        <FieldLabel>每人费用</FieldLabel>
        <NumberField
          value={price}
          onValueChange={setPrice}
          min={0}
          step={100}
          unit="日元"
        />
      </Field>
      <p
        style={{
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
          margin: 0,
        }}
      >
        <span
          style={{ color: "var(--color-text-2)", fontSize: "var(--text-sm)" }}
        >
          合计
        </span>
        <strong className="ui-tabular" style={{ fontSize: "var(--text-2xl)" }}>
          {((people ?? 0) * (price ?? 0)).toLocaleString()} 日元
        </strong>
      </p>
    </div>
  );
}`,en:`import { useState } from "react";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { NumberField } from "./ui/number-field";

export function RoomCost() {
  const [people, setPeople] = useState<number | null>(8);
  const [price, setPrice] = useState<number | null>(4800);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 320 }}>
      <Field>
        <FieldLabel>People</FieldLabel>
        <NumberField
          value={people}
          onValueChange={setPeople}
          min={1}
          max={30}
          unit="people"
        />
        <FieldMessage>The room holds up to 30</FieldMessage>
      </Field>
      <Field>
        <FieldLabel>Price per person</FieldLabel>
        <NumberField
          value={price}
          onValueChange={setPrice}
          min={0}
          step={100}
          unit="yen"
        />
      </Field>
      <p
        style={{
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
          margin: 0,
        }}
      >
        <span
          style={{ color: "var(--color-text-2)", fontSize: "var(--text-sm)" }}
        >
          Total
        </span>
        <strong className="ui-tabular" style={{ fontSize: "var(--text-2xl)" }}>
          {((people ?? 0) * (price ?? 0)).toLocaleString()} yen
        </strong>
      </p>
    </div>
  );
}`},needs:{parts:[`field`],packages:[]},title:e.scene,of:E})]})}export{D as default,m as meta};