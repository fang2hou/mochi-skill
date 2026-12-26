import{Ls as e,Oc as t,Yc as n,ai as r,cl as i,g as a,gl as o,h as s,hl as c,pl as l,si as u,tl as d}from"./index-CP-9kgOF.js";import{t as f}from"./letter-b-CW4FPeW5.js";import{t as p}from"./italic-BCiNW85I.js";import{t as m}from"./list-D8Xbra6k.js";import{n as h,t as g}from"./undo-2-DnioNz_k.js";import{t as _}from"./strikethrough-B4jIWa68.js";import{a as v,i as y,n as b,o as x,r as S,s as C,t as w}from"./toolbar-CGFuh5S6.js";var T={name:`text-align-center`,size:24,node:[[`path`,{d:`M21 5H3`,key:`1fi0y6`}],[`path`,{d:`M17 12H7`,key:`16if0g`}],[`path`,{d:`M19 19H5`,key:`vjpgq2`}]],aliases:[`align-center`]};T.node;var E=l(T),D={name:`text-align-end`,size:24,node:[[`path`,{d:`M21 5H3`,key:`1fi0y6`}],[`path`,{d:`M21 12H9`,key:`dn1m92`}],[`path`,{d:`M21 19H7`,key:`4cu937`}]],aliases:[`align-right`]};D.node;var O=l(D),k={name:`text-align-start`,size:24,node:[[`path`,{d:`M21 5H3`,key:`1fi0y6`}],[`path`,{d:`M15 12H3`,key:`6jk70r`}],[`path`,{d:`M17 19H3`,key:`z6ezky`}]],aliases:[`text`,`align-left`]};k.node;var A=l(k),j=o(c(),1),M=t(),N={title:{ja:`ツールバー`,zh:`工具栏`,en:`Toolbar`},group:`layout`,order:7},P=r({ja:{basic:`基本`,pressed:`オンとオフ`,disabled:`無効`,editor:`編集画面`,editorNote:`Tab で止まるのは一度だけで、道具のあいだは矢印キーで移ります。`,withInput:`入力欄とリンク`,vertical:`縦向き`,format:`書式`,undo:`元に戻す`,redo:`やり直す`,heading:`見出し2`,bold:`太字`,italic:`斜体`,strike:`取り消し線`,link:`リンク`,bullets:`箇条書き`,documents:`文書`,search:`文書を検索`,guide:`使い方`,layout:`配置`,left:`左揃え`,center:`中央揃え`,right:`右揃え`},zh:{basic:`基本用法`,pressed:`开与关`,disabled:`禁用`,editor:`编辑器`,editorNote:`Tab 只停一次，方向键在工具之间移动。`,withInput:`输入框与链接`,vertical:`纵向`,format:`格式`,undo:`撤销`,redo:`重做`,heading:`标题 2`,bold:`粗体`,italic:`斜体`,strike:`删除线`,link:`链接`,bullets:`项目符号`,documents:`文档`,search:`搜索文档`,guide:`使用说明`,layout:`对齐方式`,left:`左对齐`,center:`居中`,right:`右对齐`},en:{basic:`Basic`,pressed:`On and off`,disabled:`Disabled`,editor:`An editor`,editorNote:`Tab stops here once; the arrow keys move between the tools.`,withInput:`Input and link`,vertical:`Upright`,format:`Formatting`,undo:`Undo`,redo:`Redo`,heading:`Heading 2`,bold:`Bold`,italic:`Italic`,strike:`Strikethrough`,link:`Link`,bullets:`Bulleted list`,documents:`Documents`,search:`Search documents`,guide:`Guide`,layout:`Alignment`,left:`Align left`,center:`Centre`,right:`Align right`}});function F(){let e=u(P);return(0,M.jsxs)(w,{"aria-label":e.format,children:[(0,M.jsx)(y,{icon:g,label:e.undo}),(0,M.jsx)(y,{icon:h,label:e.redo}),(0,M.jsx)(C,{}),(0,M.jsx)(b,{children:e.heading})]})}function I(){let e=u(P),[t,n]=(0,j.useState)(!0),[r,i]=(0,j.useState)(!1);return(0,M.jsxs)(w,{"aria-label":e.format,children:[(0,M.jsx)(y,{icon:f,label:e.bold,pressed:t,onClick:()=>n(!t)}),(0,M.jsx)(y,{icon:p,label:e.italic,pressed:r,onClick:()=>i(!r)})]})}function L(){let e=u(P);return(0,M.jsxs)(w,{"aria-label":e.format,children:[(0,M.jsx)(y,{icon:g,label:e.undo}),(0,M.jsx)(y,{icon:h,label:e.redo,disabled:!0})]})}function R(){let t=u(P);return(0,M.jsxs)(w,{"aria-label":t.documents,style:{width:420},children:[(0,M.jsx)(`span`,{style:{display:`flex`,marginInline:`var(--space-4) var(--space-2)`,color:`var(--color-text-3)`},children:(0,M.jsx)(e,{icon:n})}),(0,M.jsx)(v,{"aria-label":t.search,placeholder:t.search}),(0,M.jsx)(C,{}),(0,M.jsx)(x,{href:`#toolbar`,children:t.guide})]})}function z(){let e=u(P),[t,n]=(0,j.useState)(`left`);return(0,M.jsxs)(w,{"aria-label":e.layout,orientation:`vertical`,children:[(0,M.jsx)(y,{icon:A,label:e.left,pressed:t===`left`,onClick:()=>n(`left`)}),(0,M.jsx)(y,{icon:E,label:e.center,pressed:t===`center`,onClick:()=>n(`center`)}),(0,M.jsx)(y,{icon:O,label:e.right,pressed:t===`right`,onClick:()=>n(`right`)}),(0,M.jsx)(C,{}),(0,M.jsx)(y,{icon:d,label:e.link})]})}function B(){let t=u(P),[n,r]=(0,j.useState)(!0),[a,o]=(0,j.useState)(!1),[s,c]=(0,j.useState)(!1);return(0,M.jsxs)(w,{"aria-label":t.format,children:[(0,M.jsxs)(S,{children:[(0,M.jsx)(y,{icon:g,label:t.undo}),(0,M.jsx)(y,{icon:h,label:t.redo,disabled:!0})]}),(0,M.jsx)(C,{}),(0,M.jsx)(b,{trailing:(0,M.jsx)(e,{icon:i}),children:t.heading}),(0,M.jsx)(C,{}),(0,M.jsxs)(S,{children:[(0,M.jsx)(y,{icon:f,label:t.bold,pressed:n,onClick:()=>r(!n)}),(0,M.jsx)(y,{icon:p,label:t.italic,pressed:a,onClick:()=>o(!a)}),(0,M.jsx)(y,{icon:_,label:t.strike,pressed:s,onClick:()=>c(!s)})]}),(0,M.jsx)(C,{}),(0,M.jsxs)(S,{children:[(0,M.jsx)(y,{icon:d,label:t.link}),(0,M.jsx)(y,{icon:m,label:t.bullets})]})]})}function V(){let e=u(P);return(0,M.jsxs)(a,{children:[(0,M.jsx)(s,{id:`basic`,code:{ja:`import { Redo2, Undo2 } from "lucide-react";
import {
  Toolbar,
  ToolbarButton,
  ToolbarIconButton,
  ToolbarSeparator,
} from "./ui/toolbar";

export function Basic() {
  return (
    <Toolbar aria-label="書式">
      <ToolbarIconButton icon={Undo2} label="元に戻す" />
      <ToolbarIconButton icon={Redo2} label="やり直す" />
      <ToolbarSeparator />
      <ToolbarButton>見出し2</ToolbarButton>
    </Toolbar>
  );
}`,zh:`import { Redo2, Undo2 } from "lucide-react";
import {
  Toolbar,
  ToolbarButton,
  ToolbarIconButton,
  ToolbarSeparator,
} from "./ui/toolbar";

export function Basic() {
  return (
    <Toolbar aria-label="格式">
      <ToolbarIconButton icon={Undo2} label="撤销" />
      <ToolbarIconButton icon={Redo2} label="重做" />
      <ToolbarSeparator />
      <ToolbarButton>标题 2</ToolbarButton>
    </Toolbar>
  );
}`,en:`import { Redo2, Undo2 } from "lucide-react";
import {
  Toolbar,
  ToolbarButton,
  ToolbarIconButton,
  ToolbarSeparator,
} from "./ui/toolbar";

export function Basic() {
  return (
    <Toolbar aria-label="Formatting">
      <ToolbarIconButton icon={Undo2} label="Undo" />
      <ToolbarIconButton icon={Redo2} label="Redo" />
      <ToolbarSeparator />
      <ToolbarButton>Heading 2</ToolbarButton>
    </Toolbar>
  );
}`},needs:{parts:[],packages:[]},title:e.basic,of:F}),(0,M.jsx)(s,{id:`pressed`,code:{ja:`import { Bold, Italic } from "lucide-react";
import { useState } from "react";
import { Toolbar, ToolbarIconButton } from "./ui/toolbar";

export function Pressed() {
  const [bold, setBold] = useState(true);
  const [italic, setItalic] = useState(false);
  return (
    <Toolbar aria-label="書式">
      <ToolbarIconButton
        icon={Bold}
        label="太字"
        pressed={bold}
        onClick={() => setBold(!bold)}
      />
      <ToolbarIconButton
        icon={Italic}
        label="斜体"
        pressed={italic}
        onClick={() => setItalic(!italic)}
      />
    </Toolbar>
  );
}`,zh:`import { Bold, Italic } from "lucide-react";
import { useState } from "react";
import { Toolbar, ToolbarIconButton } from "./ui/toolbar";

export function Pressed() {
  const [bold, setBold] = useState(true);
  const [italic, setItalic] = useState(false);
  return (
    <Toolbar aria-label="格式">
      <ToolbarIconButton
        icon={Bold}
        label="粗体"
        pressed={bold}
        onClick={() => setBold(!bold)}
      />
      <ToolbarIconButton
        icon={Italic}
        label="斜体"
        pressed={italic}
        onClick={() => setItalic(!italic)}
      />
    </Toolbar>
  );
}`,en:`import { Bold, Italic } from "lucide-react";
import { useState } from "react";
import { Toolbar, ToolbarIconButton } from "./ui/toolbar";

export function Pressed() {
  const [bold, setBold] = useState(true);
  const [italic, setItalic] = useState(false);
  return (
    <Toolbar aria-label="Formatting">
      <ToolbarIconButton
        icon={Bold}
        label="Bold"
        pressed={bold}
        onClick={() => setBold(!bold)}
      />
      <ToolbarIconButton
        icon={Italic}
        label="Italic"
        pressed={italic}
        onClick={() => setItalic(!italic)}
      />
    </Toolbar>
  );
}`},needs:{parts:[],packages:[]},title:e.pressed,of:I}),(0,M.jsx)(s,{id:`disabled`,code:{ja:`import { Redo2, Undo2 } from "lucide-react";
import { Toolbar, ToolbarIconButton } from "./ui/toolbar";

export function Disabled() {
  return (
    <Toolbar aria-label="書式">
      <ToolbarIconButton icon={Undo2} label="元に戻す" />
      <ToolbarIconButton icon={Redo2} label="やり直す" disabled />
    </Toolbar>
  );
}`,zh:`import { Redo2, Undo2 } from "lucide-react";
import { Toolbar, ToolbarIconButton } from "./ui/toolbar";

export function Disabled() {
  return (
    <Toolbar aria-label="格式">
      <ToolbarIconButton icon={Undo2} label="撤销" />
      <ToolbarIconButton icon={Redo2} label="重做" disabled />
    </Toolbar>
  );
}`,en:`import { Redo2, Undo2 } from "lucide-react";
import { Toolbar, ToolbarIconButton } from "./ui/toolbar";

export function Disabled() {
  return (
    <Toolbar aria-label="Formatting">
      <ToolbarIconButton icon={Undo2} label="Undo" />
      <ToolbarIconButton icon={Redo2} label="Redo" disabled />
    </Toolbar>
  );
}`},needs:{parts:[],packages:[]},title:e.disabled,of:L}),(0,M.jsx)(s,{id:`with-input`,code:{ja:`import { Search } from "lucide-react";
import { Icon } from "./ui/icon";
import {
  Toolbar,
  ToolbarInput,
  ToolbarLink,
  ToolbarSeparator,
} from "./ui/toolbar";

export function WithInput() {
  return (
    <Toolbar aria-label="文書" style={{ width: 420 }}>
      <span
        style={{
          display: "flex",
          marginInline: "var(--space-4) var(--space-2)",
          color: "var(--color-text-3)",
        }}
      >
        <Icon icon={Search} />
      </span>
      <ToolbarInput aria-label="文書を検索" placeholder="文書を検索" />
      <ToolbarSeparator />
      <ToolbarLink href="#toolbar">使い方</ToolbarLink>
    </Toolbar>
  );
}`,zh:`import { Search } from "lucide-react";
import { Icon } from "./ui/icon";
import {
  Toolbar,
  ToolbarInput,
  ToolbarLink,
  ToolbarSeparator,
} from "./ui/toolbar";

export function WithInput() {
  return (
    <Toolbar aria-label="文档" style={{ width: 420 }}>
      <span
        style={{
          display: "flex",
          marginInline: "var(--space-4) var(--space-2)",
          color: "var(--color-text-3)",
        }}
      >
        <Icon icon={Search} />
      </span>
      <ToolbarInput aria-label="搜索文档" placeholder="搜索文档" />
      <ToolbarSeparator />
      <ToolbarLink href="#toolbar">使用说明</ToolbarLink>
    </Toolbar>
  );
}`,en:`import { Search } from "lucide-react";
import { Icon } from "./ui/icon";
import {
  Toolbar,
  ToolbarInput,
  ToolbarLink,
  ToolbarSeparator,
} from "./ui/toolbar";

export function WithInput() {
  return (
    <Toolbar aria-label="Documents" style={{ width: 420 }}>
      <span
        style={{
          display: "flex",
          marginInline: "var(--space-4) var(--space-2)",
          color: "var(--color-text-3)",
        }}
      >
        <Icon icon={Search} />
      </span>
      <ToolbarInput
        aria-label="Search documents"
        placeholder="Search documents"
      />
      <ToolbarSeparator />
      <ToolbarLink href="#toolbar">Guide</ToolbarLink>
    </Toolbar>
  );
}`},needs:{parts:[],packages:[]},title:e.withInput,of:R}),(0,M.jsx)(s,{id:`upright`,code:{ja:`import { AlignCenter, AlignLeft, AlignRight, Link } from "lucide-react";
import { useState } from "react";
import { Toolbar, ToolbarIconButton, ToolbarSeparator } from "./ui/toolbar";

export function Upright() {
  const [alignment, setAlignment] = useState("left");
  return (
    <Toolbar aria-label="配置" orientation="vertical">
      <ToolbarIconButton
        icon={AlignLeft}
        label="左揃え"
        pressed={alignment === "left"}
        onClick={() => setAlignment("left")}
      />
      <ToolbarIconButton
        icon={AlignCenter}
        label="中央揃え"
        pressed={alignment === "center"}
        onClick={() => setAlignment("center")}
      />
      <ToolbarIconButton
        icon={AlignRight}
        label="右揃え"
        pressed={alignment === "right"}
        onClick={() => setAlignment("right")}
      />
      <ToolbarSeparator />
      <ToolbarIconButton icon={Link} label="リンク" />
    </Toolbar>
  );
}`,zh:`import { AlignCenter, AlignLeft, AlignRight, Link } from "lucide-react";
import { useState } from "react";
import { Toolbar, ToolbarIconButton, ToolbarSeparator } from "./ui/toolbar";

export function Upright() {
  const [alignment, setAlignment] = useState("left");
  return (
    <Toolbar aria-label="对齐方式" orientation="vertical">
      <ToolbarIconButton
        icon={AlignLeft}
        label="左对齐"
        pressed={alignment === "left"}
        onClick={() => setAlignment("left")}
      />
      <ToolbarIconButton
        icon={AlignCenter}
        label="居中"
        pressed={alignment === "center"}
        onClick={() => setAlignment("center")}
      />
      <ToolbarIconButton
        icon={AlignRight}
        label="右对齐"
        pressed={alignment === "right"}
        onClick={() => setAlignment("right")}
      />
      <ToolbarSeparator />
      <ToolbarIconButton icon={Link} label="链接" />
    </Toolbar>
  );
}`,en:`import { AlignCenter, AlignLeft, AlignRight, Link } from "lucide-react";
import { useState } from "react";
import { Toolbar, ToolbarIconButton, ToolbarSeparator } from "./ui/toolbar";

export function Upright() {
  const [alignment, setAlignment] = useState("left");
  return (
    <Toolbar aria-label="Alignment" orientation="vertical">
      <ToolbarIconButton
        icon={AlignLeft}
        label="Align left"
        pressed={alignment === "left"}
        onClick={() => setAlignment("left")}
      />
      <ToolbarIconButton
        icon={AlignCenter}
        label="Centre"
        pressed={alignment === "center"}
        onClick={() => setAlignment("center")}
      />
      <ToolbarIconButton
        icon={AlignRight}
        label="Align right"
        pressed={alignment === "right"}
        onClick={() => setAlignment("right")}
      />
      <ToolbarSeparator />
      <ToolbarIconButton icon={Link} label="Link" />
    </Toolbar>
  );
}`},needs:{parts:[],packages:[]},title:e.vertical,of:z}),(0,M.jsx)(s,{id:`editor`,code:{ja:`import {
  Bold,
  ChevronDown,
  Italic,
  Link,
  List as ListIcon,
  Redo2,
  Strikethrough,
  Undo2,
} from "lucide-react";
import { useState } from "react";
import { Icon } from "./ui/icon";
import {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarIconButton,
  ToolbarSeparator,
} from "./ui/toolbar";

export function Editor() {
  const [bold, setBold] = useState(true);
  const [italic, setItalic] = useState(false);
  const [struck, setStruck] = useState(false);
  return (
    <Toolbar aria-label="書式">
      <ToolbarGroup>
        <ToolbarIconButton icon={Undo2} label="元に戻す" />
        <ToolbarIconButton icon={Redo2} label="やり直す" disabled />
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarButton trailing={<Icon icon={ChevronDown} />}>
        見出し2
      </ToolbarButton>
      <ToolbarSeparator />
      <ToolbarGroup>
        <ToolbarIconButton
          icon={Bold}
          label="太字"
          pressed={bold}
          onClick={() => setBold(!bold)}
        />
        <ToolbarIconButton
          icon={Italic}
          label="斜体"
          pressed={italic}
          onClick={() => setItalic(!italic)}
        />
        <ToolbarIconButton
          icon={Strikethrough}
          label="取り消し線"
          pressed={struck}
          onClick={() => setStruck(!struck)}
        />
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarGroup>
        <ToolbarIconButton icon={Link} label="リンク" />
        <ToolbarIconButton icon={ListIcon} label="箇条書き" />
      </ToolbarGroup>
    </Toolbar>
  );
}`,zh:`import {
  Bold,
  ChevronDown,
  Italic,
  Link,
  List as ListIcon,
  Redo2,
  Strikethrough,
  Undo2,
} from "lucide-react";
import { useState } from "react";
import { Icon } from "./ui/icon";
import {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarIconButton,
  ToolbarSeparator,
} from "./ui/toolbar";

export function Editor() {
  const [bold, setBold] = useState(true);
  const [italic, setItalic] = useState(false);
  const [struck, setStruck] = useState(false);
  return (
    <Toolbar aria-label="格式">
      <ToolbarGroup>
        <ToolbarIconButton icon={Undo2} label="撤销" />
        <ToolbarIconButton icon={Redo2} label="重做" disabled />
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarButton trailing={<Icon icon={ChevronDown} />}>
        标题 2
      </ToolbarButton>
      <ToolbarSeparator />
      <ToolbarGroup>
        <ToolbarIconButton
          icon={Bold}
          label="粗体"
          pressed={bold}
          onClick={() => setBold(!bold)}
        />
        <ToolbarIconButton
          icon={Italic}
          label="斜体"
          pressed={italic}
          onClick={() => setItalic(!italic)}
        />
        <ToolbarIconButton
          icon={Strikethrough}
          label="删除线"
          pressed={struck}
          onClick={() => setStruck(!struck)}
        />
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarGroup>
        <ToolbarIconButton icon={Link} label="链接" />
        <ToolbarIconButton icon={ListIcon} label="项目符号" />
      </ToolbarGroup>
    </Toolbar>
  );
}`,en:`import {
  Bold,
  ChevronDown,
  Italic,
  Link,
  List as ListIcon,
  Redo2,
  Strikethrough,
  Undo2,
} from "lucide-react";
import { useState } from "react";
import { Icon } from "./ui/icon";
import {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarIconButton,
  ToolbarSeparator,
} from "./ui/toolbar";

export function Editor() {
  const [bold, setBold] = useState(true);
  const [italic, setItalic] = useState(false);
  const [struck, setStruck] = useState(false);
  return (
    <Toolbar aria-label="Formatting">
      <ToolbarGroup>
        <ToolbarIconButton icon={Undo2} label="Undo" />
        <ToolbarIconButton icon={Redo2} label="Redo" disabled />
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarButton trailing={<Icon icon={ChevronDown} />}>
        Heading 2
      </ToolbarButton>
      <ToolbarSeparator />
      <ToolbarGroup>
        <ToolbarIconButton
          icon={Bold}
          label="Bold"
          pressed={bold}
          onClick={() => setBold(!bold)}
        />
        <ToolbarIconButton
          icon={Italic}
          label="Italic"
          pressed={italic}
          onClick={() => setItalic(!italic)}
        />
        <ToolbarIconButton
          icon={Strikethrough}
          label="Strikethrough"
          pressed={struck}
          onClick={() => setStruck(!struck)}
        />
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarGroup>
        <ToolbarIconButton icon={Link} label="Link" />
        <ToolbarIconButton icon={ListIcon} label="Bulleted list" />
      </ToolbarGroup>
    </Toolbar>
  );
}`},needs:{parts:[],packages:[]},title:e.editor,note:e.editorNote,of:B})]})}export{V as default,N as meta};