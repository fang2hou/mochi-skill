import{t as e}from"./at-sign-DfDEus0Q.js";import{$s as t,Ac as n,Mc as r,Nc as i,Sc as a,Ss as o,Yr as s,Zr as c,cs as l,di as u,o as d,s as f}from"./index-C9-qxVSJ.js";import{t as p}from"./eye-BsAmdgNY.js";import{t as m}from"./link-BnefmCFS.js";import{t as h}from"./plus-C1Njsjie.js";var g={name:`eye-off`,size:24,node:[[`path`,{d:`M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49`,key:`sschsj`}],[`path`,{d:`M14.084 14.158a3 3 0 0 1-4.242-4.242`,key:`151rxh`}],[`path`,{d:`M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143`,key:`13bj9a`}],[`path`,{d:`m2 2 20 20`,key:`1ooewy`}]]};g.node;var _=n(g),v=i(r(),1),y=t(),b={title:{ja:`テキスト入力`,zh:`输入框`,en:`Input`},group:`inputs`,order:1},x=s({ja:{sizes:`サイズ`,sizesNote:`角の丸みは高さとともに小さくなります。`,meeting:`会議名`,review:`四半期の振り返り`,enterName:`会議名を入力`,states:`状態`,invalid:`エラー`,readOnly:`読み取り専用`,disabled:`無効`,email:`メールアドレス`,number:`会議番号`,room:`会議室`,room2:`第2会議室`,around:`前後に置くもの`,icon:`アイコン`,unit:`単位`,button:`ボタン`,budget:`予算`,tax:`税込`,password:`パスワード`,hide:`隠す`,show:`表示する`,invite:`招待リンク`,copy:`コピー`,scene:`議題の追加`,sceneNote:`Enter で追加します。変換を確定する Enter では追加されません。`,lastTime:`前回の宿題の確認`,nextTerm:`来期の体制について`,addAgenda:`議題を追加`,add:`追加`},zh:{sizes:`尺寸`,sizesNote:`圆角随高度一起变小。`,meeting:`会议名称`,review:`季度回顾`,enterName:`输入会议名称`,states:`状态`,invalid:`出错`,readOnly:`只读`,disabled:`禁用`,email:`邮箱地址`,number:`会议号`,room:`会议室`,room2:`第二会议室`,around:`前后内容`,icon:`图标`,unit:`单位`,button:`按钮`,budget:`预算`,tax:`含税`,password:`密码`,hide:`隐藏`,show:`显示`,invite:`邀请链接`,copy:`复制`,scene:`连续添加议题`,sceneNote:`按 Enter 添加；输入法上屏时的 Enter 不会触发。`,lastTime:`确认上次的待办`,nextTerm:`下一季度的分工`,addAgenda:`添加议题`,add:`添加`},en:{sizes:`Sizes`,sizesNote:`The corner gets smaller with the height.`,meeting:`Meeting name`,review:`Quarterly review`,enterName:`Name the meeting`,states:`States`,invalid:`Invalid`,readOnly:`Read-only`,disabled:`Disabled`,email:`Email address`,number:`Meeting number`,room:`Room`,room2:`Room 2`,around:`Before and after`,icon:`Icon`,unit:`Unit`,button:`Button`,budget:`Budget`,tax:`incl. tax`,password:`Password`,hide:`Hide`,show:`Show`,invite:`Invite link`,copy:`Copy`,scene:`Adding to an agenda`,sceneNote:`Enter adds the item. The Enter that confirms an input method does not.`,lastTime:`Follow-ups from last time`,nextTerm:`Who does what next quarter`,addAgenda:`Add an item`,add:`Add`}}),S=[[`large`,`40`],[`regular`,`36`],[`small`,`32`],[`compact`,`28`]];function C(){let t=c(x),[n,r]=(0,v.useState)(!1),[i,s]=(0,v.useState)([t.lastTime,t.nextTerm]),[g,b]=(0,v.useState)(``),C=()=>{let e=g.trim();e!==``&&(s([...i,e]),b(``))};return(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(f,{title:t.sizes,note:t.sizesNote,code:{ja:`import { type FieldSize } from "./ui/field-box";
import { Input } from "./ui/input";

const sizes: readonly (readonly [FieldSize, string])[] = [
  ["large", "40"],
  ["regular", "36"],
  ["small", "32"],
  ["compact", "28"],
];

{sizes.map(([size, height]) => (
  <div key={size}>
    <Input
      size={size}
      aria-label="会議名"
      defaultValue="四半期の振り返り"
    />
    <Input
      size={size}
      aria-label="会議名"
      placeholder="会議名を入力"
    />
  </div>
))}`,zh:`import { type FieldSize } from "./ui/field-box";
import { Input } from "./ui/input";

const sizes: readonly (readonly [FieldSize, string])[] = [
  ["large", "40"],
  ["regular", "36"],
  ["small", "32"],
  ["compact", "28"],
];

{sizes.map(([size, height]) => (
  <div key={size}>
    <Input
      size={size}
      aria-label="会议名称"
      defaultValue="季度回顾"
    />
    <Input
      size={size}
      aria-label="会议名称"
      placeholder="输入会议名称"
    />
  </div>
))}`,en:`import { type FieldSize } from "./ui/field-box";
import { Input } from "./ui/input";

const sizes: readonly (readonly [FieldSize, string])[] = [
  ["large", "40"],
  ["regular", "36"],
  ["small", "32"],
  ["compact", "28"],
];

{sizes.map(([size, height]) => (
  <div key={size}>
    <Input
      size={size}
      aria-label="Meeting name"
      defaultValue="Quarterly review"
    />
    <Input
      size={size}
      aria-label="Meeting name"
      placeholder="Name the meeting"
    />
  </div>
))}`},children:S.map(([e,n])=>(0,y.jsxs)(d,{name:e,measure:`${n}px`,children:[(0,y.jsx)(u,{size:e,className:`pv-input-field`,"aria-label":t.meeting,defaultValue:t.review}),(0,y.jsx)(u,{size:e,className:`pv-input-field`,"aria-label":t.meeting,placeholder:t.enterName})]},e))}),(0,y.jsxs)(f,{title:t.states,code:{ja:`import { Input } from "./ui/input";

<Input
  aria-label="メールアドレス"
  aria-invalid
  defaultValue="tanaka@"
/>

<Input
  aria-label="会議番号"
  readOnly
  defaultValue="4821-7703"
/>

<Input
  aria-label="会議室"
  disabled
  defaultValue="第2会議室"
/>`,zh:`import { Input } from "./ui/input";

<Input
  aria-label="邮箱地址"
  aria-invalid
  defaultValue="tanaka@"
/>

<Input
  aria-label="会议号"
  readOnly
  defaultValue="4821-7703"
/>

<Input
  aria-label="会议室"
  disabled
  defaultValue="第二会议室"
/>`,en:`import { Input } from "./ui/input";

<Input
  aria-label="Email address"
  aria-invalid
  defaultValue="tanaka@"
/>

<Input
  aria-label="Meeting number"
  readOnly
  defaultValue="4821-7703"
/>

<Input
  aria-label="Room"
  disabled
  defaultValue="Room 2"
/>`},children:[(0,y.jsx)(d,{label:t.invalid,children:(0,y.jsx)(u,{className:`pv-input-field`,"aria-label":t.email,"aria-invalid":!0,defaultValue:`tanaka@`})}),(0,y.jsx)(d,{label:t.readOnly,children:(0,y.jsx)(u,{className:`pv-input-field`,"aria-label":t.number,readOnly:!0,defaultValue:`4821-7703`})}),(0,y.jsx)(d,{label:t.disabled,children:(0,y.jsx)(u,{className:`pv-input-field`,"aria-label":t.room,disabled:!0,defaultValue:t.room2})})]}),(0,y.jsxs)(f,{title:t.around,props:[`leading`,`trailing`],code:{ja:`import { AtSign, Copy, Eye, EyeOff, Link } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";

const [shown, setShown] = useState(false);

<Input
  aria-label="メールアドレス"
  type="email"
  leading={<Icon icon={AtSign} />}
  placeholder="name@example.jp"
/>

<Input
  inputClassName="ui-tabular"
  aria-label="予算"
  inputMode="numeric"
  leading="¥"
  trailing="税込"
  defaultValue="1,280,000"
/>

<Input
  aria-label="パスワード"
  type={shown ? "text" : "password"}
  defaultValue="asagao-2048"
  trailing={
    <IconButton
      label={shown ? "隠す" : "表示する"}
      tone="plain"
      size="compact"
      onClick={() => setShown(!shown)}
    >
      <Icon icon={shown ? EyeOff : Eye} />
    </IconButton>
  }
/>
<Input
  size="large"
  aria-label="招待リンク"
  readOnly
  leading={<Icon icon={Link} />}
  defaultValue="https://meet.example.jp/r/4821-7703"
  trailing={
    <IconButton label="コピー" tone="plain" size="small">
      <Icon icon={Copy} />
    </IconButton>
  }
/>`,zh:`import { AtSign, Copy, Eye, EyeOff, Link } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";

const [shown, setShown] = useState(false);

<Input
  aria-label="邮箱地址"
  type="email"
  leading={<Icon icon={AtSign} />}
  placeholder="name@example.jp"
/>

<Input
  inputClassName="ui-tabular"
  aria-label="预算"
  inputMode="numeric"
  leading="¥"
  trailing="含税"
  defaultValue="1,280,000"
/>

<Input
  aria-label="密码"
  type={shown ? "text" : "password"}
  defaultValue="asagao-2048"
  trailing={
    <IconButton
      label={shown ? "隐藏" : "显示"}
      tone="plain"
      size="compact"
      onClick={() => setShown(!shown)}
    >
      <Icon icon={shown ? EyeOff : Eye} />
    </IconButton>
  }
/>
<Input
  size="large"
  aria-label="邀请链接"
  readOnly
  leading={<Icon icon={Link} />}
  defaultValue="https://meet.example.jp/r/4821-7703"
  trailing={
    <IconButton label="复制" tone="plain" size="small">
      <Icon icon={Copy} />
    </IconButton>
  }
/>`,en:`import { AtSign, Copy, Eye, EyeOff, Link } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";

const [shown, setShown] = useState(false);

<Input
  aria-label="Email address"
  type="email"
  leading={<Icon icon={AtSign} />}
  placeholder="name@example.jp"
/>

<Input
  inputClassName="ui-tabular"
  aria-label="Budget"
  inputMode="numeric"
  leading="¥"
  trailing="incl. tax"
  defaultValue="1,280,000"
/>

<Input
  aria-label="Password"
  type={shown ? "text" : "password"}
  defaultValue="asagao-2048"
  trailing={
    <IconButton
      label={shown ? "Hide" : "Show"}
      tone="plain"
      size="compact"
      onClick={() => setShown(!shown)}
    >
      <Icon icon={shown ? EyeOff : Eye} />
    </IconButton>
  }
/>
<Input
  size="large"
  aria-label="Invite link"
  readOnly
  leading={<Icon icon={Link} />}
  defaultValue="https://meet.example.jp/r/4821-7703"
  trailing={
    <IconButton label="Copy" tone="plain" size="small">
      <Icon icon={Copy} />
    </IconButton>
  }
/>`},children:[(0,y.jsx)(d,{label:t.icon,children:(0,y.jsx)(u,{className:`pv-input-field`,"aria-label":t.email,type:`email`,leading:(0,y.jsx)(l,{icon:e}),placeholder:`name@example.jp`})}),(0,y.jsx)(d,{label:t.unit,children:(0,y.jsx)(u,{className:`pv-input-field`,inputClassName:`ui-tabular`,"aria-label":t.budget,inputMode:`numeric`,leading:`¥`,trailing:t.tax,defaultValue:`1,280,000`})}),(0,y.jsxs)(d,{label:t.button,children:[(0,y.jsx)(u,{className:`pv-input-field`,"aria-label":t.password,type:n?`text`:`password`,defaultValue:`asagao-2048`,trailing:(0,y.jsx)(o,{label:n?t.hide:t.show,tone:`plain`,size:`compact`,onClick:()=>r(!n),children:(0,y.jsx)(l,{icon:n?_:p})})}),(0,y.jsx)(u,{size:`large`,className:`pv-input-link`,"aria-label":t.invite,readOnly:!0,leading:(0,y.jsx)(l,{icon:m}),defaultValue:`https://meet.example.jp/r/4821-7703`,trailing:(0,y.jsx)(o,{label:t.copy,tone:`plain`,size:`small`,children:(0,y.jsx)(l,{icon:a})})})]})]}),(0,y.jsx)(f,{title:t.scene,note:t.sceneNote,code:{ja:`import { Plus } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";

const [agenda, setAgenda] = useState<readonly string[]>([
  "前回の宿題の確認",
  "来期の体制について",
]);
const [text, setText] = useState("");
const add = () => {
  const next = text.trim();
  if (next === "") return;
  setAgenda([...agenda, next]);
  setText("");
};

<div>
  <ul>
    {agenda.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
  <Input
    aria-label="議題を追加"
    placeholder="議題を追加"
    value={text}
    onValueChange={setText}
    onEnter={add}
    trailing={
      <IconButton
        label="追加"
        tone="plain"
        size="compact"
        disabled={text.trim() === ""}
        onClick={add}
      >
        <Icon icon={Plus} />
      </IconButton>
    }
  />
</div>`,zh:`import { Plus } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";

const [agenda, setAgenda] = useState<readonly string[]>([
  "确认上次的待办",
  "下一季度的分工",
]);
const [text, setText] = useState("");
const add = () => {
  const next = text.trim();
  if (next === "") return;
  setAgenda([...agenda, next]);
  setText("");
};

<div>
  <ul>
    {agenda.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
  <Input
    aria-label="添加议题"
    placeholder="添加议题"
    value={text}
    onValueChange={setText}
    onEnter={add}
    trailing={
      <IconButton
        label="添加"
        tone="plain"
        size="compact"
        disabled={text.trim() === ""}
        onClick={add}
      >
        <Icon icon={Plus} />
      </IconButton>
    }
  />
</div>`,en:`import { Plus } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";

const [agenda, setAgenda] = useState<readonly string[]>([
  "Follow-ups from last time",
  "Who does what next quarter",
]);
const [text, setText] = useState("");
const add = () => {
  const next = text.trim();
  if (next === "") return;
  setAgenda([...agenda, next]);
  setText("");
};

<div>
  <ul>
    {agenda.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
  <Input
    aria-label="Add an item"
    placeholder="Add an item"
    value={text}
    onValueChange={setText}
    onEnter={add}
    trailing={
      <IconButton
        label="Add"
        tone="plain"
        size="compact"
        disabled={text.trim() === ""}
        onClick={add}
      >
        <Icon icon={Plus} />
      </IconButton>
    }
  />
</div>`},children:(0,y.jsxs)(`div`,{className:`pv-input-scene`,children:[(0,y.jsx)(`ul`,{className:`pv-input-scene__list`,children:i.map(e=>(0,y.jsx)(`li`,{children:e},e))}),(0,y.jsx)(u,{"aria-label":t.addAgenda,placeholder:t.addAgenda,value:g,onValueChange:b,onEnter:C,trailing:(0,y.jsx)(o,{label:t.add,tone:`plain`,size:`compact`,disabled:g.trim()===``,onClick:C,children:(0,y.jsx)(l,{icon:h})})})]})})]})}export{C as default,b as meta};