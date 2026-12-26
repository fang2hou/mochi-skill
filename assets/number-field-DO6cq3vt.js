import{An as e,Gc as t,Kc as n,Mn as r,ci as i,jn as a,mr as o,oi as s,pr as c,uc as l}from"./index-DxttYhgb.js";import{t as u}from"./number-field-BvQmskAw.js";var d=n(t(),1),f=l(),p={title:{ja:`数値入力`,zh:`数字输入`,en:`Number field`},group:`inputs`,order:6},m=s({ja:{sizes:`サイズ`,sizesNote:`上下キーで増減し、Shift を押しながらだと十ずつ動きます。`,time:`時間`,minutes:`分`,people:`人数`,forms:`書式`,money:`金額`,percent:`割合`,empty:`空`,limit:`上限`,noLimit:`上限なし`,items:`件`,disabled:`無効`,scene:`会議室の料金`,persons:`名`,upTo:`30名まで入室できます`,perPerson:`1名あたりの料金`,yen:`円`,sum:`合計`},zh:{sizes:`尺寸`,sizesNote:`上下键加减，按住 Shift 一次十格。`,time:`时长`,minutes:`分钟`,people:`人数`,forms:`形式`,money:`金额`,percent:`百分比`,empty:`空`,limit:`上限`,noLimit:`不限`,items:`件`,disabled:`禁用`,scene:`会议室费用`,persons:`人`,upTo:`最多可容纳 30 人`,perPerson:`每人费用`,yen:`日元`,sum:`合计`},en:{sizes:`Sizes`,sizesNote:`The arrow keys change it by one step, with Shift by ten.`,time:`Length`,minutes:`min`,people:`People`,forms:`Formats`,money:`Amount`,percent:`Percent`,empty:`Empty`,limit:`Limit`,noLimit:`No limit`,items:`items`,disabled:`Disabled`,scene:`Cost of a room`,persons:`people`,upTo:`The room holds up to 30`,perPerson:`Price per person`,yen:`yen`,sum:`Total`}}),h=[`large`,`regular`,`small`,`compact`],g=new Intl.NumberFormat;function _(){let t=i(m),[n,s]=(0,d.useState)(8),[l,p]=(0,d.useState)(4800);return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(o,{title:t.sizes,note:t.sizesNote,code:{ja:`import { type FieldSize } from "./ui/field-box";
import { NumberField } from "./ui/number-field";

const sizes: readonly FieldSize[] = ["large", "regular", "small", "compact"];

{sizes.map((size) => (
  <div key={size}>
    <NumberField
      size={size}
      label="時間"
      defaultValue={30}
      min={0}
      step={5}
      unit="分"
    />
    <NumberField
      size={size}
      label="人数"
      defaultValue={1}
      min={1}
      max={20}
    />
  </div>
))}`,zh:`import { type FieldSize } from "./ui/field-box";
import { NumberField } from "./ui/number-field";

const sizes: readonly FieldSize[] = ["large", "regular", "small", "compact"];

{sizes.map((size) => (
  <div key={size}>
    <NumberField
      size={size}
      label="时长"
      defaultValue={30}
      min={0}
      step={5}
      unit="分钟"
    />
    <NumberField
      size={size}
      label="人数"
      defaultValue={1}
      min={1}
      max={20}
    />
  </div>
))}`,en:`import { type FieldSize } from "./ui/field-box";
import { NumberField } from "./ui/number-field";

const sizes: readonly FieldSize[] = ["large", "regular", "small", "compact"];

{sizes.map((size) => (
  <div key={size}>
    <NumberField
      size={size}
      label="Length"
      defaultValue={30}
      min={0}
      step={5}
      unit="min"
    />
    <NumberField
      size={size}
      label="People"
      defaultValue={1}
      min={1}
      max={20}
    />
  </div>
))}`},children:h.map(e=>(0,f.jsxs)(c,{name:e,children:[(0,f.jsx)(u,{size:e,label:t.time,className:`pv-number`,defaultValue:30,min:0,step:5,unit:t.minutes}),(0,f.jsx)(u,{size:e,label:t.people,className:`pv-number`,defaultValue:1,min:1,max:20})]},e))}),(0,f.jsxs)(o,{title:t.forms,code:{ja:`import { NumberField } from "./ui/number-field";

<NumberField
  label="金額"
  defaultValue={128000}
  step={1000}
  leading="¥"
  steppers={false}
/>

<NumberField
  label="割合"
  defaultValue={0.35}
  min={0}
  max={1}
  step={0.05}
  format={{ style: "percent" }}
/>

<NumberField
  label="上限"
  placeholder="上限なし"
  unit="件"
/>

<NumberField
  label="時間"
  defaultValue={45}
  unit="分"
  disabled
/>`,zh:`import { NumberField } from "./ui/number-field";

<NumberField
  label="金额"
  defaultValue={128000}
  step={1000}
  leading="¥"
  steppers={false}
/>

<NumberField
  label="百分比"
  defaultValue={0.35}
  min={0}
  max={1}
  step={0.05}
  format={{ style: "percent" }}
/>

<NumberField
  label="上限"
  placeholder="不限"
  unit="件"
/>

<NumberField
  label="时长"
  defaultValue={45}
  unit="分钟"
  disabled
/>`,en:`import { NumberField } from "./ui/number-field";

<NumberField
  label="Amount"
  defaultValue={128000}
  step={1000}
  leading="¥"
  steppers={false}
/>

<NumberField
  label="Percent"
  defaultValue={0.35}
  min={0}
  max={1}
  step={0.05}
  format={{ style: "percent" }}
/>

<NumberField
  label="Limit"
  placeholder="No limit"
  unit="items"
/>

<NumberField
  label="Length"
  defaultValue={45}
  unit="min"
  disabled
/>`},children:[(0,f.jsx)(c,{label:t.money,children:(0,f.jsx)(u,{label:t.money,className:`pv-number`,defaultValue:128e3,step:1e3,leading:`¥`,steppers:!1})}),(0,f.jsx)(c,{label:t.percent,children:(0,f.jsx)(u,{label:t.percent,className:`pv-number`,defaultValue:.35,min:0,max:1,step:.05,format:{style:`percent`}})}),(0,f.jsx)(c,{label:t.empty,children:(0,f.jsx)(u,{label:t.limit,className:`pv-number`,placeholder:t.noLimit,unit:t.items})}),(0,f.jsx)(c,{label:t.disabled,children:(0,f.jsx)(u,{label:t.time,className:`pv-number`,defaultValue:45,unit:t.minutes,disabled:!0})})]}),(0,f.jsx)(o,{title:t.scene,code:{ja:`import { useState } from "react";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { NumberField } from "./ui/number-field";

const amount = new Intl.NumberFormat();

const [people, setPeople] = useState<number | null>(8);
const [price, setPrice] = useState<number | null>(4800);

<div>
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
    <FieldMessage />
  </Field>
  <p>
    <span>合計</span>
    <strong className="ui-tabular">
      {amount.format((people ?? 0) * (price ?? 0))} 円
    </strong>
  </p>
</div>`,zh:`import { useState } from "react";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { NumberField } from "./ui/number-field";

const amount = new Intl.NumberFormat();

const [people, setPeople] = useState<number | null>(8);
const [price, setPrice] = useState<number | null>(4800);

<div>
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
    <FieldMessage />
  </Field>
  <p>
    <span>合计</span>
    <strong className="ui-tabular">
      {amount.format((people ?? 0) * (price ?? 0))} 日元
    </strong>
  </p>
</div>`,en:`import { useState } from "react";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { NumberField } from "./ui/number-field";

const amount = new Intl.NumberFormat();

const [people, setPeople] = useState<number | null>(8);
const [price, setPrice] = useState<number | null>(4800);

<div>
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
    <FieldMessage />
  </Field>
  <p>
    <span>Total</span>
    <strong className="ui-tabular">
      {amount.format((people ?? 0) * (price ?? 0))} yen
    </strong>
  </p>
</div>`},children:(0,f.jsxs)(`div`,{className:`pv-number-scene`,children:[(0,f.jsxs)(e,{children:[(0,f.jsx)(a,{children:t.people}),(0,f.jsx)(u,{value:n,onValueChange:s,min:1,max:30,unit:t.persons}),(0,f.jsx)(r,{children:t.upTo})]}),(0,f.jsxs)(e,{children:[(0,f.jsx)(a,{children:t.perPerson}),(0,f.jsx)(u,{value:l,onValueChange:p,min:0,step:100,unit:t.yen}),(0,f.jsx)(r,{})]}),(0,f.jsxs)(`p`,{className:`pv-number-scene__sum`,children:[(0,f.jsx)(`span`,{children:t.sum}),(0,f.jsxs)(`strong`,{className:`ui-tabular`,children:[g.format((n??0)*(l??0)),` `,t.yen]})]})]})})]})}export{_ as default,p as meta};