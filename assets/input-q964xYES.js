import{t as e}from"./at-sign-C8TXRoMM.js";import{Bc as t,Fs as n,Lc as r,Qc as i,Yc as a,Zc as o,ci as s,dr as c,fc as l,fr as u,pr as d,ui as f,wi as p,xs as m}from"./index-Bz7w2ZOD.js";import{t as h}from"./plus-J-CjjSpD.js";var g={name:`eye-off`,size:24,node:[[`path`,{d:`M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49`,key:`sschsj`}],[`path`,{d:`M14.084 14.158a3 3 0 0 1-4.242-4.242`,key:`151rxh`}],[`path`,{d:`M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143`,key:`13bj9a`}],[`path`,{d:`m2 2 20 20`,key:`1ooewy`}]]};g.node;var _=a(g),v={name:`eye`,size:24,node:[[`path`,{d:`M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0`,key:`1nclc0`}],[`circle`,{cx:`12`,cy:`12`,r:`3`,key:`1v7zrd`}]]};v.node;var y=a(v),b=i(o(),1),x=l(),S={title:{ja:`テキスト入力`,zh:`输入框`,en:`Input`},group:`inputs`,order:1},C=s({ja:{basic:`基本`,withIcon:`アイコン付き`,withUnit:`単位付き`,withButton:`ボタン付き`,passwordField:`パスワード`,emailWrong:`tanaka@`,mail:`name@example.jp`,number:`会議番号`,sizesNote:`高さは 40、36、32、28 px。角の丸みも高さとともに小さくなります。`,scene:`議題を続けて追加する`,sizes:`サイズ`,meeting:`会議名`,review:`四半期の振り返り`,enterName:`会議名を入力`,invalid:`エラー`,readOnly:`読み取り専用`,disabled:`無効`,email:`メールアドレス`,room:`会議室`,room2:`第2会議室`,budget:`予算`,tax:`税込`,password:`パスワード`,hide:`隠す`,show:`表示する`,invite:`招待リンク`,copy:`コピー`,sceneNote:`Enter で追加します。変換を確定する Enter では追加されません。`,lastTime:`前回の宿題の確認`,nextTerm:`来期の体制について`,addAgenda:`議題を追加`,add:`追加`},zh:{basic:`基本用法`,withIcon:`带图标`,withUnit:`带单位`,withButton:`带按钮`,passwordField:`密码`,emailWrong:`chen@`,mail:`name@example.cn`,number:`会议号`,sizesNote:`高度依次为 40、36、32、28 px，圆角随高度一起变小。`,scene:`连续添加议题`,sizes:`尺寸`,meeting:`会议名称`,review:`季度回顾`,enterName:`输入会议名称`,invalid:`出错`,readOnly:`只读`,disabled:`禁用`,email:`邮箱地址`,room:`会议室`,room2:`第二会议室`,budget:`预算`,tax:`含税`,password:`密码`,hide:`隐藏`,show:`显示`,invite:`邀请链接`,copy:`复制`,sceneNote:`按 Enter 添加；输入法上屏时的 Enter 不会触发。`,lastTime:`确认上次的待办`,nextTerm:`下一季度的分工`,addAgenda:`添加议题`,add:`添加`},en:{basic:`Basic`,withIcon:`With an icon`,withUnit:`With a unit`,withButton:`With a button`,passwordField:`Password`,emailWrong:`james@`,mail:`name@example.com`,number:`Meeting number`,sizesNote:`40, 36, 32 and 28 px high. The corner gets smaller with the height.`,scene:`Adding to an agenda`,sizes:`Sizes`,meeting:`Meeting name`,review:`Quarterly review`,enterName:`Name the meeting`,invalid:`Invalid`,readOnly:`Read-only`,disabled:`Disabled`,email:`Email address`,room:`Room`,room2:`Room 2`,budget:`Budget`,tax:`incl. tax`,password:`Password`,hide:`Hide`,show:`Show`,invite:`Invite link`,copy:`Copy`,sceneNote:`Enter adds the item. The Enter that confirms an input method does not.`,lastTime:`Follow-ups from last time`,nextTerm:`Who does what next quarter`,addAgenda:`Add an item`,add:`Add`}});function w(){let e=f(C);return(0,x.jsx)(p,{"aria-label":e.meeting,placeholder:e.enterName,style:{width:280}})}function T(){let t=f(C);return(0,x.jsx)(p,{type:`email`,"aria-label":t.email,placeholder:t.mail,leading:(0,x.jsx)(m,{icon:e}),style:{width:280}})}function E(){let e=f(C);return(0,x.jsx)(p,{inputMode:`numeric`,"aria-label":e.budget,defaultValue:`1,280,000`,leading:`¥`,trailing:e.tax,inputClassName:`ui-tabular`,style:{width:280}})}function D(){let e=f(C),i=`https://meet.example.com/r/4821-7703`;return(0,x.jsx)(p,{readOnly:!0,"aria-label":e.invite,value:i,leading:(0,x.jsx)(m,{icon:r}),trailing:(0,x.jsx)(n,{label:e.copy,tone:`plain`,size:`compact`,onClick:()=>void navigator.clipboard.writeText(i),children:(0,x.jsx)(m,{icon:t})}),style:{width:360}})}function O(){let e=f(C),[t,r]=(0,b.useState)(!1);return(0,x.jsx)(p,{type:t?`text`:`password`,"aria-label":e.password,defaultValue:`asagao-2048`,trailing:(0,x.jsx)(n,{label:t?e.hide:e.show,tone:`plain`,size:`compact`,onClick:()=>r(!t),children:(0,x.jsx)(m,{icon:t?_:y})}),style:{width:280}})}function k(){let e=f(C);return(0,x.jsx)(p,{"aria-invalid":!0,"aria-label":e.email,defaultValue:e.emailWrong,style:{width:280}})}function A(){let e=f(C);return(0,x.jsx)(p,{readOnly:!0,"aria-label":e.number,defaultValue:`4821-7703`,style:{width:280}})}function j(){let e=f(C);return(0,x.jsx)(p,{disabled:!0,"aria-label":e.room,defaultValue:e.room2,style:{width:280}})}function M(){let e=f(C);return(0,x.jsxs)(d,{by:`size`,wide:!0,children:[(0,x.jsx)(p,{size:`large`,"aria-label":e.meeting,defaultValue:e.review}),(0,x.jsx)(p,{size:`regular`,"aria-label":e.meeting,defaultValue:e.review}),(0,x.jsx)(p,{size:`small`,"aria-label":e.meeting,defaultValue:e.review}),(0,x.jsx)(p,{size:`compact`,"aria-label":e.meeting,defaultValue:e.review})]})}function N(){let e=f(C),[t,r]=(0,b.useState)([e.lastTime,e.nextTerm]),[i,a]=(0,b.useState)(``),o=()=>{i.trim()!==``&&(r([...t,i.trim()]),a(``))};return(0,x.jsxs)(`div`,{style:{width:360},children:[(0,x.jsx)(`ul`,{style:{margin:`0 0 var(--space-6)`,paddingInlineStart:`1.4em`},children:t.map((e,t)=>(0,x.jsx)(`li`,{children:e},t))}),(0,x.jsx)(p,{"aria-label":e.addAgenda,placeholder:e.addAgenda,value:i,onValueChange:a,onEnter:o,trailing:(0,x.jsx)(n,{label:e.add,tone:`plain`,size:`compact`,disabled:i.trim()===``,onClick:o,children:(0,x.jsx)(m,{icon:h})})})]})}function P(){let e=f(C);return(0,x.jsxs)(u,{children:[(0,x.jsx)(c,{id:`basic`,code:{ja:`import { Input } from "./ui/input";

export function Basic() {
  return (
    <Input
      aria-label="会議名"
      placeholder="会議名を入力"
      style={{ width: 280 }}
    />
  );
}`,zh:`import { Input } from "./ui/input";

export function Basic() {
  return (
    <Input
      aria-label="会议名称"
      placeholder="输入会议名称"
      style={{ width: 280 }}
    />
  );
}`,en:`import { Input } from "./ui/input";

export function Basic() {
  return (
    <Input
      aria-label="Meeting name"
      placeholder="Name the meeting"
      style={{ width: 280 }}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.basic,of:w}),(0,x.jsx)(c,{id:`with-icon`,code:{ja:`import { AtSign } from "lucide-react";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";

export function WithIcon() {
  return (
    <Input
      type="email"
      aria-label="メールアドレス"
      placeholder="name@example.jp"
      leading={<Icon icon={AtSign} />}
      style={{ width: 280 }}
    />
  );
}`,zh:`import { AtSign } from "lucide-react";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";

export function WithIcon() {
  return (
    <Input
      type="email"
      aria-label="邮箱地址"
      placeholder="name@example.cn"
      leading={<Icon icon={AtSign} />}
      style={{ width: 280 }}
    />
  );
}`,en:`import { AtSign } from "lucide-react";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";

export function WithIcon() {
  return (
    <Input
      type="email"
      aria-label="Email address"
      placeholder="name@example.com"
      leading={<Icon icon={AtSign} />}
      style={{ width: 280 }}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.withIcon,of:T}),(0,x.jsx)(c,{id:`with-unit`,code:{ja:`import { Input } from "./ui/input";

export function WithUnit() {
  return (
    <Input
      inputMode="numeric"
      aria-label="予算"
      defaultValue="1,280,000"
      leading="¥"
      trailing="税込"
      inputClassName="ui-tabular"
      style={{ width: 280 }}
    />
  );
}`,zh:`import { Input } from "./ui/input";

export function WithUnit() {
  return (
    <Input
      inputMode="numeric"
      aria-label="预算"
      defaultValue="1,280,000"
      leading="¥"
      trailing="含税"
      inputClassName="ui-tabular"
      style={{ width: 280 }}
    />
  );
}`,en:`import { Input } from "./ui/input";

export function WithUnit() {
  return (
    <Input
      inputMode="numeric"
      aria-label="Budget"
      defaultValue="1,280,000"
      leading="¥"
      trailing="incl. tax"
      inputClassName="ui-tabular"
      style={{ width: 280 }}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.withUnit,of:E}),(0,x.jsx)(c,{id:`with-button`,code:{ja:`import { Copy, Link } from "lucide-react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";

export function WithButton() {
  const link = "https://meet.example.com/r/4821-7703";
  return (
    <Input
      readOnly
      aria-label="招待リンク"
      value={link}
      leading={<Icon icon={Link} />}
      trailing={
        <IconButton
          label="コピー"
          tone="plain"
          size="compact"
          onClick={() => void navigator.clipboard.writeText(link)}
        >
          <Icon icon={Copy} />
        </IconButton>
      }
      style={{ width: 360 }}
    />
  );
}`,zh:`import { Copy, Link } from "lucide-react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";

export function WithButton() {
  const link = "https://meet.example.com/r/4821-7703";
  return (
    <Input
      readOnly
      aria-label="邀请链接"
      value={link}
      leading={<Icon icon={Link} />}
      trailing={
        <IconButton
          label="复制"
          tone="plain"
          size="compact"
          onClick={() => void navigator.clipboard.writeText(link)}
        >
          <Icon icon={Copy} />
        </IconButton>
      }
      style={{ width: 360 }}
    />
  );
}`,en:`import { Copy, Link } from "lucide-react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";

export function WithButton() {
  const link = "https://meet.example.com/r/4821-7703";
  return (
    <Input
      readOnly
      aria-label="Invite link"
      value={link}
      leading={<Icon icon={Link} />}
      trailing={
        <IconButton
          label="Copy"
          tone="plain"
          size="compact"
          onClick={() => void navigator.clipboard.writeText(link)}
        >
          <Icon icon={Copy} />
        </IconButton>
      }
      style={{ width: 360 }}
    />
  );
}`},needs:{parts:[`button`],packages:[]},title:e.withButton,of:D}),(0,x.jsx)(c,{id:`password`,code:{ja:`import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";

export function Password() {
  const [shown, setShown] = useState(false);
  return (
    <Input
      type={shown ? "text" : "password"}
      aria-label="パスワード"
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
      style={{ width: 280 }}
    />
  );
}`,zh:`import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";

export function Password() {
  const [shown, setShown] = useState(false);
  return (
    <Input
      type={shown ? "text" : "password"}
      aria-label="密码"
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
      style={{ width: 280 }}
    />
  );
}`,en:`import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";

export function Password() {
  const [shown, setShown] = useState(false);
  return (
    <Input
      type={shown ? "text" : "password"}
      aria-label="Password"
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
      style={{ width: 280 }}
    />
  );
}`},needs:{parts:[`button`],packages:[]},title:e.passwordField,of:O}),(0,x.jsx)(c,{id:`invalid`,code:{ja:`import { Input } from "./ui/input";

export function Invalid() {
  return (
    <Input
      aria-invalid
      aria-label="メールアドレス"
      defaultValue="tanaka@"
      style={{ width: 280 }}
    />
  );
}`,zh:`import { Input } from "./ui/input";

export function Invalid() {
  return (
    <Input
      aria-invalid
      aria-label="邮箱地址"
      defaultValue="chen@"
      style={{ width: 280 }}
    />
  );
}`,en:`import { Input } from "./ui/input";

export function Invalid() {
  return (
    <Input
      aria-invalid
      aria-label="Email address"
      defaultValue="james@"
      style={{ width: 280 }}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.invalid,of:k}),(0,x.jsx)(c,{id:`read-only`,code:{ja:`import { Input } from "./ui/input";

export function ReadOnly() {
  return (
    <Input
      readOnly
      aria-label="会議番号"
      defaultValue="4821-7703"
      style={{ width: 280 }}
    />
  );
}`,zh:`import { Input } from "./ui/input";

export function ReadOnly() {
  return (
    <Input
      readOnly
      aria-label="会议号"
      defaultValue="4821-7703"
      style={{ width: 280 }}
    />
  );
}`,en:`import { Input } from "./ui/input";

export function ReadOnly() {
  return (
    <Input
      readOnly
      aria-label="Meeting number"
      defaultValue="4821-7703"
      style={{ width: 280 }}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.readOnly,of:A}),(0,x.jsx)(c,{id:`disabled`,code:{ja:`import { Input } from "./ui/input";

export function Disabled() {
  return (
    <Input
      disabled
      aria-label="会議室"
      defaultValue="第2会議室"
      style={{ width: 280 }}
    />
  );
}`,zh:`import { Input } from "./ui/input";

export function Disabled() {
  return (
    <Input
      disabled
      aria-label="会议室"
      defaultValue="第二会议室"
      style={{ width: 280 }}
    />
  );
}`,en:`import { Input } from "./ui/input";

export function Disabled() {
  return (
    <Input
      disabled
      aria-label="Room"
      defaultValue="Room 2"
      style={{ width: 280 }}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.disabled,of:j}),(0,x.jsx)(c,{id:`sizes`,code:{ja:`import { Input } from "./ui/input";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Input size="large" aria-label="会議名" defaultValue="四半期の振り返り" />
      <Input
        size="regular"
        aria-label="会議名"
        defaultValue="四半期の振り返り"
      />
      <Input size="small" aria-label="会議名" defaultValue="四半期の振り返り" />
      <Input
        size="compact"
        aria-label="会議名"
        defaultValue="四半期の振り返り"
      />
    </div>
  );
}`,zh:`import { Input } from "./ui/input";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Input size="large" aria-label="会议名称" defaultValue="季度回顾" />
      <Input size="regular" aria-label="会议名称" defaultValue="季度回顾" />
      <Input size="small" aria-label="会议名称" defaultValue="季度回顾" />
      <Input size="compact" aria-label="会议名称" defaultValue="季度回顾" />
    </div>
  );
}`,en:`import { Input } from "./ui/input";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Input
        size="large"
        aria-label="Meeting name"
        defaultValue="Quarterly review"
      />
      <Input
        size="regular"
        aria-label="Meeting name"
        defaultValue="Quarterly review"
      />
      <Input
        size="small"
        aria-label="Meeting name"
        defaultValue="Quarterly review"
      />
      <Input
        size="compact"
        aria-label="Meeting name"
        defaultValue="Quarterly review"
      />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.sizes,note:e.sizesNote,of:M}),(0,x.jsx)(c,{id:`agenda`,code:{ja:`import { Plus } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";

export function Agenda() {
  const [items, setItems] = useState([
    "前回の宿題の確認",
    "来期の体制について",
  ]);
  const [text, setText] = useState("");
  const add = () => {
    if (text.trim() === "") return;
    setItems([...items, text.trim()]);
    setText("");
  };
  return (
    <div style={{ width: 360 }}>
      <ul style={{ margin: "0 0 var(--space-6)", paddingInlineStart: "1.4em" }}>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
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
    </div>
  );
}`,zh:`import { Plus } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";

export function Agenda() {
  const [items, setItems] = useState(["确认上次的待办", "下一季度的分工"]);
  const [text, setText] = useState("");
  const add = () => {
    if (text.trim() === "") return;
    setItems([...items, text.trim()]);
    setText("");
  };
  return (
    <div style={{ width: 360 }}>
      <ul style={{ margin: "0 0 var(--space-6)", paddingInlineStart: "1.4em" }}>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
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
    </div>
  );
}`,en:`import { Plus } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";

export function Agenda() {
  const [items, setItems] = useState([
    "Follow-ups from last time",
    "Who does what next quarter",
  ]);
  const [text, setText] = useState("");
  const add = () => {
    if (text.trim() === "") return;
    setItems([...items, text.trim()]);
    setText("");
  };
  return (
    <div style={{ width: 360 }}>
      <ul style={{ margin: "0 0 var(--space-6)", paddingInlineStart: "1.4em" }}>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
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
    </div>
  );
}`},needs:{parts:[`button`],packages:[]},title:e.scene,note:e.sceneNote,of:N})]})}export{P as default,S as meta};