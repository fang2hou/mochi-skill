import{$s as e,Mc as t,Nc as n,Yr as r,Zn as i,Zr as a,s as o,vt as s,yt as c}from"./index-a251xKnj.js";var l=n(t(),1),u=e(),d={title:{ja:`ラジオボタン`,zh:`单选`,en:`Radio group`},group:`inputs`,order:11},f=r({ja:{column:`縦に並べる`,range:`通知の範囲`,all:`すべての更新`,mine:`自分宛てのものだけ`,none:`受け取らない`,digest:`1日1回まとめて`,row:`横に並べる`,language:`言語`,scene:`配送方法`,sceneNote:`大事な選択にはカードを使います。`,delivery:`配送方法`,standard:`通常配送`,standardNote:`3〜5日でお届けします。送料は無料です。`,express:`お急ぎ便`,expressNote:`翌日にお届けします。送料は480円です。`,pickup:`店舗で受け取る`,pickupNote:`準備ができたらメールでお知らせします。`},zh:{column:`竖排`,range:`通知范围`,all:`所有更新`,mine:`只看提到我的`,none:`不接收`,digest:`每天汇总一次`,row:`横排与禁用`,language:`语言`,scene:`配送方式`,sceneNote:`重要的选择用卡片。`,delivery:`配送方式`,standard:`普通配送`,standardNote:`3 到 5 天送达，免运费。`,express:`加急配送`,expressNote:`次日送达，运费 480 日元。`,pickup:`到店自取`,pickupNote:`备好后会发邮件通知你。`},en:{column:`In a column`,range:`Which notifications`,all:`Every update`,mine:`Only those for me`,none:`None`,digest:`One digest a day`,row:`In a row`,language:`Language`,scene:`Delivery`,sceneNote:`Use cards when the choice matters.`,delivery:`Delivery method`,standard:`Standard`,standardNote:`Three to five days, free of charge.`,express:`Express`,expressNote:`The next day, for 480 yen.`,pickup:`Collect in store`,pickupNote:`We will email you when it is ready.`}});function p(){let e=a(f),t=[{id:`standard`,name:e.standard,note:e.standardNote},{id:`express`,name:e.express,note:e.expressNote},{id:`pickup`,name:e.pickup,note:e.pickupNote}],[n,r]=(0,l.useState)(`standard`);return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(o,{title:e.column,code:{ja:`import { Choice } from "./ui/choice";
import { Radio, RadioGroup } from "./ui/radio-group";

<RadioGroup defaultValue="all" aria-label="通知の範囲">
  <Choice control={<Radio value="all" />}>すべての更新</Choice>
  <Choice control={<Radio value="mention" />}>自分宛てのものだけ</Choice>
  <Choice control={<Radio value="none" />}>受け取らない</Choice>
  <Choice control={<Radio value="digest" disabled />}>
    1日1回まとめて
  </Choice>
</RadioGroup>`,zh:`import { Choice } from "./ui/choice";
import { Radio, RadioGroup } from "./ui/radio-group";

<RadioGroup defaultValue="all" aria-label="通知范围">
  <Choice control={<Radio value="all" />}>所有更新</Choice>
  <Choice control={<Radio value="mention" />}>只看提到我的</Choice>
  <Choice control={<Radio value="none" />}>不接收</Choice>
  <Choice control={<Radio value="digest" disabled />}>
    每天汇总一次
  </Choice>
</RadioGroup>`,en:`import { Choice } from "./ui/choice";
import { Radio, RadioGroup } from "./ui/radio-group";

<RadioGroup defaultValue="all" aria-label="Which notifications">
  <Choice control={<Radio value="all" />}>Every update</Choice>
  <Choice control={<Radio value="mention" />}>Only those for me</Choice>
  <Choice control={<Radio value="none" />}>None</Choice>
  <Choice control={<Radio value="digest" disabled />}>
    One digest a day
  </Choice>
</RadioGroup>`},children:(0,u.jsxs)(c,{defaultValue:`all`,"aria-label":e.range,children:[(0,u.jsx)(i,{control:(0,u.jsx)(s,{value:`all`}),children:e.all}),(0,u.jsx)(i,{control:(0,u.jsx)(s,{value:`mention`}),children:e.mine}),(0,u.jsx)(i,{control:(0,u.jsx)(s,{value:`none`}),children:e.none}),(0,u.jsx)(i,{control:(0,u.jsx)(s,{value:`digest`,disabled:!0}),children:e.digest})]})}),(0,u.jsxs)(o,{title:e.row,code:{ja:`import { Choice } from "./ui/choice";
import { Radio, RadioGroup } from "./ui/radio-group";

<RadioGroup
  defaultValue="ja"
  aria-label="言語"
>
  <Choice control={<Radio value="ja" />}>日本語</Choice>
  <Choice control={<Radio value="zh" />}>简体中文</Choice>
  <Choice control={<Radio value="en" />}>English</Choice>
</RadioGroup>
<RadioGroup
  defaultValue="ja"
  aria-label="言語"
  disabled
>
  <Choice control={<Radio value="ja" />}>日本語</Choice>
  <Choice control={<Radio value="zh" />}>简体中文</Choice>
  <Choice control={<Radio value="en" />}>English</Choice>
</RadioGroup>`,zh:`import { Choice } from "./ui/choice";
import { Radio, RadioGroup } from "./ui/radio-group";

<RadioGroup
  defaultValue="ja"
  aria-label="语言"
>
  <Choice control={<Radio value="ja" />}>日本語</Choice>
  <Choice control={<Radio value="zh" />}>简体中文</Choice>
  <Choice control={<Radio value="en" />}>English</Choice>
</RadioGroup>
<RadioGroup
  defaultValue="ja"
  aria-label="语言"
  disabled
>
  <Choice control={<Radio value="ja" />}>日本語</Choice>
  <Choice control={<Radio value="zh" />}>简体中文</Choice>
  <Choice control={<Radio value="en" />}>English</Choice>
</RadioGroup>`,en:`import { Choice } from "./ui/choice";
import { Radio, RadioGroup } from "./ui/radio-group";

<RadioGroup
  defaultValue="ja"
  aria-label="Language"
>
  <Choice control={<Radio value="ja" />}>日本語</Choice>
  <Choice control={<Radio value="zh" />}>简体中文</Choice>
  <Choice control={<Radio value="en" />}>English</Choice>
</RadioGroup>
<RadioGroup
  defaultValue="ja"
  aria-label="Language"
  disabled
>
  <Choice control={<Radio value="ja" />}>日本語</Choice>
  <Choice control={<Radio value="zh" />}>简体中文</Choice>
  <Choice control={<Radio value="en" />}>English</Choice>
</RadioGroup>`},children:[(0,u.jsxs)(c,{defaultValue:`ja`,"aria-label":e.language,className:`pv-radio-row`,children:[(0,u.jsx)(i,{control:(0,u.jsx)(s,{value:`ja`}),children:`日本語`}),(0,u.jsx)(i,{control:(0,u.jsx)(s,{value:`zh`}),children:`简体中文`}),(0,u.jsx)(i,{control:(0,u.jsx)(s,{value:`en`}),children:`English`})]}),(0,u.jsxs)(c,{defaultValue:`ja`,"aria-label":e.language,className:`pv-radio-row`,disabled:!0,children:[(0,u.jsx)(i,{control:(0,u.jsx)(s,{value:`ja`}),children:`日本語`}),(0,u.jsx)(i,{control:(0,u.jsx)(s,{value:`zh`}),children:`简体中文`}),(0,u.jsx)(i,{control:(0,u.jsx)(s,{value:`en`}),children:`English`})]})]}),(0,u.jsx)(o,{title:e.scene,note:e.sceneNote,code:{ja:`import { useState } from "react";
import { Choice } from "./ui/choice";
import { Radio, RadioGroup } from "./ui/radio-group";

const deliveries = [
  {
    id: "standard",
    name: "通常配送",
    note: "3〜5日でお届けします。送料は無料です。",
  },
  {
    id: "express",
    name: "お急ぎ便",
    note: "翌日にお届けします。送料は480円です。",
  },
  {
    id: "pickup",
    name: "店舗で受け取る",
    note: "準備ができたらメールでお知らせします。",
  },
];
const [delivery, setDelivery] = useState("standard");

<RadioGroup
  value={delivery}
  onValueChange={setDelivery}
  aria-label="配送方法"
>
  {deliveries.map(({ id, name, note }) => (
    <Choice
      key={id}
      card
      control={<Radio value={id} />}
      description={note}
    >
      {name}
    </Choice>
  ))}
</RadioGroup>`,zh:`import { useState } from "react";
import { Choice } from "./ui/choice";
import { Radio, RadioGroup } from "./ui/radio-group";

const deliveries = [
  {
    id: "standard",
    name: "普通配送",
    note: "3 到 5 天送达，免运费。",
  },
  {
    id: "express",
    name: "加急配送",
    note: "次日送达，运费 480 日元。",
  },
  {
    id: "pickup",
    name: "到店自取",
    note: "备好后会发邮件通知你。",
  },
];
const [delivery, setDelivery] = useState("standard");

<RadioGroup
  value={delivery}
  onValueChange={setDelivery}
  aria-label="配送方式"
>
  {deliveries.map(({ id, name, note }) => (
    <Choice
      key={id}
      card
      control={<Radio value={id} />}
      description={note}
    >
      {name}
    </Choice>
  ))}
</RadioGroup>`,en:`import { useState } from "react";
import { Choice } from "./ui/choice";
import { Radio, RadioGroup } from "./ui/radio-group";

const deliveries = [
  {
    id: "standard",
    name: "Standard",
    note: "Three to five days, free of charge.",
  },
  {
    id: "express",
    name: "Express",
    note: "The next day, for 480 yen.",
  },
  {
    id: "pickup",
    name: "Collect in store",
    note: "We will email you when it is ready.",
  },
];
const [delivery, setDelivery] = useState("standard");

<RadioGroup
  value={delivery}
  onValueChange={setDelivery}
  aria-label="Delivery method"
>
  {deliveries.map(({ id, name, note }) => (
    <Choice
      key={id}
      card
      control={<Radio value={id} />}
      description={note}
    >
      {name}
    </Choice>
  ))}
</RadioGroup>`},children:(0,u.jsx)(c,{value:n,onValueChange:r,"aria-label":e.delivery,className:`pv-radio-cards`,children:t.map(({id:e,name:t,note:n})=>(0,u.jsx)(i,{card:!0,control:(0,u.jsx)(s,{value:e}),description:n,children:t},e))})})]})}export{p as default,d as meta};