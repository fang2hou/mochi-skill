import{As as e,Kc as t,Ms as n,Ns as r,Sa as i,ba as a,ca as o,da as s,dc as c,di as l,dr as u,fa as d,li as f,pa as p,qc as m,si as h,ua as g,ur as _,xa as v,ya as y}from"./index-CpuXsXB2.js";var b=m(t(),1);function x(e,t){if(typeof e==`function`)return e(t);e!=null&&(e.current=t)}function S(...e){return t=>{let n=!1,r=e.map(e=>{let r=x(e,t);return!n&&typeof r==`function`&&(n=!0),r});if(n)return()=>{for(let t=0;t<r.length;t++){let n=r[t];typeof n==`function`?n():x(e[t],null)}}}}function C(...e){return b.useCallback(S(...e),e)}var w=c(),T=e=>{let{width:t,height:n}=e?.getBoundingClientRect()||{};return[t/e?.offsetWidth||1,n/e?.offsetHeight||1]},E=e=>{let{left:t,top:n}=e.getBoundingClientRect(),r=e;for(;r=r.parentElement||r.parentNode?.host;){let{scrollLeft:e,scrollTop:i}=r;if(e||i){let[a,o]=T(r);t+=e*a,n+=i*o}if(getComputedStyle(r).position===`fixed`)break}let[i,a]=T(e.offsetParent);return[t/i,n/a]},D=class extends b.Component{getSnapshotBeforeUpdate(e){let t=this.props.getElement();if(p(t)&&e.isPresent&&!this.props.isPresent&&this.props.pop!==!1){let e=t.offsetParent,n=p(e)&&e.offsetWidth||0,r=p(e)&&e.offsetHeight||0,i=getComputedStyle(t),a=this.props.sizeRef.current;a.height=parseFloat(i.height),a.width=parseFloat(i.width),a.top=t.offsetTop,a.left=t.offsetLeft,a.right=n-a.width-a.left,a.bottom=r-a.height-a.top,a.direction=i.direction,a.point=E(t)}return null}componentDidUpdate(){}render(){return this.props.children}};function O({children:e,isPresent:t,anchorX:n,anchorY:r,root:i,pop:a,popNode:o}){let c=(0,b.useId)(),l=(0,b.useRef)(null),u=(0,b.useRef)({width:0,height:0,top:0,left:0,right:0,bottom:0,direction:`ltr`}),{nonce:f}=(0,b.useContext)(s),p=C(l,a===!1?void 0:e.props?.ref??e?.ref),m=()=>l.current||o?.current?.current,h=e=>{let{width:t,height:i,top:a,left:o,right:s,bottom:l,direction:d}=u.current,f=d===`rtl`,p=n===`left`?f?`right:${s}`:`left:${o}`:f?`left:${o}`:`right:${s}`,m=r===`bottom`?`bottom:${l}`:`top:${a}`;e?.insertRule(`[data-motion-pop-id="${c}"]{position:absolute!important;width:${t}px!important;height:${i}px!important;${p}px!important;${m}px!important}`)};return(0,b.useInsertionEffect)(()=>{let{width:e,height:n}=u.current,r=m();if(t||a===!1||!r||!e||!n)return;r.dataset.motionPopId=c;let o=r.ownerDocument,s=o.createElement(`style`);f&&(s.nonce=f);let l=i??o.head;l.appendChild(s),h(s.sheet);let p=0,g=0;return d.setup(()=>{let[e,t]=E(r);p=u.current.point[0]-e,g=u.current.point[1]-t}),d.read(()=>{let{sheet:e}=s;if(!e||!p&&!g)return;let t=u.current;t.left+=p,t.right-=p,t.top+=g,t.bottom-=g,e.deleteRule(0),h(e)}),()=>{r.removeAttribute(`data-motion-pop-id`),l.contains(s)&&l.removeChild(s)}},[t]),(0,w.jsx)(D,{isPresent:t,getElement:m,sizeRef:u,pop:a,children:a===!1?e:b.cloneElement(e,{ref:p})})}var k=({children:e,initial:t,isPresent:n,onExitComplete:r,custom:i,presenceAffectsLayout:o,mode:s,anchorX:c,anchorY:l,root:u})=>{let d=v(A),f=(0,b.useId)(),p=(0,b.useRef)(),m=(0,b.useRef)(n),h=(0,b.useRef)(r);a(()=>{m.current=n,h.current=r});let g=!0,_=(0,b.useMemo)(()=>(g=!1,{id:f,initial:t,isPresent:n,custom:i,onExitComplete:e=>{d.set(e,!0);for(let e of d.values())if(!e)return;r&&r()},register:(e,t)=>(d.set(e,!1),t&&t.parent?.presenceContext?.id!==f&&(p.current=t),()=>{d.delete(e),!m.current&&!d.size&&h.current?.()})}),[n,d,r]);return o&&g&&(_={..._}),(0,b.useMemo)(()=>{d.forEach((e,t)=>d.set(t,!1))},[n]),b.useEffect(()=>{!n&&!d.size&&r&&r()},[n]),e=(0,w.jsx)(O,{pop:s===`popLayout`,isPresent:n,anchorX:c,anchorY:l,root:u,popNode:p,children:e}),(0,w.jsx)(y.Provider,{value:_,children:e})};function A(){return new Map}var j=e=>e.key||``;function M(e){let t=[];return b.Children.forEach(e,e=>{(0,b.isValidElement)(e)&&t.push(e)}),t}var N=({children:e,custom:t,initial:n=!0,onExitComplete:r,presenceAffectsLayout:o=!0,mode:s=`sync`,propagate:c=!1,anchorX:l=`left`,anchorY:u=`top`,root:d})=>{let[f,p]=g(c),m=(0,b.useMemo)(()=>M(e),[e]),h=c&&!f?[]:m.map(j),_=(0,b.useRef)(!0),y=v(()=>new Map),x=(0,b.useRef)(new Set),[S,C]=(0,b.useState)(m),[T,E]=(0,b.useState)(m);a(()=>{c&&!f&&!T.length&&p?.()},[f,c,T.length,p]);let D=(0,b.useRef)();(0,b.useEffect)(()=>()=>{let e=D.current;D.current=void 0,e?.()},[T]),a(()=>{_.current=!1;for(let e=0;e<T.length;e++){let t=j(T[e]);h.includes(t)?(y.delete(t),x.current.delete(t)):y.get(t)!==!0&&y.set(t,!1)}},[T,h.length,h.join(`-`)]);let O=[];if(m!==S){let e=[...m],t=0;for(let n of T){let r=h.indexOf(j(n));r===-1?(e.splice(t++,0,n),O.push(n)):t=r+O.length+1}return O.every(e=>y.get(j(e)))?e=m:s===`wait`&&(e=O),E(M(e)),C(m),null}let{forceRender:A}=(0,b.useContext)(i);return(0,w.jsx)(w.Fragment,{children:T.map(e=>{let i=j(e),a=c&&!f?!1:m===T||h.includes(i);return(0,w.jsx)(k,{isPresent:a,initial:!_.current||n?void 0:!1,custom:t,presenceAffectsLayout:o,mode:s,root:d,onExitComplete:a?void 0:()=>{if(x.current.has(i))return;if(y.has(i))x.current.add(i),y.set(i,!0);else return;let e=!0;y.forEach(t=>{t||(e=!1)}),e&&(A?.(),C([]),c&&p?.(),D.current=r)},anchorX:l,anchorY:u,children:e},i)})})},P=[`borderTopLeftRadius`,`borderTopRightRadius`,`borderBottomRightRadius`,`borderBottomLeftRadius`];function F(e){let t=(e.ownerDocument.defaultView??window).getComputedStyle(e),[n,r,i,a]=P.map(e=>Number.parseFloat(t[e])),o={borderTopLeftRadius:n??0,borderTopRightRadius:r??0,borderBottomRightRadius:i??0,borderBottomLeftRadius:a??0};return P.some(e=>o[e]>0)?o:void 0}var I=(e,t)=>e===t||e!==void 0&&t!==void 0&&P.every(n=>e[n]===t[n]);function L(e){let[t,n]=(0,b.useState)();return{ref:(0,b.useCallback)(t=>{if(typeof e==`function`?e(t):e!=null&&(e.current=t),t===null)return;let r=F(t);n(e=>I(e,r)?e:r)},[e]),style:t}}var R={title:{ja:`変わらない角丸`,zh:`稳定的圆角`,en:`Steady corners`},group:`motion`,order:1},z=h({ja:{compared:`使わない場合と比べる`,corners:`伸び縮みしても変わらない角`,cornersNote:`Motion の layout アニメーションは箱を引き伸ばしますが、角の形は最後まで変わりません。`,with:`あり`,without:`なし`,toggle:`開閉する`,glide:`先に着く縁と、あとから着く縁`,glideNote:`前の縁が先に着くので、動くものは途中で伸びて見えます。`,move:`動かす`,candidate:`確認候補`,candidateText:`見積もりの有効期限が、先方の回答と食い違っています。送付する前に、担当者へ確認してください。`},zh:{compared:`与不使用时对比`,corners:`伸缩时圆角不变`,cornersNote:`Motion 的 layout 动画会拉伸盒子，圆角在整个过程中保持原样。`,with:`有`,without:`没有`,toggle:`展开或收起`,glide:`先到与后到的边`,glideNote:`前缘先到，移动的东西会在途中伸长。`,move:`移动`,candidate:`待确认事项`,candidateText:`报价的有效期与对方的答复不一致。发送之前，请先与负责人确认。`},en:{compared:`With and without`,corners:`Corners that hold while the box stretches`,cornersNote:`A layout animation of Motion stretches the box; the corners keep their shape all the way.`,with:`With`,without:`Without`,toggle:`Open and close`,glide:`The edge that leads and the edge that follows`,glideNote:`The front edge arrives first, so what moves is stretched on its way.`,move:`Move`,candidate:`To check`,candidateText:`The quote expires on another day than the customer wrote. Check with the owner before you send it.`}}),B={width:360,maxWidth:`100%`,minHeight:72,padding:`var(--space-8) var(--space-10)`,overflow:`hidden`};function V({open:e}){let t=f(z);return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(o.strong,{layout:`position`,children:t.candidate}),(0,w.jsx)(N,{initial:!1,mode:`popLayout`,children:e&&(0,w.jsx)(o.p,{layout:`position`,initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},style:{margin:`var(--space-4) 0 0`},children:t.candidateText})})]})}function H(){let t=f(z),[n,i]=(0,b.useState)(!1),a=L();return(0,w.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`minmax(0, 1fr)`,justifyItems:`center`,gap:`var(--space-8)`},children:[(0,w.jsx)(r,{tone:`ghost`,onClick:()=>i(!n),children:t.toggle}),(0,w.jsx)(l,{tone:`accent`,radius:`control`,style:B,render:(0,w.jsx)(o.section,{layout:!0,transition:e,...a}),children:(0,w.jsx)(V,{open:n})})]})}function U(){let t=f(z),[n,i]=(0,b.useState)(!1),a=L();return(0,w.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`minmax(0, 1fr)`,justifyItems:`center`,gap:`var(--space-8)`},children:[(0,w.jsx)(r,{tone:`ghost`,onClick:()=>i(!n),children:t.toggle}),(0,w.jsx)(`span`,{children:t.with}),(0,w.jsx)(l,{tone:`accent`,radius:`control`,style:B,render:(0,w.jsx)(o.section,{layout:!0,transition:e,...a}),children:(0,w.jsx)(V,{open:n})}),(0,w.jsx)(`span`,{children:t.without}),(0,w.jsx)(l,{tone:`accent`,radius:`control`,style:B,render:(0,w.jsx)(o.section,{layout:!0,transition:e}),children:(0,w.jsx)(V,{open:n})})]})}var W={width:48,height:28,borderRadius:`var(--radius-button-compact)`,cornerShape:`squircle`,background:`var(--color-accent)`};function G(){let t=f(z),[i,a]=(0,b.useState)(!1);return(0,w.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`minmax(0, 1fr)`,justifyItems:`start`,gap:`var(--space-4)`,width:328},children:[(0,w.jsx)(o.span,{style:W,initial:!1,animate:{x:i?280:0},transition:e}),(0,w.jsx)(o.span,{style:W,initial:!1,animate:{x:i?280:0},transition:n}),(0,w.jsx)(r,{tone:`ghost`,onClick:()=>a(!i),children:t.move})]})}function K(){let e=f(z);return(0,w.jsxs)(u,{children:[(0,w.jsx)(_,{id:`basic`,code:{ja:`import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Button } from "./ui/button";
import { leading } from "./ui/glide";
import { useSteadyCorners } from "./ui/steady-corners";
import { Surface } from "./ui/surface";

const box = {
  width: 360,
  maxWidth: "100%",
  minHeight: 72,
  padding: "var(--space-8) var(--space-10)",
  overflow: "hidden",
} as const;

function Content({ open }: { readonly open: boolean }) {
  return (
    <>
      <motion.strong layout="position">確認候補</motion.strong>
      <AnimatePresence initial={false} mode="popLayout">
        {open && (
          <motion.p
            layout="position"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ margin: "var(--space-4) 0 0" }}
          >
            見積もりの有効期限が、先方の回答と食い違っています。送付する前に、担当者へ確認してください。
          </motion.p>
        )}
      </AnimatePresence>
    </>
  );
}

export function Basic() {
  const [open, setOpen] = useState(false);
  const corners = useSteadyCorners<HTMLElement>();
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "center",
        gap: "var(--space-8)",
      }}
    >
      <Button tone="ghost" onClick={() => setOpen(!open)}>
        開閉する
      </Button>
      <Surface
        tone="accent"
        radius="control"
        style={box}
        render={<motion.section layout transition={leading} {...corners} />}
      >
        <Content open={open} />
      </Surface>
    </div>
  );
}`,zh:`import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Button } from "./ui/button";
import { leading } from "./ui/glide";
import { useSteadyCorners } from "./ui/steady-corners";
import { Surface } from "./ui/surface";

const box = {
  width: 360,
  maxWidth: "100%",
  minHeight: 72,
  padding: "var(--space-8) var(--space-10)",
  overflow: "hidden",
} as const;

function Content({ open }: { readonly open: boolean }) {
  return (
    <>
      <motion.strong layout="position">待确认事项</motion.strong>
      <AnimatePresence initial={false} mode="popLayout">
        {open && (
          <motion.p
            layout="position"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ margin: "var(--space-4) 0 0" }}
          >
            报价的有效期与对方的答复不一致。发送之前，请先与负责人确认。
          </motion.p>
        )}
      </AnimatePresence>
    </>
  );
}

export function Basic() {
  const [open, setOpen] = useState(false);
  const corners = useSteadyCorners<HTMLElement>();
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "center",
        gap: "var(--space-8)",
      }}
    >
      <Button tone="ghost" onClick={() => setOpen(!open)}>
        展开或收起
      </Button>
      <Surface
        tone="accent"
        radius="control"
        style={box}
        render={<motion.section layout transition={leading} {...corners} />}
      >
        <Content open={open} />
      </Surface>
    </div>
  );
}`,en:`import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Button } from "./ui/button";
import { leading } from "./ui/glide";
import { useSteadyCorners } from "./ui/steady-corners";
import { Surface } from "./ui/surface";

const box = {
  width: 360,
  maxWidth: "100%",
  minHeight: 72,
  padding: "var(--space-8) var(--space-10)",
  overflow: "hidden",
} as const;

function Content({ open }: { readonly open: boolean }) {
  return (
    <>
      <motion.strong layout="position">To check</motion.strong>
      <AnimatePresence initial={false} mode="popLayout">
        {open && (
          <motion.p
            layout="position"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ margin: "var(--space-4) 0 0" }}
          >
            The quote expires on another day than the customer wrote. Check with
            the owner before you send it.
          </motion.p>
        )}
      </AnimatePresence>
    </>
  );
}

export function Basic() {
  const [open, setOpen] = useState(false);
  const corners = useSteadyCorners<HTMLElement>();
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "center",
        gap: "var(--space-8)",
      }}
    >
      <Button tone="ghost" onClick={() => setOpen(!open)}>
        Open and close
      </Button>
      <Surface
        tone="accent"
        radius="control"
        style={box}
        render={<motion.section layout transition={leading} {...corners} />}
      >
        <Content open={open} />
      </Surface>
    </div>
  );
}`},needs:[`button`,`glide`,`surface`],title:e.corners,note:e.cornersNote,of:H}),(0,w.jsx)(_,{id:`compared`,code:{ja:`import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Button } from "./ui/button";
import { leading } from "./ui/glide";
import { useSteadyCorners } from "./ui/steady-corners";
import { Surface } from "./ui/surface";

const box = {
  width: 360,
  maxWidth: "100%",
  minHeight: 72,
  padding: "var(--space-8) var(--space-10)",
  overflow: "hidden",
} as const;

function Content({ open }: { readonly open: boolean }) {
  return (
    <>
      <motion.strong layout="position">確認候補</motion.strong>
      <AnimatePresence initial={false} mode="popLayout">
        {open && (
          <motion.p
            layout="position"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ margin: "var(--space-4) 0 0" }}
          >
            見積もりの有効期限が、先方の回答と食い違っています。送付する前に、担当者へ確認してください。
          </motion.p>
        )}
      </AnimatePresence>
    </>
  );
}

export function Compared() {
  const [open, setOpen] = useState(false);
  const corners = useSteadyCorners<HTMLElement>();
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "center",
        gap: "var(--space-8)",
      }}
    >
      <Button tone="ghost" onClick={() => setOpen(!open)}>
        開閉する
      </Button>
      <span>あり</span>
      <Surface
        tone="accent"
        radius="control"
        style={box}
        render={<motion.section layout transition={leading} {...corners} />}
      >
        <Content open={open} />
      </Surface>
      <span>なし</span>
      <Surface
        tone="accent"
        radius="control"
        style={box}
        render={<motion.section layout transition={leading} />}
      >
        <Content open={open} />
      </Surface>
    </div>
  );
}`,zh:`import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Button } from "./ui/button";
import { leading } from "./ui/glide";
import { useSteadyCorners } from "./ui/steady-corners";
import { Surface } from "./ui/surface";

const box = {
  width: 360,
  maxWidth: "100%",
  minHeight: 72,
  padding: "var(--space-8) var(--space-10)",
  overflow: "hidden",
} as const;

function Content({ open }: { readonly open: boolean }) {
  return (
    <>
      <motion.strong layout="position">待确认事项</motion.strong>
      <AnimatePresence initial={false} mode="popLayout">
        {open && (
          <motion.p
            layout="position"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ margin: "var(--space-4) 0 0" }}
          >
            报价的有效期与对方的答复不一致。发送之前，请先与负责人确认。
          </motion.p>
        )}
      </AnimatePresence>
    </>
  );
}

export function Compared() {
  const [open, setOpen] = useState(false);
  const corners = useSteadyCorners<HTMLElement>();
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "center",
        gap: "var(--space-8)",
      }}
    >
      <Button tone="ghost" onClick={() => setOpen(!open)}>
        展开或收起
      </Button>
      <span>有</span>
      <Surface
        tone="accent"
        radius="control"
        style={box}
        render={<motion.section layout transition={leading} {...corners} />}
      >
        <Content open={open} />
      </Surface>
      <span>没有</span>
      <Surface
        tone="accent"
        radius="control"
        style={box}
        render={<motion.section layout transition={leading} />}
      >
        <Content open={open} />
      </Surface>
    </div>
  );
}`,en:`import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Button } from "./ui/button";
import { leading } from "./ui/glide";
import { useSteadyCorners } from "./ui/steady-corners";
import { Surface } from "./ui/surface";

const box = {
  width: 360,
  maxWidth: "100%",
  minHeight: 72,
  padding: "var(--space-8) var(--space-10)",
  overflow: "hidden",
} as const;

function Content({ open }: { readonly open: boolean }) {
  return (
    <>
      <motion.strong layout="position">To check</motion.strong>
      <AnimatePresence initial={false} mode="popLayout">
        {open && (
          <motion.p
            layout="position"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ margin: "var(--space-4) 0 0" }}
          >
            The quote expires on another day than the customer wrote. Check with
            the owner before you send it.
          </motion.p>
        )}
      </AnimatePresence>
    </>
  );
}

export function Compared() {
  const [open, setOpen] = useState(false);
  const corners = useSteadyCorners<HTMLElement>();
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "center",
        gap: "var(--space-8)",
      }}
    >
      <Button tone="ghost" onClick={() => setOpen(!open)}>
        Open and close
      </Button>
      <span>With</span>
      <Surface
        tone="accent"
        radius="control"
        style={box}
        render={<motion.section layout transition={leading} {...corners} />}
      >
        <Content open={open} />
      </Surface>
      <span>Without</span>
      <Surface
        tone="accent"
        radius="control"
        style={box}
        render={<motion.section layout transition={leading} />}
      >
        <Content open={open} />
      </Surface>
    </div>
  );
}`},needs:[`button`,`glide`,`surface`],title:e.compared,of:U}),(0,w.jsx)(_,{id:`lead-and-trail`,code:{ja:`import { motion } from "motion/react";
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
}`},needs:[`button`,`glide`],title:e.glide,note:e.glideNote,of:G})]})}export{K as default,R as meta};