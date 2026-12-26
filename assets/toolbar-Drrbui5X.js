import{$c as e,Bs as t,Ha as n,Hs as r,Ic as i,Jc as a,Ma as o,Rn as s,Ts as c,Vc as l,Vs as u,_c as d,bc as f,fi as p,g as m,gc as h,h as g,lo as _,nl as v,tl as y,ui as ee,uo as b,wc as x,zs as S}from"./index-C6A6cMvc.js";import{t as C}from"./letter-b-nkT0OTEF.js";import{t as w}from"./italic-CyBgkmmB.js";import{t as T}from"./list-YKnK6Hx8.js";import{n as E,t as D}from"./undo-2-CgJHDID2.js";import{t as O}from"./strikethrough-efpSfJZb.js";import{n as k,t as A}from"./ToolbarGroupContext-D-nPc10G.js";var j={name:`text-align-center`,size:24,node:[[`path`,{d:`M21 5H3`,key:`1fi0y6`}],[`path`,{d:`M17 12H7`,key:`16if0g`}],[`path`,{d:`M19 19H5`,key:`vjpgq2`}]],aliases:[`align-center`]};j.node;var M=e(j),N={name:`text-align-end`,size:24,node:[[`path`,{d:`M21 5H3`,key:`1fi0y6`}],[`path`,{d:`M21 12H9`,key:`dn1m92`}],[`path`,{d:`M21 19H7`,key:`4cu937`}]],aliases:[`align-right`]};N.node;var P=e(N),F={name:`text-align-start`,size:24,node:[[`path`,{d:`M21 5H3`,key:`1fi0y6`}],[`path`,{d:`M15 12H3`,key:`6jk70r`}],[`path`,{d:`M17 19H3`,key:`z6ezky`}]],aliases:[`text`,`align-left`]};F.node;var te=e(F),I=v(y(),1),L=h(),R=I.forwardRef(function(e,t){let n=b().orientation===`vertical`?`horizontal`:`vertical`;return(0,L.jsx)(s,{orientation:n,...e,ref:t})}),z=I.forwardRef(function(e,t){let{disabled:n=!1,loopFocus:r,orientation:i=`horizontal`,className:a,render:s,style:c,...l}=e,[u,d]=I.useState(()=>new Map),f=I.useMemo(()=>{let e=[];for(let t of u.values())t.disabled&&!t.focusableWhenDisabled&&e.push(t.index);return e},[u]),p=I.useMemo(()=>({disabled:n,orientation:i}),[n,i]),m={disabled:n,orientation:i},h={"aria-orientation":i,role:`toolbar`};return(0,L.jsx)(_.Provider,{value:p,children:(0,L.jsx)(o,{render:s,className:a,style:c,state:m,refs:[t],props:[h,l],disabledIndices:f,loopFocus:r,onMapChange:d,orientation:i})})}),B=I.forwardRef(function(e,t){let{className:n,disabled:r=!1,render:i,style:a,...o}=e,{orientation:s,disabled:c}=b(),l=c||r,u=I.useMemo(()=>({disabled:l}),[l]),d=f(`div`,e,{state:{disabled:l,orientation:s},ref:t,props:[{role:`group`},o]});return(0,L.jsx)(A.Provider,{value:u,children:d})}),V=I.forwardRef(function(e,t){let{className:r,disabled:i=!1,focusableWhenDisabled:a=!0,render:o,nativeButton:s,style:c,...l}=e,{disabled:d,orientation:f}=b(),p=k(),m=d||p?.disabled||i,h=I.useMemo(()=>({disabled:m,focusableWhenDisabled:a}),[m,a]),{getButtonProps:g,buttonRef:_}=u({disabled:m,focusableWhenDisabled:a,native:s});return(0,L.jsx)(n,{tag:`button`,render:o,className:r,style:c,metadata:h,state:{disabled:m,orientation:f,focusable:a},refs:[t,_],props:[l,o?{disabled:m}:x,g]})}),H={disabled:!1,focusableWhenDisabled:!0},U=I.forwardRef(function(e,t){let{className:r,render:i,style:a,...o}=e,{orientation:s}=b();return(0,L.jsx)(n,{tag:`a`,render:i,className:r,style:a,metadata:H,state:{orientation:s},refs:[t],props:[o]})}),W=I.forwardRef(function(e,t){let{className:i,focusableWhenDisabled:a=!0,render:o,disabled:s=!1,style:c,...l}=e,{disabled:u,orientation:d}=b(),f=k(),p=u||f?.disabled||s,m=I.useMemo(()=>({disabled:p,focusableWhenDisabled:a}),[p,a]),{props:h}=r({composite:!0,disabled:p,focusableWhenDisabled:a,isNativeButton:!1}),g={disabled:p,orientation:d,focusable:a},_=e=>{p&&e.preventDefault()};return(0,L.jsx)(n,{tag:`input`,render:o,className:i,style:c,metadata:m,state:g,refs:[t],props:[{onClick:_,onPointerDown:_},l,h]})});function G(e){let t=[...e.children].map(e=>e.getBoundingClientRect()).filter(({height:e})=>e>0),n=Math.max(...t.map(({top:e})=>e)),r=Math.min(...t.map(({bottom:e})=>e));e.toggleAttribute(`data-wrapped`,n>=r)}function K(e){let t=e.querySelectorAll(`:scope > .ui-toolbar__separator`);for(let e of t)delete e.dataset.break;if(getComputedStyle(e).flexDirection===`row`)for(let e of t){let{top:t,bottom:n}=e.getBoundingClientRect(),r=e.previousElementSibling?.getBoundingClientRect(),i=e.nextElementSibling?.getBoundingClientRect();r!==void 0&&r.bottom<=t?e.dataset.break=`before`:i!==void 0&&i.top>=n&&(e.dataset.break=`after`)}}function q(e){K(e),G(e)}function J({ref:e,className:t,...n}){let r=(0,I.useRef)(null),i=(0,I.useCallback)(t=>{if(r.current=t,typeof e==`function`)return e(t);e&&(e.current=t)},[e]);return(0,I.useLayoutEffect)(()=>{r.current!==null&&q(r.current)}),(0,I.useLayoutEffect)(()=>{let e=r.current;if(e===null)return;let t=new ResizeObserver(()=>q(e));return t.observe(e),()=>t.disconnect()},[]),(0,L.jsx)(z,{ref:i,className:d(`ui-toolbar ui-holder ui-chrome`,t),...n})}function Y({className:e,...t}){return(0,L.jsx)(B,{className:d(`ui-toolbar__group`,e),...t})}function X({className:e,...t}){return(0,L.jsx)(R,{className:d(`ui-toolbar__separator`,e),...t})}function Z({icon:e,label:t,pressed:n,className:r,...i}){return(0,L.jsx)(V,{"aria-pressed":n,render:(0,L.jsx)(S,{label:t,tone:`plain`,size:`small`,className:d(`ui-toolbar__tool`,r),children:(0,L.jsx)(c,{icon:e})}),...i})}function Q({leading:e,trailing:n,className:r,children:i,...a}){return(0,L.jsxs)(V,{className:d(`ui-toolbar__button`,t,r),...a,children:[e,i,n]})}function ne({className:e,...n}){return(0,L.jsx)(U,{className:d(`ui-toolbar__button`,t,e),...n})}function re({className:e,...t}){return(0,L.jsx)(W,{className:d(`ui-toolbar__input`,e),...t})}var ie={title:{ja:`ツールバー`,zh:`工具栏`,en:`Toolbar`},group:`layout`,order:7},$=ee({ja:{basic:`基本`,pressed:`オンとオフ`,disabled:`無効`,editor:`編集画面`,editorNote:`Tab で止まるのは一度だけで、道具のあいだは矢印キーで移ります。`,withInput:`入力欄とリンク`,vertical:`縦向き`,format:`書式`,undo:`元に戻す`,redo:`やり直す`,heading:`見出し2`,bold:`太字`,italic:`斜体`,strike:`取り消し線`,link:`リンク`,bullets:`箇条書き`,documents:`文書`,search:`文書を検索`,guide:`使い方`,layout:`配置`,left:`左揃え`,center:`中央揃え`,right:`右揃え`},zh:{basic:`基本用法`,pressed:`开与关`,disabled:`禁用`,editor:`编辑器`,editorNote:`Tab 只停一次，方向键在工具之间移动。`,withInput:`输入框与链接`,vertical:`纵向`,format:`格式`,undo:`撤销`,redo:`重做`,heading:`标题 2`,bold:`粗体`,italic:`斜体`,strike:`删除线`,link:`链接`,bullets:`项目符号`,documents:`文档`,search:`搜索文档`,guide:`使用说明`,layout:`对齐方式`,left:`左对齐`,center:`居中`,right:`右对齐`},en:{basic:`Basic`,pressed:`On and off`,disabled:`Disabled`,editor:`An editor`,editorNote:`Tab stops here once; the arrow keys move between the tools.`,withInput:`Input and link`,vertical:`Upright`,format:`Formatting`,undo:`Undo`,redo:`Redo`,heading:`Heading 2`,bold:`Bold`,italic:`Italic`,strike:`Strikethrough`,link:`Link`,bullets:`Bulleted list`,documents:`Documents`,search:`Search documents`,guide:`Guide`,layout:`Alignment`,left:`Align left`,center:`Centre`,right:`Align right`}});function ae(){let e=p($);return(0,L.jsxs)(J,{"aria-label":e.format,children:[(0,L.jsx)(Z,{icon:D,label:e.undo}),(0,L.jsx)(Z,{icon:E,label:e.redo}),(0,L.jsx)(X,{}),(0,L.jsx)(Q,{children:e.heading})]})}function oe(){let e=p($),[t,n]=(0,I.useState)(!0),[r,i]=(0,I.useState)(!1);return(0,L.jsxs)(J,{"aria-label":e.format,children:[(0,L.jsx)(Z,{icon:C,label:e.bold,pressed:t,onClick:()=>n(!t)}),(0,L.jsx)(Z,{icon:w,label:e.italic,pressed:r,onClick:()=>i(!r)})]})}function se(){let e=p($);return(0,L.jsxs)(J,{"aria-label":e.format,children:[(0,L.jsx)(Z,{icon:D,label:e.undo}),(0,L.jsx)(Z,{icon:E,label:e.redo,disabled:!0})]})}function ce(){let e=p($);return(0,L.jsxs)(J,{"aria-label":e.documents,style:{width:420},children:[(0,L.jsx)(`span`,{style:{display:`flex`,marginInline:`var(--space-4) var(--space-2)`,color:`var(--color-text-3)`},children:(0,L.jsx)(c,{icon:i})}),(0,L.jsx)(re,{"aria-label":e.search,placeholder:e.search}),(0,L.jsx)(X,{}),(0,L.jsx)(ne,{href:`#toolbar`,children:e.guide})]})}function le(){let e=p($),[t,n]=(0,I.useState)(`left`);return(0,L.jsxs)(J,{"aria-label":e.layout,orientation:`vertical`,children:[(0,L.jsx)(Z,{icon:te,label:e.left,pressed:t===`left`,onClick:()=>n(`left`)}),(0,L.jsx)(Z,{icon:M,label:e.center,pressed:t===`center`,onClick:()=>n(`center`)}),(0,L.jsx)(Z,{icon:P,label:e.right,pressed:t===`right`,onClick:()=>n(`right`)}),(0,L.jsx)(X,{}),(0,L.jsx)(Z,{icon:l,label:e.link})]})}function ue(){let e=p($),[t,n]=(0,I.useState)(!0),[r,i]=(0,I.useState)(!1),[o,s]=(0,I.useState)(!1);return(0,L.jsxs)(J,{"aria-label":e.format,children:[(0,L.jsxs)(Y,{children:[(0,L.jsx)(Z,{icon:D,label:e.undo}),(0,L.jsx)(Z,{icon:E,label:e.redo,disabled:!0})]}),(0,L.jsx)(X,{}),(0,L.jsx)(Q,{trailing:(0,L.jsx)(c,{icon:a}),children:e.heading}),(0,L.jsx)(X,{}),(0,L.jsxs)(Y,{children:[(0,L.jsx)(Z,{icon:C,label:e.bold,pressed:t,onClick:()=>n(!t)}),(0,L.jsx)(Z,{icon:w,label:e.italic,pressed:r,onClick:()=>i(!r)}),(0,L.jsx)(Z,{icon:O,label:e.strike,pressed:o,onClick:()=>s(!o)})]}),(0,L.jsx)(X,{}),(0,L.jsxs)(Y,{children:[(0,L.jsx)(Z,{icon:l,label:e.link}),(0,L.jsx)(Z,{icon:T,label:e.bullets})]})]})}function de(){let e=p($);return(0,L.jsxs)(m,{children:[(0,L.jsx)(g,{id:`basic`,code:{ja:`import { Redo2, Undo2 } from "lucide-react";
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
}`},needs:{parts:[],packages:[]},title:e.basic,of:ae}),(0,L.jsx)(g,{id:`pressed`,code:{ja:`import { Bold, Italic } from "lucide-react";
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
}`},needs:{parts:[],packages:[]},title:e.pressed,of:oe}),(0,L.jsx)(g,{id:`disabled`,code:{ja:`import { Redo2, Undo2 } from "lucide-react";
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
}`},needs:{parts:[],packages:[]},title:e.disabled,of:se}),(0,L.jsx)(g,{id:`with-input`,code:{ja:`import { Search } from "lucide-react";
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
}`},needs:{parts:[],packages:[]},title:e.withInput,of:ce}),(0,L.jsx)(g,{id:`upright`,code:{ja:`import { AlignCenter, AlignLeft, AlignRight, Link } from "lucide-react";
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
}`},needs:{parts:[],packages:[]},title:e.vertical,of:le}),(0,L.jsx)(g,{id:`editor`,code:{ja:`import {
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
}`},needs:{parts:[],packages:[]},title:e.editor,note:e.editorNote,of:ue})]})}export{de as default,ie as meta};