import{ar as e,bt as t,fi as n,g as r,gc as i,h as a,nl as o,tl as s,ui as c,xt as l}from"./index-vj0hQeqi.js";var u=o(s(),1),d=i(),f={title:{ja:`ラジオボタン`,zh:`单选`,en:`Radio group`},group:`inputs`,order:11},p=c({ja:{basic:`基本`,row:`横に並べる`,withText:`説明付き`,cards:`カードで選ぶ`,cardsNote:`大事な選択にはカードを使います。`,oneDisabled:`一つだけ無効`,disabled:`無効`,scene:`配送方法を選ぶ`,fee:`送料`,free:`無料`,yen:`480円`,range:`通知の範囲`,all:`すべての更新`,mine:`自分宛てのものだけ`,none:`受け取らない`,digest:`1日1回まとめて`,language:`言語`,delivery:`配送方法`,standard:`通常配送`,standardNote:`3〜5日でお届けします。送料は無料です。`,express:`お急ぎ便`,expressNote:`翌日にお届けします。送料は480円です。`,pickup:`店舗で受け取る`,pickupNote:`準備ができたらメールでお知らせします。`},zh:{basic:`基本用法`,row:`横排`,withText:`带说明`,cards:`卡片`,cardsNote:`重要的选择用卡片。`,oneDisabled:`禁用其中一项`,disabled:`禁用`,scene:`选择配送方式`,fee:`运费`,free:`免费`,yen:`480 日元`,range:`通知范围`,all:`所有更新`,mine:`只看提到我的`,none:`不接收`,digest:`每天汇总一次`,language:`语言`,delivery:`配送方式`,standard:`普通配送`,standardNote:`3 到 5 天送达，免运费。`,express:`加急配送`,expressNote:`次日送达，运费 480 日元。`,pickup:`到店自取`,pickupNote:`备好后会发邮件通知你。`},en:{basic:`Basic`,row:`In a row`,withText:`With descriptions`,cards:`As cards`,cardsNote:`Use cards when the choice matters.`,oneDisabled:`One of them disabled`,disabled:`Disabled`,scene:`Choosing a delivery`,fee:`Shipping`,free:`Free`,yen:`480 yen`,range:`Which notifications`,all:`Every update`,mine:`Only those for me`,none:`None`,digest:`One digest a day`,language:`Language`,delivery:`Delivery method`,standard:`Standard`,standardNote:`Three to five days, free of charge.`,express:`Express`,expressNote:`The next day, for 480 yen.`,pickup:`Collect in store`,pickupNote:`We will email you when it is ready.`}});function m(){let r=n(p);return(0,d.jsxs)(l,{defaultValue:`all`,"aria-label":r.range,children:[(0,d.jsx)(e,{control:(0,d.jsx)(t,{value:`all`}),children:r.all}),(0,d.jsx)(e,{control:(0,d.jsx)(t,{value:`mention`}),children:r.mine}),(0,d.jsx)(e,{control:(0,d.jsx)(t,{value:`none`}),children:r.none})]})}function h(){let r=n(p);return(0,d.jsxs)(l,{defaultValue:`ja`,"aria-label":r.language,style:{flexDirection:`row`,gap:`var(--space-10)`},children:[(0,d.jsx)(e,{control:(0,d.jsx)(t,{value:`ja`}),children:`日本語`}),(0,d.jsx)(e,{control:(0,d.jsx)(t,{value:`zh`}),children:`简体中文`}),(0,d.jsx)(e,{control:(0,d.jsx)(t,{value:`en`}),children:`English`})]})}function g(){let r=n(p);return(0,d.jsxs)(l,{defaultValue:`standard`,"aria-label":r.delivery,children:[(0,d.jsx)(e,{control:(0,d.jsx)(t,{value:`standard`}),description:r.standardNote,children:r.standard}),(0,d.jsx)(e,{control:(0,d.jsx)(t,{value:`express`}),description:r.expressNote,children:r.express})]})}function _(){let r=n(p);return(0,d.jsxs)(l,{defaultValue:`standard`,"aria-label":r.delivery,style:{width:420},children:[(0,d.jsx)(e,{card:!0,control:(0,d.jsx)(t,{value:`standard`}),description:r.standardNote,children:r.standard}),(0,d.jsx)(e,{card:!0,control:(0,d.jsx)(t,{value:`express`}),description:r.expressNote,children:r.express}),(0,d.jsx)(e,{card:!0,control:(0,d.jsx)(t,{value:`pickup`}),description:r.pickupNote,children:r.pickup})]})}function v(){let r=n(p);return(0,d.jsxs)(l,{defaultValue:`all`,"aria-label":r.range,children:[(0,d.jsx)(e,{control:(0,d.jsx)(t,{value:`all`}),children:r.all}),(0,d.jsx)(e,{control:(0,d.jsx)(t,{value:`mention`}),children:r.mine}),(0,d.jsx)(e,{control:(0,d.jsx)(t,{value:`digest`,disabled:!0}),children:r.digest})]})}function y(){let r=n(p);return(0,d.jsxs)(l,{defaultValue:`all`,"aria-label":r.range,disabled:!0,children:[(0,d.jsx)(e,{control:(0,d.jsx)(t,{value:`all`}),children:r.all}),(0,d.jsx)(e,{control:(0,d.jsx)(t,{value:`mention`}),children:r.mine})]})}function b(){let r=n(p),[i,a]=(0,u.useState)(`standard`);return(0,d.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-8)`,width:420},children:[(0,d.jsxs)(l,{value:i,onValueChange:a,"aria-label":r.delivery,children:[(0,d.jsx)(e,{card:!0,control:(0,d.jsx)(t,{value:`standard`}),children:r.standard}),(0,d.jsx)(e,{card:!0,control:(0,d.jsx)(t,{value:`express`}),children:r.express})]}),(0,d.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`},children:[(0,d.jsx)(`span`,{children:r.fee}),(0,d.jsx)(`strong`,{children:i===`express`?r.yen:r.free})]})]})}function x(){let e=n(p);return(0,d.jsxs)(r,{children:[(0,d.jsx)(a,{id:`basic`,code:{ja:`import { Choice } from "./ui/choice";
import { Radio, RadioGroup } from "./ui/radio-group";

export function Basic() {
  return (
    <RadioGroup defaultValue="all" aria-label="通知の範囲">
      <Choice control={<Radio value="all" />}>すべての更新</Choice>
      <Choice control={<Radio value="mention" />}>自分宛てのものだけ</Choice>
      <Choice control={<Radio value="none" />}>受け取らない</Choice>
    </RadioGroup>
  );
}`,zh:`import { Choice } from "./ui/choice";
import { Radio, RadioGroup } from "./ui/radio-group";

export function Basic() {
  return (
    <RadioGroup defaultValue="all" aria-label="通知范围">
      <Choice control={<Radio value="all" />}>所有更新</Choice>
      <Choice control={<Radio value="mention" />}>只看提到我的</Choice>
      <Choice control={<Radio value="none" />}>不接收</Choice>
    </RadioGroup>
  );
}`,en:`import { Choice } from "./ui/choice";
import { Radio, RadioGroup } from "./ui/radio-group";

export function Basic() {
  return (
    <RadioGroup defaultValue="all" aria-label="Which notifications">
      <Choice control={<Radio value="all" />}>Every update</Choice>
      <Choice control={<Radio value="mention" />}>Only those for me</Choice>
      <Choice control={<Radio value="none" />}>None</Choice>
    </RadioGroup>
  );
}`},needs:{parts:[`choice`],packages:[]},title:e.basic,of:m}),(0,d.jsx)(a,{id:`in-row`,code:{ja:`import { Choice } from "./ui/choice";
import { Radio, RadioGroup } from "./ui/radio-group";

export function InRow() {
  return (
    <RadioGroup
      defaultValue="ja"
      aria-label="言語"
      style={{ flexDirection: "row", gap: "var(--space-10)" }}
    >
      <Choice control={<Radio value="ja" />}>日本語</Choice>
      <Choice control={<Radio value="zh" />}>简体中文</Choice>
      <Choice control={<Radio value="en" />}>English</Choice>
    </RadioGroup>
  );
}`,zh:`import { Choice } from "./ui/choice";
import { Radio, RadioGroup } from "./ui/radio-group";

export function InRow() {
  return (
    <RadioGroup
      defaultValue="ja"
      aria-label="语言"
      style={{ flexDirection: "row", gap: "var(--space-10)" }}
    >
      <Choice control={<Radio value="ja" />}>日本語</Choice>
      <Choice control={<Radio value="zh" />}>简体中文</Choice>
      <Choice control={<Radio value="en" />}>English</Choice>
    </RadioGroup>
  );
}`,en:`import { Choice } from "./ui/choice";
import { Radio, RadioGroup } from "./ui/radio-group";

export function InRow() {
  return (
    <RadioGroup
      defaultValue="ja"
      aria-label="Language"
      style={{ flexDirection: "row", gap: "var(--space-10)" }}
    >
      <Choice control={<Radio value="ja" />}>日本語</Choice>
      <Choice control={<Radio value="zh" />}>简体中文</Choice>
      <Choice control={<Radio value="en" />}>English</Choice>
    </RadioGroup>
  );
}`},needs:{parts:[`choice`],packages:[]},title:e.row,of:h}),(0,d.jsx)(a,{id:`with-description`,code:{ja:`import { Choice } from "./ui/choice";
import { Radio, RadioGroup } from "./ui/radio-group";

export function WithDescription() {
  return (
    <RadioGroup defaultValue="standard" aria-label="配送方法">
      <Choice
        control={<Radio value="standard" />}
        description="3〜5日でお届けします。送料は無料です。"
      >
        通常配送
      </Choice>
      <Choice
        control={<Radio value="express" />}
        description="翌日にお届けします。送料は480円です。"
      >
        お急ぎ便
      </Choice>
    </RadioGroup>
  );
}`,zh:`import { Choice } from "./ui/choice";
import { Radio, RadioGroup } from "./ui/radio-group";

export function WithDescription() {
  return (
    <RadioGroup defaultValue="standard" aria-label="配送方式">
      <Choice
        control={<Radio value="standard" />}
        description="3 到 5 天送达，免运费。"
      >
        普通配送
      </Choice>
      <Choice
        control={<Radio value="express" />}
        description="次日送达，运费 480 日元。"
      >
        加急配送
      </Choice>
    </RadioGroup>
  );
}`,en:`import { Choice } from "./ui/choice";
import { Radio, RadioGroup } from "./ui/radio-group";

export function WithDescription() {
  return (
    <RadioGroup defaultValue="standard" aria-label="Delivery method">
      <Choice
        control={<Radio value="standard" />}
        description="Three to five days, free of charge."
      >
        Standard
      </Choice>
      <Choice
        control={<Radio value="express" />}
        description="The next day, for 480 yen."
      >
        Express
      </Choice>
    </RadioGroup>
  );
}`},needs:{parts:[`choice`],packages:[]},title:e.withText,of:g}),(0,d.jsx)(a,{id:`cards`,code:{ja:`import { Choice } from "./ui/choice";
import { Radio, RadioGroup } from "./ui/radio-group";

export function Cards() {
  return (
    <RadioGroup
      defaultValue="standard"
      aria-label="配送方法"
      style={{ width: 420 }}
    >
      <Choice
        card
        control={<Radio value="standard" />}
        description="3〜5日でお届けします。送料は無料です。"
      >
        通常配送
      </Choice>
      <Choice
        card
        control={<Radio value="express" />}
        description="翌日にお届けします。送料は480円です。"
      >
        お急ぎ便
      </Choice>
      <Choice
        card
        control={<Radio value="pickup" />}
        description="準備ができたらメールでお知らせします。"
      >
        店舗で受け取る
      </Choice>
    </RadioGroup>
  );
}`,zh:`import { Choice } from "./ui/choice";
import { Radio, RadioGroup } from "./ui/radio-group";

export function Cards() {
  return (
    <RadioGroup
      defaultValue="standard"
      aria-label="配送方式"
      style={{ width: 420 }}
    >
      <Choice
        card
        control={<Radio value="standard" />}
        description="3 到 5 天送达，免运费。"
      >
        普通配送
      </Choice>
      <Choice
        card
        control={<Radio value="express" />}
        description="次日送达，运费 480 日元。"
      >
        加急配送
      </Choice>
      <Choice
        card
        control={<Radio value="pickup" />}
        description="备好后会发邮件通知你。"
      >
        到店自取
      </Choice>
    </RadioGroup>
  );
}`,en:`import { Choice } from "./ui/choice";
import { Radio, RadioGroup } from "./ui/radio-group";

export function Cards() {
  return (
    <RadioGroup
      defaultValue="standard"
      aria-label="Delivery method"
      style={{ width: 420 }}
    >
      <Choice
        card
        control={<Radio value="standard" />}
        description="Three to five days, free of charge."
      >
        Standard
      </Choice>
      <Choice
        card
        control={<Radio value="express" />}
        description="The next day, for 480 yen."
      >
        Express
      </Choice>
      <Choice
        card
        control={<Radio value="pickup" />}
        description="We will email you when it is ready."
      >
        Collect in store
      </Choice>
    </RadioGroup>
  );
}`},needs:{parts:[`choice`],packages:[]},title:e.cards,note:e.cardsNote,of:_}),(0,d.jsx)(a,{id:`one-disabled`,code:{ja:`import { Choice } from "./ui/choice";
import { Radio, RadioGroup } from "./ui/radio-group";

export function OneDisabled() {
  return (
    <RadioGroup defaultValue="all" aria-label="通知の範囲">
      <Choice control={<Radio value="all" />}>すべての更新</Choice>
      <Choice control={<Radio value="mention" />}>自分宛てのものだけ</Choice>
      <Choice control={<Radio value="digest" disabled />}>
        1日1回まとめて
      </Choice>
    </RadioGroup>
  );
}`,zh:`import { Choice } from "./ui/choice";
import { Radio, RadioGroup } from "./ui/radio-group";

export function OneDisabled() {
  return (
    <RadioGroup defaultValue="all" aria-label="通知范围">
      <Choice control={<Radio value="all" />}>所有更新</Choice>
      <Choice control={<Radio value="mention" />}>只看提到我的</Choice>
      <Choice control={<Radio value="digest" disabled />}>每天汇总一次</Choice>
    </RadioGroup>
  );
}`,en:`import { Choice } from "./ui/choice";
import { Radio, RadioGroup } from "./ui/radio-group";

export function OneDisabled() {
  return (
    <RadioGroup defaultValue="all" aria-label="Which notifications">
      <Choice control={<Radio value="all" />}>Every update</Choice>
      <Choice control={<Radio value="mention" />}>Only those for me</Choice>
      <Choice control={<Radio value="digest" disabled />}>
        One digest a day
      </Choice>
    </RadioGroup>
  );
}`},needs:{parts:[`choice`],packages:[]},title:e.oneDisabled,of:v}),(0,d.jsx)(a,{id:`disabled`,code:{ja:`import { Choice } from "./ui/choice";
import { Radio, RadioGroup } from "./ui/radio-group";

export function Disabled() {
  return (
    <RadioGroup defaultValue="all" aria-label="通知の範囲" disabled>
      <Choice control={<Radio value="all" />}>すべての更新</Choice>
      <Choice control={<Radio value="mention" />}>自分宛てのものだけ</Choice>
    </RadioGroup>
  );
}`,zh:`import { Choice } from "./ui/choice";
import { Radio, RadioGroup } from "./ui/radio-group";

export function Disabled() {
  return (
    <RadioGroup defaultValue="all" aria-label="通知范围" disabled>
      <Choice control={<Radio value="all" />}>所有更新</Choice>
      <Choice control={<Radio value="mention" />}>只看提到我的</Choice>
    </RadioGroup>
  );
}`,en:`import { Choice } from "./ui/choice";
import { Radio, RadioGroup } from "./ui/radio-group";

export function Disabled() {
  return (
    <RadioGroup defaultValue="all" aria-label="Which notifications" disabled>
      <Choice control={<Radio value="all" />}>Every update</Choice>
      <Choice control={<Radio value="mention" />}>Only those for me</Choice>
    </RadioGroup>
  );
}`},needs:{parts:[`choice`],packages:[]},title:e.disabled,of:y}),(0,d.jsx)(a,{id:`delivery`,code:{ja:`import { useState } from "react";
import { Choice } from "./ui/choice";
import { Radio, RadioGroup } from "./ui/radio-group";

export function Delivery() {
  const [delivery, setDelivery] = useState("standard");
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 420 }}>
      <RadioGroup
        value={delivery}
        onValueChange={setDelivery}
        aria-label="配送方法"
      >
        <Choice card control={<Radio value="standard" />}>
          通常配送
        </Choice>
        <Choice card control={<Radio value="express" />}>
          お急ぎ便
        </Choice>
      </RadioGroup>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <span>送料</span>
        <strong>{delivery === "express" ? "480円" : "無料"}</strong>
      </div>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Choice } from "./ui/choice";
import { Radio, RadioGroup } from "./ui/radio-group";

export function Delivery() {
  const [delivery, setDelivery] = useState("standard");
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 420 }}>
      <RadioGroup
        value={delivery}
        onValueChange={setDelivery}
        aria-label="配送方式"
      >
        <Choice card control={<Radio value="standard" />}>
          普通配送
        </Choice>
        <Choice card control={<Radio value="express" />}>
          加急配送
        </Choice>
      </RadioGroup>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <span>运费</span>
        <strong>{delivery === "express" ? "480 日元" : "免费"}</strong>
      </div>
    </div>
  );
}`,en:`import { useState } from "react";
import { Choice } from "./ui/choice";
import { Radio, RadioGroup } from "./ui/radio-group";

export function Delivery() {
  const [delivery, setDelivery] = useState("standard");
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 420 }}>
      <RadioGroup
        value={delivery}
        onValueChange={setDelivery}
        aria-label="Delivery method"
      >
        <Choice card control={<Radio value="standard" />}>
          Standard
        </Choice>
        <Choice card control={<Radio value="express" />}>
          Express
        </Choice>
      </RadioGroup>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <span>Shipping</span>
        <strong>{delivery === "express" ? "480 yen" : "Free"}</strong>
      </div>
    </div>
  );
}`},needs:{parts:[`choice`],packages:[]},title:e.scene,of:b})]})}export{x as default,f as meta};