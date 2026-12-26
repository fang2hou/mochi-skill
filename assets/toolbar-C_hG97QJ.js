import{Fs as e,Is as t,Lc as n,Ls as r,Mc as i,Oa as a,Qc as o,Ra as s,Rs as c,Wc as l,Yc as u,Zc as d,ao as f,bc as p,ci as m,dr as h,fc as g,fr as _,gc as v,oo as y,pc as b,ui as x,vn as S,xs as C}from"./index-C4WDyg1P.js";import{t as w}from"./letter-b-B0e9abyq.js";import{n as T,t as E}from"./strikethrough-BvH_kMKp.js";import{t as D}from"./list-DvVCT1eg.js";import{n as O,t as k}from"./undo-2-DCxsSO2w.js";import{n as A,t as ee}from"./ToolbarGroupContext-D7Pd3hIl.js";var j={name:`text-align-center`,size:24,node:[[`path`,{d:`M21 5H3`,key:`1fi0y6`}],[`path`,{d:`M17 12H7`,key:`16if0g`}],[`path`,{d:`M19 19H5`,key:`vjpgq2`}]],aliases:[`align-center`]};j.node;var M=u(j),N={name:`text-align-end`,size:24,node:[[`path`,{d:`M21 5H3`,key:`1fi0y6`}],[`path`,{d:`M21 12H9`,key:`dn1m92`}],[`path`,{d:`M21 19H7`,key:`4cu937`}]],aliases:[`align-right`]};N.node;var P=u(N),F={name:`text-align-start`,size:24,node:[[`path`,{d:`M21 5H3`,key:`1fi0y6`}],[`path`,{d:`M15 12H3`,key:`6jk70r`}],[`path`,{d:`M17 19H3`,key:`z6ezky`}]],aliases:[`text`,`align-left`]};F.node;var I=u(F),L=o(d(),1),R=g(),z=L.forwardRef(function(e,t){let n=y().orientation===`vertical`?`horizontal`:`vertical`;return(0,R.jsx)(S,{orientation:n,...e,ref:t})}),te=L.forwardRef(function(e,t){let{disabled:n=!1,loopFocus:r,orientation:i=`horizontal`,className:o,render:s,style:c,...l}=e,[u,d]=L.useState(()=>new Map),p=L.useMemo(()=>{let e=[];for(let t of u.values())t.disabled&&!t.focusableWhenDisabled&&e.push(t.index);return e},[u]),m=L.useMemo(()=>({disabled:n,orientation:i}),[n,i]),h={disabled:n,orientation:i},g={"aria-orientation":i,role:`toolbar`};return(0,R.jsx)(f.Provider,{value:m,children:(0,R.jsx)(a,{render:s,className:o,style:c,state:h,refs:[t],props:[g,l],disabledIndices:p,loopFocus:r,onMapChange:d,orientation:i})})}),ne=L.forwardRef(function(e,t){let{className:n,disabled:r=!1,render:i,style:a,...o}=e,{orientation:s,disabled:c}=y(),l=c||r,u=L.useMemo(()=>({disabled:l}),[l]),d=v(`div`,e,{state:{disabled:l,orientation:s},ref:t,props:[{role:`group`},o]});return(0,R.jsx)(ee.Provider,{value:u,children:d})}),B=L.forwardRef(function(e,t){let{className:n,disabled:i=!1,focusableWhenDisabled:a=!0,render:o,nativeButton:c,style:l,...u}=e,{disabled:d,orientation:f}=y(),m=A(),h=d||m?.disabled||i,g=L.useMemo(()=>({disabled:h,focusableWhenDisabled:a}),[h,a]),{getButtonProps:_,buttonRef:v}=r({disabled:h,focusableWhenDisabled:a,native:c});return(0,R.jsx)(s,{tag:`button`,render:o,className:n,style:l,metadata:g,state:{disabled:h,orientation:f,focusable:a},refs:[t,v],props:[u,o?{disabled:h}:p,_]})}),V={disabled:!1,focusableWhenDisabled:!0},H=L.forwardRef(function(e,t){let{className:n,render:r,style:i,...a}=e,{orientation:o}=y();return(0,R.jsx)(s,{tag:`a`,render:r,className:n,style:i,metadata:V,state:{orientation:o},refs:[t],props:[a]})}),U=L.forwardRef(function(e,t){let{className:n,focusableWhenDisabled:r=!0,render:i,disabled:a=!1,style:o,...l}=e,{disabled:u,orientation:d}=y(),f=A(),p=u||f?.disabled||a,m=L.useMemo(()=>({disabled:p,focusableWhenDisabled:r}),[p,r]),{props:h}=c({composite:!0,disabled:p,focusableWhenDisabled:r,isNativeButton:!1}),g={disabled:p,orientation:d,focusable:r},_=e=>{p&&e.preventDefault()};return(0,R.jsx)(s,{tag:`input`,render:i,className:n,style:o,metadata:m,state:g,refs:[t],props:[{onClick:_,onPointerDown:_},l,h]})});function W(e){let t=[...e.children].map(e=>e.getBoundingClientRect()).filter(({height:e})=>e>0),n=Math.max(...t.map(({top:e})=>e)),r=Math.min(...t.map(({bottom:e})=>e));e.toggleAttribute(`data-wrapped`,n>=r)}function G(e){let t=e.querySelectorAll(`:scope > .ui-toolbar__separator`);for(let e of t)delete e.dataset.break;if(getComputedStyle(e).flexDirection===`row`)for(let e of t){let{top:t,bottom:n}=e.getBoundingClientRect(),r=e.previousElementSibling?.getBoundingClientRect(),i=e.nextElementSibling?.getBoundingClientRect();r!==void 0&&r.bottom<=t?e.dataset.break=`before`:i!==void 0&&i.top>=n&&(e.dataset.break=`after`)}}function K(e){G(e),W(e)}function q({ref:e,className:t,...n}){let r=(0,L.useRef)(null),i=(0,L.useCallback)(t=>{if(r.current=t,typeof e==`function`)return e(t);e&&(e.current=t)},[e]);return(0,L.useLayoutEffect)(()=>{r.current!==null&&K(r.current)}),(0,L.useLayoutEffect)(()=>{let e=r.current;if(e===null)return;let t=new ResizeObserver(()=>K(e));return t.observe(e),()=>t.disconnect()},[]),(0,R.jsx)(te,{ref:i,className:b(`ui-toolbar ui-holder ui-chrome`,t),...n})}function J({className:e,...t}){return(0,R.jsx)(ne,{className:b(`ui-toolbar__group`,e),...t})}function Y({className:e,...t}){return(0,R.jsx)(z,{className:b(`ui-toolbar__separator`,e),...t})}function X({icon:t,label:n,pressed:r,className:i,...a}){return(0,R.jsx)(B,{"aria-pressed":r,render:(0,R.jsx)(e,{label:n,tone:`plain`,size:`small`,className:b(`ui-toolbar__tool`,i),children:(0,R.jsx)(C,{icon:t})}),...a})}function Z({leading:e,trailing:n,className:r,children:i,...a}){return(0,R.jsxs)(B,{className:b(`ui-toolbar__button`,t,r),...a,children:[e,i,n]})}function re({className:e,...n}){return(0,R.jsx)(H,{className:b(`ui-toolbar__button`,t,e),...n})}function ie({className:e,...t}){return(0,R.jsx)(U,{className:b(`ui-toolbar__input`,e),...t})}var ae={title:{ja:`ツールバー`,zh:`工具栏`,en:`Toolbar`},group:`layout`,order:7},Q=m({ja:{basic:`基本`,pressed:`オンとオフ`,disabled:`無効`,editor:`編集画面`,editorNote:`Tab で止まるのは一度だけで、道具のあいだは矢印キーで移ります。`,withInput:`入力欄とリンク`,vertical:`縦向き`,format:`書式`,undo:`元に戻す`,redo:`やり直す`,heading:`見出し2`,bold:`太字`,italic:`斜体`,strike:`取り消し線`,link:`リンク`,bullets:`箇条書き`,documents:`文書`,search:`文書を検索`,guide:`使い方`,layout:`配置`,left:`左揃え`,center:`中央揃え`,right:`右揃え`},zh:{basic:`基本用法`,pressed:`开与关`,disabled:`禁用`,editor:`编辑器`,editorNote:`Tab 只停一次，方向键在工具之间移动。`,withInput:`输入框与链接`,vertical:`纵向`,format:`格式`,undo:`撤销`,redo:`重做`,heading:`标题 2`,bold:`粗体`,italic:`斜体`,strike:`删除线`,link:`链接`,bullets:`项目符号`,documents:`文档`,search:`搜索文档`,guide:`使用说明`,layout:`对齐方式`,left:`左对齐`,center:`居中`,right:`右对齐`},en:{basic:`Basic`,pressed:`On and off`,disabled:`Disabled`,editor:`An editor`,editorNote:`Tab stops here once; the arrow keys move between the tools.`,withInput:`Input and link`,vertical:`Upright`,format:`Formatting`,undo:`Undo`,redo:`Redo`,heading:`Heading 2`,bold:`Bold`,italic:`Italic`,strike:`Strikethrough`,link:`Link`,bullets:`Bulleted list`,documents:`Documents`,search:`Search documents`,guide:`Guide`,layout:`Alignment`,left:`Align left`,center:`Centre`,right:`Align right`}});function oe(){let e=x(Q);return(0,R.jsxs)(q,{"aria-label":e.format,children:[(0,R.jsx)(X,{icon:k,label:e.undo}),(0,R.jsx)(X,{icon:O,label:e.redo}),(0,R.jsx)(Y,{}),(0,R.jsx)(Z,{children:e.heading})]})}function $(){let e=x(Q),[t,n]=(0,L.useState)(!0),[r,i]=(0,L.useState)(!1);return(0,R.jsxs)(q,{"aria-label":e.format,children:[(0,R.jsx)(X,{icon:w,label:e.bold,pressed:t,onClick:()=>n(!t)}),(0,R.jsx)(X,{icon:T,label:e.italic,pressed:r,onClick:()=>i(!r)})]})}function se(){let e=x(Q);return(0,R.jsxs)(q,{"aria-label":e.format,children:[(0,R.jsx)(X,{icon:k,label:e.undo}),(0,R.jsx)(X,{icon:O,label:e.redo,disabled:!0})]})}function ce(){let e=x(Q);return(0,R.jsxs)(q,{"aria-label":e.documents,style:{width:420},children:[(0,R.jsx)(`span`,{style:{display:`flex`,marginInline:`var(--space-4) var(--space-2)`,color:`var(--color-text-3)`},children:(0,R.jsx)(C,{icon:i})}),(0,R.jsx)(ie,{"aria-label":e.search,placeholder:e.search}),(0,R.jsx)(Y,{}),(0,R.jsx)(re,{href:`#toolbar`,children:e.guide})]})}function le(){let e=x(Q),[t,r]=(0,L.useState)(`left`);return(0,R.jsxs)(q,{"aria-label":e.layout,orientation:`vertical`,children:[(0,R.jsx)(X,{icon:I,label:e.left,pressed:t===`left`,onClick:()=>r(`left`)}),(0,R.jsx)(X,{icon:M,label:e.center,pressed:t===`center`,onClick:()=>r(`center`)}),(0,R.jsx)(X,{icon:P,label:e.right,pressed:t===`right`,onClick:()=>r(`right`)}),(0,R.jsx)(Y,{}),(0,R.jsx)(X,{icon:n,label:e.link})]})}function ue(){let e=x(Q),[t,r]=(0,L.useState)(!0),[i,a]=(0,L.useState)(!1),[o,s]=(0,L.useState)(!1);return(0,R.jsxs)(q,{"aria-label":e.format,children:[(0,R.jsxs)(J,{children:[(0,R.jsx)(X,{icon:k,label:e.undo}),(0,R.jsx)(X,{icon:O,label:e.redo,disabled:!0})]}),(0,R.jsx)(Y,{}),(0,R.jsx)(Z,{trailing:(0,R.jsx)(C,{icon:l}),children:e.heading}),(0,R.jsx)(Y,{}),(0,R.jsxs)(J,{children:[(0,R.jsx)(X,{icon:w,label:e.bold,pressed:t,onClick:()=>r(!t)}),(0,R.jsx)(X,{icon:T,label:e.italic,pressed:i,onClick:()=>a(!i)}),(0,R.jsx)(X,{icon:E,label:e.strike,pressed:o,onClick:()=>s(!o)})]}),(0,R.jsx)(Y,{}),(0,R.jsxs)(J,{children:[(0,R.jsx)(X,{icon:n,label:e.link}),(0,R.jsx)(X,{icon:D,label:e.bullets})]})]})}function de(){let e=x(Q);return(0,R.jsxs)(_,{children:[(0,R.jsx)(h,{id:`basic`,code:{ja:`import { Redo2, Undo2 } from "lucide-react";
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
}`},needs:{parts:[],packages:[]},title:e.basic,of:oe}),(0,R.jsx)(h,{id:`pressed`,code:{ja:`import { Bold, Italic } from "lucide-react";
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
}`},needs:{parts:[],packages:[]},title:e.pressed,of:$}),(0,R.jsx)(h,{id:`disabled`,code:{ja:`import { Redo2, Undo2 } from "lucide-react";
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
}`},needs:{parts:[],packages:[]},title:e.disabled,of:se}),(0,R.jsx)(h,{id:`with-input`,code:{ja:`import { Search } from "lucide-react";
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
}`},needs:{parts:[],packages:[]},title:e.withInput,of:ce}),(0,R.jsx)(h,{id:`upright`,code:{ja:`import { AlignCenter, AlignLeft, AlignRight, Link } from "lucide-react";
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
}`},needs:{parts:[],packages:[]},title:e.vertical,of:le}),(0,R.jsx)(h,{id:`editor`,code:{ja:`import {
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
}`},needs:{parts:[],packages:[]},title:e.editor,note:e.editorNote,of:ue})]})}export{de as default,ae as meta};