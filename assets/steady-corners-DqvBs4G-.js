import{Ba as e,Cl as t,Ha as n,Ma as r,Na as i,Nc as a,Pa as o,Qs as s,Sl as c,Ua as l,Va as u,ci as d,ec as f,g as p,h as m,ja as h,ka as g,oi as _,tc as v,ui as y}from"./index-B076_Xk3.js";var b=t(c(),1);function x(e,t){if(typeof e==`function`)return e(t);e!=null&&(e.current=t)}function S(...e){return t=>{let n=!1,r=e.map(e=>{let r=x(e,t);return!n&&typeof r==`function`&&(n=!0),r});if(n)return()=>{for(let t=0;t<r.length;t++){let n=r[t];typeof n==`function`?n():x(e[t],null)}}}}function C(...e){return b.useCallback(S(...e),e)}var w=a(),T=e=>{let{width:t,height:n}=e?.getBoundingClientRect()||{};return[t/e?.offsetWidth||1,n/e?.offsetHeight||1]},E=e=>{let{left:t,top:n}=e.getBoundingClientRect(),r=e;for(;r=r.parentElement||r.parentNode?.host;){let{scrollLeft:e,scrollTop:i}=r;if(e||i){let[a,o]=T(r);t+=e*a,n+=i*o}if(getComputedStyle(r).position===`fixed`)break}let[i,a]=T(e.offsetParent);return[t/i,n/a]},D=class extends b.Component{getSnapshotBeforeUpdate(e){let t=this.props.getElement();if(o(t)&&e.isPresent&&!this.props.isPresent&&this.props.pop!==!1){let e=t.offsetParent,n=o(e)&&e.offsetWidth||0,r=o(e)&&e.offsetHeight||0,i=getComputedStyle(t),a=this.props.sizeRef.current;a.height=parseFloat(i.height),a.width=parseFloat(i.width),a.top=t.offsetTop,a.left=t.offsetLeft,a.right=n-a.width-a.left,a.bottom=r-a.height-a.top,a.direction=i.direction,a.point=E(t)}return null}componentDidUpdate(){}render(){return this.props.children}};function O({children:e,isPresent:t,anchorX:n,anchorY:a,root:o,pop:s,popNode:c}){let l=(0,b.useId)(),u=(0,b.useRef)(null),d=(0,b.useRef)({width:0,height:0,top:0,left:0,right:0,bottom:0,direction:`ltr`}),{nonce:f}=(0,b.useContext)(r),p=C(u,s===!1?void 0:e.props?.ref??e?.ref),m=()=>u.current||c?.current?.current,h=e=>{let{width:t,height:r,top:i,left:o,right:s,bottom:c,direction:u}=d.current,f=u===`rtl`,p=n===`left`?f?`right:${s}`:`left:${o}`:f?`left:${o}`:`right:${s}`,m=a===`bottom`?`bottom:${c}`:`top:${i}`;e?.insertRule(`[data-motion-pop-id="${l}"]{position:absolute!important;width:${t}px!important;height:${r}px!important;${p}px!important;${m}px!important}`)};return(0,b.useInsertionEffect)(()=>{let{width:e,height:n}=d.current,r=m();if(t||s===!1||!r||!e||!n)return;r.dataset.motionPopId=l;let a=r.ownerDocument,c=a.createElement(`style`);f&&(c.nonce=f);let u=o??a.head;u.appendChild(c),h(c.sheet);let p=0,g=0;return i.setup(()=>{let[e,t]=E(r);p=d.current.point[0]-e,g=d.current.point[1]-t}),i.read(()=>{let{sheet:e}=c;if(!e||!p&&!g)return;let t=d.current;t.left+=p,t.right-=p,t.top+=g,t.bottom-=g,e.deleteRule(0),h(e)}),()=>{r.removeAttribute(`data-motion-pop-id`),u.contains(c)&&u.removeChild(c)}},[t]),(0,w.jsx)(D,{isPresent:t,getElement:m,sizeRef:d,pop:s,children:s===!1?e:b.cloneElement(e,{ref:p})})}var k=({children:t,initial:r,isPresent:i,onExitComplete:a,custom:o,presenceAffectsLayout:s,mode:c,anchorX:l,anchorY:d,root:f})=>{let p=n(A),m=(0,b.useId)(),h=(0,b.useRef)(),g=(0,b.useRef)(i),_=(0,b.useRef)(a);u(()=>{g.current=i,_.current=a});let v=!0,y=(0,b.useMemo)(()=>(v=!1,{id:m,initial:r,isPresent:i,custom:o,onExitComplete:e=>{p.set(e,!0);for(let e of p.values())if(!e)return;a&&a()},register:(e,t)=>(p.set(e,!1),t&&t.parent?.presenceContext?.id!==m&&(h.current=t),()=>{p.delete(e),!g.current&&!p.size&&_.current?.()})}),[i,p,a]);return s&&v&&(y={...y}),(0,b.useMemo)(()=>{p.forEach((e,t)=>p.set(t,!1))},[i]),b.useEffect(()=>{!i&&!p.size&&a&&a()},[i]),t=(0,w.jsx)(O,{pop:c===`popLayout`,isPresent:i,anchorX:l,anchorY:d,root:f,popNode:h,children:t}),(0,w.jsx)(e.Provider,{value:y,children:t})};function A(){return new Map}var j=e=>e.key||``;function M(e){let t=[];return b.Children.forEach(e,e=>{(0,b.isValidElement)(e)&&t.push(e)}),t}var N=({children:e,custom:t,initial:r=!0,onExitComplete:i,presenceAffectsLayout:a=!0,mode:o=`sync`,propagate:s=!1,anchorX:c=`left`,anchorY:d=`top`,root:f})=>{let[p,m]=h(s),g=(0,b.useMemo)(()=>M(e),[e]),_=s&&!p?[]:g.map(j),v=(0,b.useRef)(!0),y=n(()=>new Map),x=(0,b.useRef)(new Set),[S,C]=(0,b.useState)(g),[T,E]=(0,b.useState)(g);u(()=>{s&&!p&&!T.length&&m?.()},[p,s,T.length,m]);let D=(0,b.useRef)();(0,b.useEffect)(()=>()=>{let e=D.current;D.current=void 0,e?.()},[T]),u(()=>{v.current=!1;for(let e=0;e<T.length;e++){let t=j(T[e]);_.includes(t)?(y.delete(t),x.current.delete(t)):y.get(t)!==!0&&y.set(t,!1)}},[T,_.length,_.join(`-`)]);let O=[];if(g!==S){let e=[...g],t=0;for(let n of T){let r=_.indexOf(j(n));r===-1?(e.splice(t++,0,n),O.push(n)):t=r+O.length+1}return O.every(e=>y.get(j(e)))?e=g:o===`wait`&&(e=O),E(M(e)),C(g),null}let{forceRender:A}=(0,b.useContext)(l);return(0,w.jsx)(w.Fragment,{children:T.map(e=>{let n=j(e),l=s&&!p?!1:g===T||_.includes(n);return(0,w.jsx)(k,{isPresent:l,initial:!v.current||r?void 0:!1,custom:t,presenceAffectsLayout:a,mode:o,root:f,onExitComplete:l?void 0:()=>{if(x.current.has(n))return;if(y.has(n))x.current.add(n),y.set(n,!0);else return;let e=!0;y.forEach(t=>{t||(e=!1)}),e&&(A?.(),C([]),s&&m?.(),D.current=i)},anchorX:c,anchorY:d,children:e},n)})})},P=[`borderTopLeftRadius`,`borderTopRightRadius`,`borderBottomRightRadius`,`borderBottomLeftRadius`];function F(e){let t=(e.ownerDocument.defaultView??window).getComputedStyle(e),[n,r,i,a]=P.map(e=>Number.parseFloat(t[e])),o={borderTopLeftRadius:n??0,borderTopRightRadius:r??0,borderBottomRightRadius:i??0,borderBottomLeftRadius:a??0};return P.some(e=>o[e]>0)?o:void 0}var I=(e,t)=>e===t||e!==void 0&&t!==void 0&&P.every(n=>e[n]===t[n]);function L(e){let[t,n]=(0,b.useState)();return{ref:(0,b.useCallback)(t=>{if(typeof e==`function`?e(t):e!=null&&(e.current=t),t===null)return;let r=F(t);n(e=>I(e,r)?e:r)},[e]),style:t}}var R={title:{ja:`変わらない角丸`,zh:`稳定的圆角`,en:`Steady corners`},group:`motion`,order:1},z=_({ja:{compared:`使わない場合と比べる`,corners:`伸び縮みしても変わらない角`,cornersNote:`Motion の layout アニメーションは箱を引き伸ばしますが、角の形は最後まで変わりません。`,with:`あり`,without:`なし`,toggle:`開閉する`,glide:`先に着く縁と、あとから着く縁`,glideNote:`前の縁が先に着くので、動くものは途中で伸びて見えます。`,move:`動かす`,candidate:`確認候補`,candidateText:`見積もりの有効期限が、先方の回答と食い違っています。送付する前に、担当者へ確認してください。`},zh:{compared:`与不使用时对比`,corners:`伸缩时圆角不变`,cornersNote:`Motion 的 layout 动画会拉伸盒子，圆角在整个过程中保持原样。`,with:`有`,without:`没有`,toggle:`展开或收起`,glide:`先到与后到的边`,glideNote:`前缘先到，移动的东西会在途中伸长。`,move:`移动`,candidate:`待确认事项`,candidateText:`报价的有效期与对方的答复不一致。发送之前，请先与负责人确认。`},en:{compared:`With and without`,corners:`Corners that hold while the box stretches`,cornersNote:`A layout animation of Motion stretches the box; the corners keep their shape all the way.`,with:`With`,without:`Without`,toggle:`Open and close`,glide:`The edge that leads and the edge that follows`,glideNote:`The front edge arrives first, so what moves is stretched on its way.`,move:`Move`,candidate:`To check`,candidateText:`The quote expires on another day than the customer wrote. Check with the owner before you send it.`}}),B={position:`relative`,boxSizing:`border-box`,width:360,maxWidth:`100%`,minHeight:72,padding:`var(--space-8) var(--space-10)`};function V({open:e}){let t=d(z);return(0,w.jsxs)(`div`,{style:{position:`relative`},children:[(0,w.jsx)(`strong`,{children:t.candidate}),(0,w.jsx)(N,{initial:!1,mode:`popLayout`,children:e&&(0,w.jsx)(g.p,{initial:{opacity:0,clipPath:`inset(0% 0% 100% 0%)`},animate:{opacity:1,clipPath:`inset(0% 0% 0% 0%)`},exit:{opacity:0,clipPath:`inset(0% 0% 100% 0%)`},transition:s,style:{margin:`var(--space-4) 0 0`},children:t.candidateText})})]})}function H(){let e=d(z),[t,n]=(0,b.useState)(!1),r=L();return(0,w.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`minmax(0, 1fr)`,alignContent:`start`,justifyItems:`center`,gap:`var(--space-8)`,minHeight:216},children:[(0,w.jsx)(v,{tone:`ghost`,onClick:()=>n(!t),children:e.toggle}),(0,w.jsxs)(`section`,{style:B,children:[(0,w.jsx)(y,{tone:`accent`,radius:`control`,style:{position:`absolute`,inset:0},render:(0,w.jsx)(g.div,{layout:!0,transition:s,...r})}),(0,w.jsx)(V,{open:t})]})]})}function U(){let e=d(z),[t,n]=(0,b.useState)(!1),r=L();return(0,w.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`minmax(0, 1fr)`,gridTemplateRows:`auto auto 164px auto 164px`,justifyItems:`center`,alignItems:`start`,gap:`var(--space-8)`},children:[(0,w.jsx)(v,{tone:`ghost`,onClick:()=>n(!t),children:e.toggle}),(0,w.jsx)(`span`,{children:e.with}),(0,w.jsxs)(`section`,{style:B,children:[(0,w.jsx)(y,{tone:`accent`,radius:`control`,style:{position:`absolute`,inset:0},render:(0,w.jsx)(g.div,{layout:!0,transition:s,...r})}),(0,w.jsx)(V,{open:t})]}),(0,w.jsx)(`span`,{children:e.without}),(0,w.jsxs)(`section`,{style:B,children:[(0,w.jsx)(y,{tone:`accent`,radius:`control`,style:{position:`absolute`,inset:0},render:(0,w.jsx)(g.div,{layout:!0,transition:s})}),(0,w.jsx)(V,{open:t})]})]})}var W={width:48,height:28,borderRadius:`var(--radius-button-compact)`,cornerShape:`squircle`,background:`var(--color-accent)`};function G(){let e=d(z),[t,n]=(0,b.useState)(!1);return(0,w.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`minmax(0, 1fr)`,justifyItems:`start`,gap:`var(--space-4)`,width:328},children:[(0,w.jsx)(g.span,{style:W,initial:!1,animate:{x:t?280:0},transition:s}),(0,w.jsx)(g.span,{style:W,initial:!1,animate:{x:t?280:0},transition:f}),(0,w.jsx)(v,{tone:`ghost`,onClick:()=>n(!t),children:e.move})]})}function K(){let e=d(z);return(0,w.jsxs)(p,{children:[(0,w.jsx)(m,{id:`basic`,code:{ja:`import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Button } from "./ui/button";
import { leading } from "./ui/glide";
import { useSteadyCorners } from "./ui/steady-corners";
import { Surface } from "./ui/surface";

const box = {
  position: "relative",
  boxSizing: "border-box",
  width: 360,
  maxWidth: "100%",
  minHeight: 72,
  padding: "var(--space-8) var(--space-10)",
} as const;

function Content({ open }: { readonly open: boolean }) {
  return (
    <div style={{ position: "relative" }}>
      <strong>確認候補</strong>
      <AnimatePresence initial={false} mode="popLayout">
        {open && (
          <motion.p
            initial={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
            transition={leading}
            style={{ margin: "var(--space-4) 0 0" }}
          >
            見積もりの有効期限が、先方の回答と食い違っています。送付する前に、担当者へ確認してください。
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Basic() {
  const [open, setOpen] = useState(false);
  const corners = useSteadyCorners<HTMLDivElement>();
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        alignContent: "start",
        justifyItems: "center",
        gap: "var(--space-8)",
        minHeight: 216,
      }}
    >
      <Button tone="ghost" onClick={() => setOpen(!open)}>
        開閉する
      </Button>
      <section style={box}>
        <Surface
          tone="accent"
          radius="control"
          style={{ position: "absolute", inset: 0 }}
          render={<motion.div layout transition={leading} {...corners} />}
        />
        <Content open={open} />
      </section>
    </div>
  );
}`,zh:`import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Button } from "./ui/button";
import { leading } from "./ui/glide";
import { useSteadyCorners } from "./ui/steady-corners";
import { Surface } from "./ui/surface";

const box = {
  position: "relative",
  boxSizing: "border-box",
  width: 360,
  maxWidth: "100%",
  minHeight: 72,
  padding: "var(--space-8) var(--space-10)",
} as const;

function Content({ open }: { readonly open: boolean }) {
  return (
    <div style={{ position: "relative" }}>
      <strong>待确认事项</strong>
      <AnimatePresence initial={false} mode="popLayout">
        {open && (
          <motion.p
            initial={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
            transition={leading}
            style={{ margin: "var(--space-4) 0 0" }}
          >
            报价的有效期与对方的答复不一致。发送之前，请先与负责人确认。
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Basic() {
  const [open, setOpen] = useState(false);
  const corners = useSteadyCorners<HTMLDivElement>();
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        alignContent: "start",
        justifyItems: "center",
        gap: "var(--space-8)",
        minHeight: 216,
      }}
    >
      <Button tone="ghost" onClick={() => setOpen(!open)}>
        展开或收起
      </Button>
      <section style={box}>
        <Surface
          tone="accent"
          radius="control"
          style={{ position: "absolute", inset: 0 }}
          render={<motion.div layout transition={leading} {...corners} />}
        />
        <Content open={open} />
      </section>
    </div>
  );
}`,en:`import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Button } from "./ui/button";
import { leading } from "./ui/glide";
import { useSteadyCorners } from "./ui/steady-corners";
import { Surface } from "./ui/surface";

const box = {
  position: "relative",
  boxSizing: "border-box",
  width: 360,
  maxWidth: "100%",
  minHeight: 72,
  padding: "var(--space-8) var(--space-10)",
} as const;

function Content({ open }: { readonly open: boolean }) {
  return (
    <div style={{ position: "relative" }}>
      <strong>To check</strong>
      <AnimatePresence initial={false} mode="popLayout">
        {open && (
          <motion.p
            initial={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
            transition={leading}
            style={{ margin: "var(--space-4) 0 0" }}
          >
            The quote expires on another day than the customer wrote. Check with
            the owner before you send it.
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Basic() {
  const [open, setOpen] = useState(false);
  const corners = useSteadyCorners<HTMLDivElement>();
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        alignContent: "start",
        justifyItems: "center",
        gap: "var(--space-8)",
        minHeight: 216,
      }}
    >
      <Button tone="ghost" onClick={() => setOpen(!open)}>
        Open and close
      </Button>
      <section style={box}>
        <Surface
          tone="accent"
          radius="control"
          style={{ position: "absolute", inset: 0 }}
          render={<motion.div layout transition={leading} {...corners} />}
        />
        <Content open={open} />
      </section>
    </div>
  );
}`},needs:{parts:[`button`,`glide`,`surface`],packages:[]},title:e.corners,note:e.cornersNote,of:H}),(0,w.jsx)(m,{id:`compared`,code:{ja:`import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Button } from "./ui/button";
import { leading } from "./ui/glide";
import { useSteadyCorners } from "./ui/steady-corners";
import { Surface } from "./ui/surface";

const box = {
  position: "relative",
  boxSizing: "border-box",
  width: 360,
  maxWidth: "100%",
  minHeight: 72,
  padding: "var(--space-8) var(--space-10)",
} as const;

function Content({ open }: { readonly open: boolean }) {
  return (
    <div style={{ position: "relative" }}>
      <strong>確認候補</strong>
      <AnimatePresence initial={false} mode="popLayout">
        {open && (
          <motion.p
            initial={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
            transition={leading}
            style={{ margin: "var(--space-4) 0 0" }}
          >
            見積もりの有効期限が、先方の回答と食い違っています。送付する前に、担当者へ確認してください。
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Compared() {
  const [open, setOpen] = useState(false);
  const corners = useSteadyCorners<HTMLDivElement>();
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        gridTemplateRows: "auto auto 164px auto 164px",
        justifyItems: "center",
        alignItems: "start",
        gap: "var(--space-8)",
      }}
    >
      <Button tone="ghost" onClick={() => setOpen(!open)}>
        開閉する
      </Button>
      <span>あり</span>
      <section style={box}>
        <Surface
          tone="accent"
          radius="control"
          style={{ position: "absolute", inset: 0 }}
          render={<motion.div layout transition={leading} {...corners} />}
        />
        <Content open={open} />
      </section>
      <span>なし</span>
      <section style={box}>
        <Surface
          tone="accent"
          radius="control"
          style={{ position: "absolute", inset: 0 }}
          render={<motion.div layout transition={leading} />}
        />
        <Content open={open} />
      </section>
    </div>
  );
}`,zh:`import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Button } from "./ui/button";
import { leading } from "./ui/glide";
import { useSteadyCorners } from "./ui/steady-corners";
import { Surface } from "./ui/surface";

const box = {
  position: "relative",
  boxSizing: "border-box",
  width: 360,
  maxWidth: "100%",
  minHeight: 72,
  padding: "var(--space-8) var(--space-10)",
} as const;

function Content({ open }: { readonly open: boolean }) {
  return (
    <div style={{ position: "relative" }}>
      <strong>待确认事项</strong>
      <AnimatePresence initial={false} mode="popLayout">
        {open && (
          <motion.p
            initial={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
            transition={leading}
            style={{ margin: "var(--space-4) 0 0" }}
          >
            报价的有效期与对方的答复不一致。发送之前，请先与负责人确认。
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Compared() {
  const [open, setOpen] = useState(false);
  const corners = useSteadyCorners<HTMLDivElement>();
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        gridTemplateRows: "auto auto 164px auto 164px",
        justifyItems: "center",
        alignItems: "start",
        gap: "var(--space-8)",
      }}
    >
      <Button tone="ghost" onClick={() => setOpen(!open)}>
        展开或收起
      </Button>
      <span>有</span>
      <section style={box}>
        <Surface
          tone="accent"
          radius="control"
          style={{ position: "absolute", inset: 0 }}
          render={<motion.div layout transition={leading} {...corners} />}
        />
        <Content open={open} />
      </section>
      <span>没有</span>
      <section style={box}>
        <Surface
          tone="accent"
          radius="control"
          style={{ position: "absolute", inset: 0 }}
          render={<motion.div layout transition={leading} />}
        />
        <Content open={open} />
      </section>
    </div>
  );
}`,en:`import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Button } from "./ui/button";
import { leading } from "./ui/glide";
import { useSteadyCorners } from "./ui/steady-corners";
import { Surface } from "./ui/surface";

const box = {
  position: "relative",
  boxSizing: "border-box",
  width: 360,
  maxWidth: "100%",
  minHeight: 72,
  padding: "var(--space-8) var(--space-10)",
} as const;

function Content({ open }: { readonly open: boolean }) {
  return (
    <div style={{ position: "relative" }}>
      <strong>To check</strong>
      <AnimatePresence initial={false} mode="popLayout">
        {open && (
          <motion.p
            initial={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
            transition={leading}
            style={{ margin: "var(--space-4) 0 0" }}
          >
            The quote expires on another day than the customer wrote. Check with
            the owner before you send it.
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Compared() {
  const [open, setOpen] = useState(false);
  const corners = useSteadyCorners<HTMLDivElement>();
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        gridTemplateRows: "auto auto 164px auto 164px",
        justifyItems: "center",
        alignItems: "start",
        gap: "var(--space-8)",
      }}
    >
      <Button tone="ghost" onClick={() => setOpen(!open)}>
        Open and close
      </Button>
      <span>With</span>
      <section style={box}>
        <Surface
          tone="accent"
          radius="control"
          style={{ position: "absolute", inset: 0 }}
          render={<motion.div layout transition={leading} {...corners} />}
        />
        <Content open={open} />
      </section>
      <span>Without</span>
      <section style={box}>
        <Surface
          tone="accent"
          radius="control"
          style={{ position: "absolute", inset: 0 }}
          render={<motion.div layout transition={leading} />}
        />
        <Content open={open} />
      </section>
    </div>
  );
}`},needs:{parts:[`button`,`glide`,`surface`],packages:[]},title:e.compared,of:U}),(0,w.jsx)(m,{id:`lead-and-trail`,code:{ja:`import { motion } from "motion/react";
import { useState } from "react";
import { Button } from "./ui/button";
import { leading, trailing } from "./ui/glide";

const dot = {
  width: 48,
  height: 28,
  borderRadius: "var(--radius-button-compact)",
  cornerShape: "squircle",
  background: "var(--color-accent)",
} as const;

export function LeadAndTrail() {
  const [far, setFar] = useState(false);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "start",
        gap: "var(--space-4)",
        width: 328,
      }}
    >
      <motion.span
        style={dot}
        initial={false}
        animate={{ x: far ? 280 : 0 }}
        transition={leading}
      />
      <motion.span
        style={dot}
        initial={false}
        animate={{ x: far ? 280 : 0 }}
        transition={trailing}
      />
      <Button tone="ghost" onClick={() => setFar(!far)}>
        動かす
      </Button>
    </div>
  );
}`,zh:`import { motion } from "motion/react";
import { useState } from "react";
import { Button } from "./ui/button";
import { leading, trailing } from "./ui/glide";

const dot = {
  width: 48,
  height: 28,
  borderRadius: "var(--radius-button-compact)",
  cornerShape: "squircle",
  background: "var(--color-accent)",
} as const;

export function LeadAndTrail() {
  const [far, setFar] = useState(false);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "start",
        gap: "var(--space-4)",
        width: 328,
      }}
    >
      <motion.span
        style={dot}
        initial={false}
        animate={{ x: far ? 280 : 0 }}
        transition={leading}
      />
      <motion.span
        style={dot}
        initial={false}
        animate={{ x: far ? 280 : 0 }}
        transition={trailing}
      />
      <Button tone="ghost" onClick={() => setFar(!far)}>
        移动
      </Button>
    </div>
  );
}`,en:`import { motion } from "motion/react";
import { useState } from "react";
import { Button } from "./ui/button";
import { leading, trailing } from "./ui/glide";

const dot = {
  width: 48,
  height: 28,
  borderRadius: "var(--radius-button-compact)",
  cornerShape: "squircle",
  background: "var(--color-accent)",
} as const;

export function LeadAndTrail() {
  const [far, setFar] = useState(false);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "start",
        gap: "var(--space-4)",
        width: 328,
      }}
    >
      <motion.span
        style={dot}
        initial={false}
        animate={{ x: far ? 280 : 0 }}
        transition={leading}
      />
      <motion.span
        style={dot}
        initial={false}
        animate={{ x: far ? 280 : 0 }}
        transition={trailing}
      />
      <Button tone="ghost" onClick={() => setFar(!far)}>
        Move
      </Button>
    </div>
  );
}`},needs:{parts:[`button`,`glide`],packages:[]},title:e.glide,note:e.glideNote,of:G})]})}export{K as default,R as meta};