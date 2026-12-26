import{$r as e,Ac as t,Ds as n,Es as r,Fn as i,Ic as a,Lc as o,Os as s,Pc as c,Xa as l,Za as u,dc as d,fs as f,ic as p,ka as m,ks as h,rc as g,s as _,sc as v,ti as y,ya as b,yc as x}from"./index-Ceqs20oN.js";import{t as S}from"./letter-b-CIr9NtKy.js";import{n as C,t as w}from"./strikethrough-C40ajKUm.js";import{t as T}from"./link-xWy4ffqu.js";import{t as E}from"./list-Bobzd1mu.js";import{n as D,t as O}from"./undo-2-B6WrA9KS.js";import{n as k,t as A}from"./ToolbarGroupContext-DMCyC2ks.js";var j={name:`text-align-center`,size:24,node:[[`path`,{d:`M21 5H3`,key:`1fi0y6`}],[`path`,{d:`M17 12H7`,key:`16if0g`}],[`path`,{d:`M19 19H5`,key:`vjpgq2`}]],aliases:[`align-center`]};j.node;var M=c(j),N={name:`text-align-end`,size:24,node:[[`path`,{d:`M21 5H3`,key:`1fi0y6`}],[`path`,{d:`M21 12H9`,key:`dn1m92`}],[`path`,{d:`M21 19H7`,key:`4cu937`}]],aliases:[`align-right`]};N.node;var P=c(N),F={name:`text-align-start`,size:24,node:[[`path`,{d:`M21 5H3`,key:`1fi0y6`}],[`path`,{d:`M15 12H3`,key:`6jk70r`}],[`path`,{d:`M17 19H3`,key:`z6ezky`}]],aliases:[`text`,`align-left`]};F.node;var I=c(F),L=o(a(),1),R=g(),z=L.forwardRef(function(e,t){let n=u().orientation===`vertical`?`horizontal`:`vertical`;return(0,R.jsx)(i,{orientation:n,...e,ref:t})}),B=L.forwardRef(function(e,t){let{disabled:n=!1,loopFocus:r,orientation:i=`horizontal`,className:a,render:o,style:s,...c}=e,[u,d]=L.useState(()=>new Map),f=L.useMemo(()=>{let e=[];for(let t of u.values())t.disabled&&!t.focusableWhenDisabled&&e.push(t.index);return e},[u]),p=L.useMemo(()=>({disabled:n,orientation:i}),[n,i]),m={disabled:n,orientation:i},h={"aria-orientation":i,role:`toolbar`};return(0,R.jsx)(l.Provider,{value:p,children:(0,R.jsx)(b,{render:o,className:a,style:s,state:m,refs:[t],props:[h,c],disabledIndices:f,loopFocus:r,onMapChange:d,orientation:i})})}),V=L.forwardRef(function(e,t){let{className:n,disabled:r=!1,render:i,style:a,...o}=e,{orientation:s,disabled:c}=u(),l=c||r,d=L.useMemo(()=>({disabled:l}),[l]),f=v(`div`,e,{state:{disabled:l,orientation:s},ref:t,props:[{role:`group`},o]});return(0,R.jsx)(A.Provider,{value:d,children:f})}),H=L.forwardRef(function(e,t){let{className:n,disabled:r=!1,focusableWhenDisabled:i=!0,render:a,nativeButton:o,style:c,...l}=e,{disabled:f,orientation:p}=u(),h=k(),g=f||h?.disabled||r,_=L.useMemo(()=>({disabled:g,focusableWhenDisabled:i}),[g,i]),{getButtonProps:v,buttonRef:y}=s({disabled:g,focusableWhenDisabled:i,native:o});return(0,R.jsx)(m,{tag:`button`,render:a,className:n,style:c,metadata:_,state:{disabled:g,orientation:p,focusable:i},refs:[t,y],props:[l,a?{disabled:g}:d,v]})}),U={disabled:!1,focusableWhenDisabled:!0},W=L.forwardRef(function(e,t){let{className:n,render:r,style:i,...a}=e,{orientation:o}=u();return(0,R.jsx)(m,{tag:`a`,render:r,className:n,style:i,metadata:U,state:{orientation:o},refs:[t],props:[a]})}),G=L.forwardRef(function(e,t){let{className:n,focusableWhenDisabled:r=!0,render:i,disabled:a=!1,style:o,...s}=e,{disabled:c,orientation:l}=u(),d=k(),f=c||d?.disabled||a,p=L.useMemo(()=>({disabled:f,focusableWhenDisabled:r}),[f,r]),{props:g}=h({composite:!0,disabled:f,focusableWhenDisabled:r,isNativeButton:!1}),_={disabled:f,orientation:l,focusable:r},v=e=>{f&&e.preventDefault()};return(0,R.jsx)(m,{tag:`input`,render:i,className:n,style:o,metadata:p,state:_,refs:[t],props:[{onClick:v,onPointerDown:v},s,g]})});function K(e){let t=e.querySelectorAll(`:scope > .ui-toolbar__separator`);for(let e of t)delete e.dataset.break;if(getComputedStyle(e).flexDirection===`row`)for(let e of t){let{top:t,bottom:n}=e.getBoundingClientRect(),r=e.previousElementSibling?.getBoundingClientRect(),i=e.nextElementSibling?.getBoundingClientRect();r!==void 0&&r.bottom<=t?e.dataset.break=`before`:i!==void 0&&i.top>=n&&(e.dataset.break=`after`)}}function q({ref:e,className:t,...n}){let r=(0,L.useRef)(null),i=(0,L.useCallback)(t=>{if(r.current=t,typeof e==`function`)return e(t);e&&(e.current=t)},[e]);return(0,L.useLayoutEffect)(()=>{r.current!==null&&K(r.current)}),(0,L.useLayoutEffect)(()=>{let e=r.current;if(e===null)return;let t=new ResizeObserver(()=>K(e));return t.observe(e),()=>t.disconnect()},[]),(0,R.jsx)(B,{ref:i,className:p(`ui-toolbar ui-holder`,t),...n})}function J({className:e,...t}){return(0,R.jsx)(V,{className:p(`ui-toolbar__group`,e),...t})}function Y({className:e,...t}){return(0,R.jsx)(z,{className:p(`ui-toolbar__separator`,e),...t})}function X({icon:e,label:t,pressed:n,className:i,...a}){return(0,R.jsx)(H,{"aria-pressed":n,render:(0,R.jsx)(r,{label:t,tone:`plain`,size:`small`,className:p(`ui-toolbar__tool`,i),children:(0,R.jsx)(f,{icon:e})}),...a})}function Z({leading:e,trailing:t,className:r,children:i,...a}){return(0,R.jsxs)(H,{className:p(`ui-toolbar__button`,n,r),...a,children:[e,i,t]})}function Q({className:e,...t}){return(0,R.jsx)(W,{className:p(`ui-toolbar__button`,n,e),...t})}function $({className:e,...t}){return(0,R.jsx)(G,{className:p(`ui-toolbar__input`,e),...t})}var ee={title:{ja:`ツールバー`,zh:`工具栏`,en:`Toolbar`},group:`layout`,order:7},te=e({ja:{editor:`編集画面`,editorNote:`Tab で止まるのは一度だけで、道具のあいだは矢印キーで移ります。`,withInput:`入力欄とリンク`,vertical:`縦向き`,format:`書式`,undo:`元に戻す`,redo:`やり直す`,heading:`見出し2`,bold:`太字`,italic:`斜体`,strike:`取り消し線`,link:`リンク`,bullets:`箇条書き`,documents:`文書`,search:`文書を検索`,guide:`使い方`,layout:`配置`,left:`左揃え`,center:`中央揃え`,right:`右揃え`},zh:{editor:`编辑器`,editorNote:`Tab 只停一次，方向键在工具之间移动。`,withInput:`输入框与链接`,vertical:`纵向`,format:`格式`,undo:`撤销`,redo:`重做`,heading:`标题 2`,bold:`粗体`,italic:`斜体`,strike:`删除线`,link:`链接`,bullets:`项目符号`,documents:`文档`,search:`搜索文档`,guide:`使用说明`,layout:`对齐方式`,left:`左对齐`,center:`居中`,right:`右对齐`},en:{editor:`An editor`,editorNote:`Tab stops here once; the arrow keys move between the tools.`,withInput:`Input and link`,vertical:`Upright`,format:`Formatting`,undo:`Undo`,redo:`Redo`,heading:`Heading 2`,bold:`Bold`,italic:`Italic`,strike:`Strikethrough`,link:`Link`,bullets:`Bulleted list`,documents:`Documents`,search:`Search documents`,guide:`Guide`,layout:`Alignment`,left:`Align left`,center:`Centre`,right:`Align right`}});function ne(){let e=y(te),n=[[`bold`,e.bold,S],[`italic`,e.italic,C],[`strike`,e.strike,w]],r=[[`left`,e.left,I],[`center`,e.center,M],[`right`,e.right,P]],[i,a]=(0,L.useState)(new Set([`bold`])),[o,s]=(0,L.useState)(`left`),c=e=>a(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n});return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(_,{title:e.editor,note:e.editorNote,code:{ja:`import {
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

const marks = [
  ["bold", "太字", Bold],
  ["italic", "斜体", Italic],
  ["strike", "取り消し線", Strikethrough],
] as const;
const [on, setOn] = useState<ReadonlySet<string>>(new Set(["bold"]));
const toggle = (mark: string) =>
  setOn((now) => {
    const next = new Set(now);
    if (!next.delete(mark)) next.add(mark);
    return next;
  });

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
    {marks.map(([id, label, icon]) => (
      <ToolbarIconButton
        key={id}
        icon={icon}
        label={label}
        pressed={on.has(id)}
        onClick={() => toggle(id)}
      />
    ))}
  </ToolbarGroup>
  <ToolbarSeparator />
  <ToolbarGroup>
    <ToolbarIconButton icon={Link} label="リンク" />
    <ToolbarIconButton icon={ListIcon} label="箇条書き" />
  </ToolbarGroup>
</Toolbar>`,zh:`import {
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

const marks = [
  ["bold", "粗体", Bold],
  ["italic", "斜体", Italic],
  ["strike", "删除线", Strikethrough],
] as const;
const [on, setOn] = useState<ReadonlySet<string>>(new Set(["bold"]));
const toggle = (mark: string) =>
  setOn((now) => {
    const next = new Set(now);
    if (!next.delete(mark)) next.add(mark);
    return next;
  });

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
    {marks.map(([id, label, icon]) => (
      <ToolbarIconButton
        key={id}
        icon={icon}
        label={label}
        pressed={on.has(id)}
        onClick={() => toggle(id)}
      />
    ))}
  </ToolbarGroup>
  <ToolbarSeparator />
  <ToolbarGroup>
    <ToolbarIconButton icon={Link} label="链接" />
    <ToolbarIconButton icon={ListIcon} label="项目符号" />
  </ToolbarGroup>
</Toolbar>`,en:`import {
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

const marks = [
  ["bold", "Bold", Bold],
  ["italic", "Italic", Italic],
  ["strike", "Strikethrough", Strikethrough],
] as const;
const [on, setOn] = useState<ReadonlySet<string>>(new Set(["bold"]));
const toggle = (mark: string) =>
  setOn((now) => {
    const next = new Set(now);
    if (!next.delete(mark)) next.add(mark);
    return next;
  });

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
    {marks.map(([id, label, icon]) => (
      <ToolbarIconButton
        key={id}
        icon={icon}
        label={label}
        pressed={on.has(id)}
        onClick={() => toggle(id)}
      />
    ))}
  </ToolbarGroup>
  <ToolbarSeparator />
  <ToolbarGroup>
    <ToolbarIconButton icon={Link} label="Link" />
    <ToolbarIconButton icon={ListIcon} label="Bulleted list" />
  </ToolbarGroup>
</Toolbar>`},children:(0,R.jsxs)(q,{"aria-label":e.format,className:`pv-toolbar-editor`,children:[(0,R.jsxs)(J,{children:[(0,R.jsx)(X,{icon:O,label:e.undo}),(0,R.jsx)(X,{icon:D,label:e.redo,disabled:!0})]}),(0,R.jsx)(Y,{}),(0,R.jsx)(Z,{trailing:(0,R.jsx)(f,{icon:t}),children:e.heading}),(0,R.jsx)(Y,{}),(0,R.jsx)(J,{children:n.map(([e,t,n])=>(0,R.jsx)(X,{icon:n,label:t,pressed:i.has(e),onClick:()=>c(e)},e))}),(0,R.jsx)(Y,{}),(0,R.jsxs)(J,{children:[(0,R.jsx)(X,{icon:T,label:e.link}),(0,R.jsx)(X,{icon:E,label:e.bullets})]})]})}),(0,R.jsx)(_,{title:e.withInput,code:{ja:`import { Search } from "lucide-react";
import { Icon } from "./ui/icon";
import {
  Toolbar,
  ToolbarInput,
  ToolbarLink,
  ToolbarSeparator,
} from "./ui/toolbar";

<Toolbar aria-label="文書">
  <Icon icon={Search} />
  <ToolbarInput aria-label="文書を検索" placeholder="文書を検索" />
  <ToolbarSeparator />
  <ToolbarLink href="#toolbar">使い方</ToolbarLink>
</Toolbar>`,zh:`import { Search } from "lucide-react";
import { Icon } from "./ui/icon";
import {
  Toolbar,
  ToolbarInput,
  ToolbarLink,
  ToolbarSeparator,
} from "./ui/toolbar";

<Toolbar aria-label="文档">
  <Icon icon={Search} />
  <ToolbarInput aria-label="搜索文档" placeholder="搜索文档" />
  <ToolbarSeparator />
  <ToolbarLink href="#toolbar">使用说明</ToolbarLink>
</Toolbar>`,en:`import { Search } from "lucide-react";
import { Icon } from "./ui/icon";
import {
  Toolbar,
  ToolbarInput,
  ToolbarLink,
  ToolbarSeparator,
} from "./ui/toolbar";

<Toolbar aria-label="Documents">
  <Icon icon={Search} />
  <ToolbarInput aria-label="Search documents" placeholder="Search documents" />
  <ToolbarSeparator />
  <ToolbarLink href="#toolbar">Guide</ToolbarLink>
</Toolbar>`},children:(0,R.jsxs)(q,{"aria-label":e.documents,className:`pv-toolbar-search`,children:[(0,R.jsx)(f,{icon:x,className:`pv-toolbar-search__icon`}),(0,R.jsx)($,{"aria-label":e.search,placeholder:e.search}),(0,R.jsx)(Y,{}),(0,R.jsx)(Q,{href:`#toolbar`,children:e.guide})]})}),(0,R.jsx)(_,{title:e.vertical,props:[`orientation`],code:{ja:`import { AlignCenter, AlignLeft, AlignRight, Link } from "lucide-react";
import { useState } from "react";
import { Toolbar, ToolbarIconButton, ToolbarSeparator } from "./ui/toolbar";

const alignments = [
  ["left", "左揃え", AlignLeft],
  ["center", "中央揃え", AlignCenter],
  ["right", "右揃え", AlignRight],
] as const;
const [alignment, setAlignment] = useState("left");

<Toolbar aria-label="配置" orientation="vertical">
  {alignments.map(([id, label, icon]) => (
    <ToolbarIconButton
      key={id}
      icon={icon}
      label={label}
      pressed={alignment === id}
      onClick={() => setAlignment(id)}
    />
  ))}
  <ToolbarSeparator />
  <ToolbarIconButton icon={Link} label="リンク" />
</Toolbar>`,zh:`import { AlignCenter, AlignLeft, AlignRight, Link } from "lucide-react";
import { useState } from "react";
import { Toolbar, ToolbarIconButton, ToolbarSeparator } from "./ui/toolbar";

const alignments = [
  ["left", "左对齐", AlignLeft],
  ["center", "居中", AlignCenter],
  ["right", "右对齐", AlignRight],
] as const;
const [alignment, setAlignment] = useState("left");

<Toolbar aria-label="对齐方式" orientation="vertical">
  {alignments.map(([id, label, icon]) => (
    <ToolbarIconButton
      key={id}
      icon={icon}
      label={label}
      pressed={alignment === id}
      onClick={() => setAlignment(id)}
    />
  ))}
  <ToolbarSeparator />
  <ToolbarIconButton icon={Link} label="链接" />
</Toolbar>`,en:`import { AlignCenter, AlignLeft, AlignRight, Link } from "lucide-react";
import { useState } from "react";
import { Toolbar, ToolbarIconButton, ToolbarSeparator } from "./ui/toolbar";

const alignments = [
  ["left", "Align left", AlignLeft],
  ["center", "Centre", AlignCenter],
  ["right", "Align right", AlignRight],
] as const;
const [alignment, setAlignment] = useState("left");

<Toolbar aria-label="Alignment" orientation="vertical">
  {alignments.map(([id, label, icon]) => (
    <ToolbarIconButton
      key={id}
      icon={icon}
      label={label}
      pressed={alignment === id}
      onClick={() => setAlignment(id)}
    />
  ))}
  <ToolbarSeparator />
  <ToolbarIconButton icon={Link} label="Link" />
</Toolbar>`},children:(0,R.jsxs)(q,{"aria-label":e.layout,orientation:`vertical`,children:[r.map(([e,t,n])=>(0,R.jsx)(X,{icon:n,label:t,pressed:o===e,onClick:()=>s(e)},e)),(0,R.jsx)(Y,{}),(0,R.jsx)(X,{icon:T,label:e.link})]})})]})}export{ne as default,ee as meta};