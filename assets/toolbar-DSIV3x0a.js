import{Aa as e,Ac as t,Ds as n,Es as r,Fc as i,Lc as a,Os as o,Pn as s,Qa as c,Rc as l,Za as u,ba as d,dc as f,ei as p,ic as m,ks as h,ni as g,ps as _,rc as v,s as y,sc as b,yc as x}from"./index-B8a_ndTq.js";import{t as S}from"./letter-b-RQ27Jn0n.js";import{n as C,t as w}from"./strikethrough-BihtI1L-.js";import{t as T}from"./link-NBLENiP7.js";import{t as E}from"./list--sXJSFzV.js";import{n as D,t as O}from"./undo-2-Cno14YWP.js";import{n as k,t as A}from"./ToolbarGroupContext-DLgsQokg.js";var j={name:`text-align-center`,size:24,node:[[`path`,{d:`M21 5H3`,key:`1fi0y6`}],[`path`,{d:`M17 12H7`,key:`16if0g`}],[`path`,{d:`M19 19H5`,key:`vjpgq2`}]],aliases:[`align-center`]};j.node;var M=i(j),N={name:`text-align-end`,size:24,node:[[`path`,{d:`M21 5H3`,key:`1fi0y6`}],[`path`,{d:`M21 12H9`,key:`dn1m92`}],[`path`,{d:`M21 19H7`,key:`4cu937`}]],aliases:[`align-right`]};N.node;var P=i(N),F={name:`text-align-start`,size:24,node:[[`path`,{d:`M21 5H3`,key:`1fi0y6`}],[`path`,{d:`M15 12H3`,key:`6jk70r`}],[`path`,{d:`M17 19H3`,key:`z6ezky`}]],aliases:[`text`,`align-left`]};F.node;var I=i(F),L=l(a(),1),R=v(),z=L.forwardRef(function(e,t){let n=c().orientation===`vertical`?`horizontal`:`vertical`;return(0,R.jsx)(s,{orientation:n,...e,ref:t})}),B=L.forwardRef(function(e,t){let{disabled:n=!1,loopFocus:r,orientation:i=`horizontal`,className:a,render:o,style:s,...c}=e,[l,f]=L.useState(()=>new Map),p=L.useMemo(()=>{let e=[];for(let t of l.values())t.disabled&&!t.focusableWhenDisabled&&e.push(t.index);return e},[l]),m=L.useMemo(()=>({disabled:n,orientation:i}),[n,i]),h={disabled:n,orientation:i},g={"aria-orientation":i,role:`toolbar`};return(0,R.jsx)(u.Provider,{value:m,children:(0,R.jsx)(d,{render:o,className:a,style:s,state:h,refs:[t],props:[g,c],disabledIndices:p,loopFocus:r,onMapChange:f,orientation:i})})}),V=L.forwardRef(function(e,t){let{className:n,disabled:r=!1,render:i,style:a,...o}=e,{orientation:s,disabled:l}=c(),u=l||r,d=L.useMemo(()=>({disabled:u}),[u]),f=b(`div`,e,{state:{disabled:u,orientation:s},ref:t,props:[{role:`group`},o]});return(0,R.jsx)(A.Provider,{value:d,children:f})}),H=L.forwardRef(function(t,n){let{className:r,disabled:i=!1,focusableWhenDisabled:a=!0,render:s,nativeButton:l,style:u,...d}=t,{disabled:p,orientation:m}=c(),h=k(),g=p||h?.disabled||i,_=L.useMemo(()=>({disabled:g,focusableWhenDisabled:a}),[g,a]),{getButtonProps:v,buttonRef:y}=o({disabled:g,focusableWhenDisabled:a,native:l});return(0,R.jsx)(e,{tag:`button`,render:s,className:r,style:u,metadata:_,state:{disabled:g,orientation:m,focusable:a},refs:[n,y],props:[d,s?{disabled:g}:f,v]})}),U={disabled:!1,focusableWhenDisabled:!0},W=L.forwardRef(function(t,n){let{className:r,render:i,style:a,...o}=t,{orientation:s}=c();return(0,R.jsx)(e,{tag:`a`,render:i,className:r,style:a,metadata:U,state:{orientation:s},refs:[n],props:[o]})}),G=L.forwardRef(function(t,n){let{className:r,focusableWhenDisabled:i=!0,render:a,disabled:o=!1,style:s,...l}=t,{disabled:u,orientation:d}=c(),f=k(),p=u||f?.disabled||o,m=L.useMemo(()=>({disabled:p,focusableWhenDisabled:i}),[p,i]),{props:g}=h({composite:!0,disabled:p,focusableWhenDisabled:i,isNativeButton:!1}),_={disabled:p,orientation:d,focusable:i},v=e=>{p&&e.preventDefault()};return(0,R.jsx)(e,{tag:`input`,render:a,className:r,style:s,metadata:m,state:_,refs:[n],props:[{onClick:v,onPointerDown:v},l,g]})});function K(e){let t=[...e.children].map(e=>e.getBoundingClientRect()).filter(({height:e})=>e>0),n=Math.max(...t.map(({top:e})=>e)),r=Math.min(...t.map(({bottom:e})=>e));e.toggleAttribute(`data-wrapped`,n>=r)}function q(e){let t=e.querySelectorAll(`:scope > .ui-toolbar__separator`);for(let e of t)delete e.dataset.break;if(getComputedStyle(e).flexDirection===`row`)for(let e of t){let{top:t,bottom:n}=e.getBoundingClientRect(),r=e.previousElementSibling?.getBoundingClientRect(),i=e.nextElementSibling?.getBoundingClientRect();r!==void 0&&r.bottom<=t?e.dataset.break=`before`:i!==void 0&&i.top>=n&&(e.dataset.break=`after`)}}function J(e){q(e),K(e)}function Y({ref:e,className:t,...n}){let r=(0,L.useRef)(null),i=(0,L.useCallback)(t=>{if(r.current=t,typeof e==`function`)return e(t);e&&(e.current=t)},[e]);return(0,L.useLayoutEffect)(()=>{r.current!==null&&J(r.current)}),(0,L.useLayoutEffect)(()=>{let e=r.current;if(e===null)return;let t=new ResizeObserver(()=>J(e));return t.observe(e),()=>t.disconnect()},[]),(0,R.jsx)(B,{ref:i,className:m(`ui-toolbar ui-holder`,t),...n})}function X({className:e,...t}){return(0,R.jsx)(V,{className:m(`ui-toolbar__group`,e),...t})}function Z({className:e,...t}){return(0,R.jsx)(z,{className:m(`ui-toolbar__separator`,e),...t})}function Q({icon:e,label:t,pressed:n,className:i,...a}){return(0,R.jsx)(H,{"aria-pressed":n,render:(0,R.jsx)(r,{label:t,tone:`plain`,size:`small`,className:m(`ui-toolbar__tool`,i),children:(0,R.jsx)(_,{icon:e})}),...a})}function $({leading:e,trailing:t,className:r,children:i,...a}){return(0,R.jsxs)(H,{className:m(`ui-toolbar__button`,n,r),...a,children:[e,i,t]})}function ee({className:e,...t}){return(0,R.jsx)(W,{className:m(`ui-toolbar__button`,n,e),...t})}function te({className:e,...t}){return(0,R.jsx)(G,{className:m(`ui-toolbar__input`,e),...t})}var ne={title:{ja:`ツールバー`,zh:`工具栏`,en:`Toolbar`},group:`layout`,order:7},re=p({ja:{editor:`編集画面`,editorNote:`Tab で止まるのは一度だけで、道具のあいだは矢印キーで移ります。`,withInput:`入力欄とリンク`,vertical:`縦向き`,format:`書式`,undo:`元に戻す`,redo:`やり直す`,heading:`見出し2`,bold:`太字`,italic:`斜体`,strike:`取り消し線`,link:`リンク`,bullets:`箇条書き`,documents:`文書`,search:`文書を検索`,guide:`使い方`,layout:`配置`,left:`左揃え`,center:`中央揃え`,right:`右揃え`},zh:{editor:`编辑器`,editorNote:`Tab 只停一次，方向键在工具之间移动。`,withInput:`输入框与链接`,vertical:`纵向`,format:`格式`,undo:`撤销`,redo:`重做`,heading:`标题 2`,bold:`粗体`,italic:`斜体`,strike:`删除线`,link:`链接`,bullets:`项目符号`,documents:`文档`,search:`搜索文档`,guide:`使用说明`,layout:`对齐方式`,left:`左对齐`,center:`居中`,right:`右对齐`},en:{editor:`An editor`,editorNote:`Tab stops here once; the arrow keys move between the tools.`,withInput:`Input and link`,vertical:`Upright`,format:`Formatting`,undo:`Undo`,redo:`Redo`,heading:`Heading 2`,bold:`Bold`,italic:`Italic`,strike:`Strikethrough`,link:`Link`,bullets:`Bulleted list`,documents:`Documents`,search:`Search documents`,guide:`Guide`,layout:`Alignment`,left:`Align left`,center:`Centre`,right:`Align right`}});function ie(){let e=g(re),n=[[`bold`,e.bold,S],[`italic`,e.italic,C],[`strike`,e.strike,w]],r=[[`left`,e.left,I],[`center`,e.center,M],[`right`,e.right,P]],[i,a]=(0,L.useState)(new Set([`bold`])),[o,s]=(0,L.useState)(`left`),c=e=>a(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n});return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(y,{title:e.editor,note:e.editorNote,code:{ja:`import {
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
</Toolbar>`},children:(0,R.jsxs)(Y,{"aria-label":e.format,className:`pv-toolbar-editor`,children:[(0,R.jsxs)(X,{children:[(0,R.jsx)(Q,{icon:O,label:e.undo}),(0,R.jsx)(Q,{icon:D,label:e.redo,disabled:!0})]}),(0,R.jsx)(Z,{}),(0,R.jsx)($,{trailing:(0,R.jsx)(_,{icon:t}),children:e.heading}),(0,R.jsx)(Z,{}),(0,R.jsx)(X,{children:n.map(([e,t,n])=>(0,R.jsx)(Q,{icon:n,label:t,pressed:i.has(e),onClick:()=>c(e)},e))}),(0,R.jsx)(Z,{}),(0,R.jsxs)(X,{children:[(0,R.jsx)(Q,{icon:T,label:e.link}),(0,R.jsx)(Q,{icon:E,label:e.bullets})]})]})}),(0,R.jsx)(y,{title:e.withInput,code:{ja:`import { Search } from "lucide-react";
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
</Toolbar>`},children:(0,R.jsxs)(Y,{"aria-label":e.documents,className:`pv-toolbar-search`,children:[(0,R.jsx)(_,{icon:x,className:`pv-toolbar-search__icon`}),(0,R.jsx)(te,{"aria-label":e.search,placeholder:e.search}),(0,R.jsx)(Z,{}),(0,R.jsx)(ee,{href:`#toolbar`,children:e.guide})]})}),(0,R.jsx)(y,{title:e.vertical,props:[`orientation`],code:{ja:`import { AlignCenter, AlignLeft, AlignRight, Link } from "lucide-react";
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
</Toolbar>`},children:(0,R.jsxs)(Y,{"aria-label":e.layout,orientation:`vertical`,children:[r.map(([e,t,n])=>(0,R.jsx)(Q,{icon:n,label:t,pressed:o===e,onClick:()=>s(e)},e)),(0,R.jsx)(Z,{}),(0,R.jsx)(Q,{icon:T,label:e.link})]})})]})}export{ie as default,ne as meta};