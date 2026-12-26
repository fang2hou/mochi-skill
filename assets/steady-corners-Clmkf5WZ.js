import{$c as e,Ca as t,Fs as n,Ms as r,Ps as i,Qc as a,Sa as o,ba as s,ci as c,da as l,dr as u,fa as d,fi as f,fr as p,la as m,ma as h,pa as g,pc as _,ui as v,xa as y}from"./index-BarDOCiV.js";var b=e(a(),1);function x(e,t){if(typeof e==`function`)return e(t);e!=null&&(e.current=t)}function S(...e){return t=>{let n=!1,r=e.map(e=>{let r=x(e,t);return!n&&typeof r==`function`&&(n=!0),r});if(n)return()=>{for(let t=0;t<r.length;t++){let n=r[t];typeof n==`function`?n():x(e[t],null)}}}}function C(...e){return b.useCallback(S(...e),e)}var w=_(),T=e=>{let{width:t,height:n}=e?.getBoundingClientRect()||{};return[t/e?.offsetWidth||1,n/e?.offsetHeight||1]},E=e=>{let{left:t,top:n}=e.getBoundingClientRect(),r=e;for(;r=r.parentElement||r.parentNode?.host;){let{scrollLeft:e,scrollTop:i}=r;if(e||i){let[a,o]=T(r);t+=e*a,n+=i*o}if(getComputedStyle(r).position===`fixed`)break}let[i,a]=T(e.offsetParent);return[t/i,n/a]},D=class extends b.Component{getSnapshotBeforeUpdate(e){let t=this.props.getElement();if(h(t)&&e.isPresent&&!this.props.isPresent&&this.props.pop!==!1){let e=t.offsetParent,n=h(e)&&e.offsetWidth||0,r=h(e)&&e.offsetHeight||0,i=getComputedStyle(t),a=this.props.sizeRef.current;a.height=parseFloat(i.height),a.width=parseFloat(i.width),a.top=t.offsetTop,a.left=t.offsetLeft,a.right=n-a.width-a.left,a.bottom=r-a.height-a.top,a.direction=i.direction,a.point=E(t)}return null}componentDidUpdate(){}render(){return this.props.children}};function O({children:e,isPresent:t,anchorX:n,anchorY:r,root:i,pop:a,popNode:o}){let s=(0,b.useId)(),c=(0,b.useRef)(null),l=(0,b.useRef)({width:0,height:0,top:0,left:0,right:0,bottom:0,direction:`ltr`}),{nonce:u}=(0,b.useContext)(d),f=C(c,a===!1?void 0:e.props?.ref??e?.ref),p=()=>c.current||o?.current?.current,m=e=>{let{width:t,height:i,top:a,left:o,right:c,bottom:u,direction:d}=l.current,f=d===`rtl`,p=n===`left`?f?`right:${c}`:`left:${o}`:f?`left:${o}`:`right:${c}`,m=r===`bottom`?`bottom:${u}`:`top:${a}`;e?.insertRule(`[data-motion-pop-id="${s}"]{position:absolute!important;width:${t}px!important;height:${i}px!important;${p}px!important;${m}px!important}`)};return(0,b.useInsertionEffect)(()=>{let{width:e,height:n}=l.current,r=p();if(t||a===!1||!r||!e||!n)return;r.dataset.motionPopId=s;let o=r.ownerDocument,c=o.createElement(`style`);u&&(c.nonce=u);let d=i??o.head;d.appendChild(c),m(c.sheet);let f=0,h=0;return g.setup(()=>{let[e,t]=E(r);f=l.current.point[0]-e,h=l.current.point[1]-t}),g.read(()=>{let{sheet:e}=c;if(!e||!f&&!h)return;let t=l.current;t.left+=f,t.right-=f,t.top+=h,t.bottom-=h,e.deleteRule(0),m(e)}),()=>{r.removeAttribute(`data-motion-pop-id`),d.contains(c)&&d.removeChild(c)}},[t]),(0,w.jsx)(D,{isPresent:t,getElement:p,sizeRef:l,pop:a,children:a===!1?e:b.cloneElement(e,{ref:f})})}var k=({children:e,initial:t,isPresent:n,onExitComplete:r,custom:i,presenceAffectsLayout:a,mode:c,anchorX:l,anchorY:u,root:d})=>{let f=o(A),p=(0,b.useId)(),m=(0,b.useRef)(),h=(0,b.useRef)(n),g=(0,b.useRef)(r);y(()=>{h.current=n,g.current=r});let _=!0,v=(0,b.useMemo)(()=>(_=!1,{id:p,initial:t,isPresent:n,custom:i,onExitComplete:e=>{f.set(e,!0);for(let e of f.values())if(!e)return;r&&r()},register:(e,t)=>(f.set(e,!1),t&&t.parent?.presenceContext?.id!==p&&(m.current=t),()=>{f.delete(e),!h.current&&!f.size&&g.current?.()})}),[n,f,r]);return a&&_&&(v={...v}),(0,b.useMemo)(()=>{f.forEach((e,t)=>f.set(t,!1))},[n]),b.useEffect(()=>{!n&&!f.size&&r&&r()},[n]),e=(0,w.jsx)(O,{pop:c===`popLayout`,isPresent:n,anchorX:l,anchorY:u,root:d,popNode:m,children:e}),(0,w.jsx)(s.Provider,{value:v,children:e})};function A(){return new Map}var j=e=>e.key||``;function M(e){let t=[];return b.Children.forEach(e,e=>{(0,b.isValidElement)(e)&&t.push(e)}),t}var N=({children:e,custom:n,initial:r=!0,onExitComplete:i,presenceAffectsLayout:a=!0,mode:s=`sync`,propagate:c=!1,anchorX:u=`left`,anchorY:d=`top`,root:f})=>{let[p,m]=l(c),h=(0,b.useMemo)(()=>M(e),[e]),g=c&&!p?[]:h.map(j),_=(0,b.useRef)(!0),v=o(()=>new Map),x=(0,b.useRef)(new Set),[S,C]=(0,b.useState)(h),[T,E]=(0,b.useState)(h);y(()=>{c&&!p&&!T.length&&m?.()},[p,c,T.length,m]);let D=(0,b.useRef)();(0,b.useEffect)(()=>()=>{let e=D.current;D.current=void 0,e?.()},[T]),y(()=>{_.current=!1;for(let e=0;e<T.length;e++){let t=j(T[e]);g.includes(t)?(v.delete(t),x.current.delete(t)):v.get(t)!==!0&&v.set(t,!1)}},[T,g.length,g.join(`-`)]);let O=[];if(h!==S){let e=[...h],t=0;for(let n of T){let r=g.indexOf(j(n));r===-1?(e.splice(t++,0,n),O.push(n)):t=r+O.length+1}return O.every(e=>v.get(j(e)))?e=h:s===`wait`&&(e=O),E(M(e)),C(h),null}let{forceRender:A}=(0,b.useContext)(t);return(0,w.jsx)(w.Fragment,{children:T.map(e=>{let t=j(e),o=c&&!p?!1:h===T||g.includes(t);return(0,w.jsx)(k,{isPresent:o,initial:!_.current||r?void 0:!1,custom:n,presenceAffectsLayout:a,mode:s,root:f,onExitComplete:o?void 0:()=>{if(x.current.has(t))return;if(v.has(t))x.current.add(t),v.set(t,!0);else return;let e=!0;v.forEach(t=>{t||(e=!1)}),e&&(A?.(),C([]),c&&m?.(),D.current=i)},anchorX:u,anchorY:d,children:e},t)})})},P=[`borderTopLeftRadius`,`borderTopRightRadius`,`borderBottomRightRadius`,`borderBottomLeftRadius`];function F(e){let t=(e.ownerDocument.defaultView??window).getComputedStyle(e),[n,r,i,a]=P.map(e=>Number.parseFloat(t[e])),o={borderTopLeftRadius:n??0,borderTopRightRadius:r??0,borderBottomRightRadius:i??0,borderBottomLeftRadius:a??0};return P.some(e=>o[e]>0)?o:void 0}var I=(e,t)=>e===t||e!==void 0&&t!==void 0&&P.every(n=>e[n]===t[n]);function L(e){let[t,n]=(0,b.useState)();return{ref:(0,b.useCallback)(t=>{if(typeof e==`function`?e(t):e!=null&&(e.current=t),t===null)return;let r=F(t);n(e=>I(e,r)?e:r)},[e]),style:t}}var R={title:{ja:`変わらない角丸`,zh:`稳定的圆角`,en:`Steady corners`},group:`motion`,order:1},z=c({ja:{compared:`使わない場合と比べる`,corners:`伸び縮みしても変わらない角`,cornersNote:`Motion の layout アニメーションは箱を引き伸ばしますが、角の形は最後まで変わりません。`,with:`あり`,without:`なし`,toggle:`開閉する`,glide:`先に着く縁と、あとから着く縁`,glideNote:`前の縁が先に着くので、動くものは途中で伸びて見えます。`,move:`動かす`,candidate:`確認候補`,candidateText:`見積もりの有効期限が、先方の回答と食い違っています。送付する前に、担当者へ確認してください。`},zh:{compared:`与不使用时对比`,corners:`伸缩时圆角不变`,cornersNote:`Motion 的 layout 动画会拉伸盒子，圆角在整个过程中保持原样。`,with:`有`,without:`没有`,toggle:`展开或收起`,glide:`先到与后到的边`,glideNote:`前缘先到，移动的东西会在途中伸长。`,move:`移动`,candidate:`待确认事项`,candidateText:`报价的有效期与对方的答复不一致。发送之前，请先与负责人确认。`},en:{compared:`With and without`,corners:`Corners that hold while the box stretches`,cornersNote:`A layout animation of Motion stretches the box; the corners keep their shape all the way.`,with:`With`,without:`Without`,toggle:`Open and close`,glide:`The edge that leads and the edge that follows`,glideNote:`The front edge arrives first, so what moves is stretched on its way.`,move:`Move`,candidate:`To check`,candidateText:`The quote expires on another day than the customer wrote. Check with the owner before you send it.`}}),B={width:360,maxWidth:`100%`,minHeight:72,padding:`var(--space-8) var(--space-10)`,overflow:`hidden`};function V({open:e}){let t=v(z);return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(m.strong,{layout:`position`,children:t.candidate}),(0,w.jsx)(N,{initial:!1,mode:`popLayout`,children:e&&(0,w.jsx)(m.p,{layout:`position`,initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},style:{margin:`var(--space-4) 0 0`},children:t.candidateText})})]})}function H(){let e=v(z),[t,i]=(0,b.useState)(!1),a=L();return(0,w.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`minmax(0, 1fr)`,justifyItems:`center`,gap:`var(--space-8)`},children:[(0,w.jsx)(n,{tone:`ghost`,onClick:()=>i(!t),children:e.toggle}),(0,w.jsx)(f,{tone:`accent`,radius:`control`,style:B,render:(0,w.jsx)(m.section,{layout:!0,transition:r,...a}),children:(0,w.jsx)(V,{open:t})})]})}function U(){let e=v(z),[t,i]=(0,b.useState)(!1),a=L();return(0,w.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`minmax(0, 1fr)`,justifyItems:`center`,gap:`var(--space-8)`},children:[(0,w.jsx)(n,{tone:`ghost`,onClick:()=>i(!t),children:e.toggle}),(0,w.jsx)(`span`,{children:e.with}),(0,w.jsx)(f,{tone:`accent`,radius:`control`,style:B,render:(0,w.jsx)(m.section,{layout:!0,transition:r,...a}),children:(0,w.jsx)(V,{open:t})}),(0,w.jsx)(`span`,{children:e.without}),(0,w.jsx)(f,{tone:`accent`,radius:`control`,style:B,render:(0,w.jsx)(m.section,{layout:!0,transition:r}),children:(0,w.jsx)(V,{open:t})})]})}var W={width:48,height:28,borderRadius:`var(--radius-button-compact)`,cornerShape:`squircle`,background:`var(--color-accent)`};function G(){let e=v(z),[t,a]=(0,b.useState)(!1);return(0,w.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`minmax(0, 1fr)`,justifyItems:`start`,gap:`var(--space-4)`,width:328},children:[(0,w.jsx)(m.span,{style:W,initial:!1,animate:{x:t?280:0},transition:r}),(0,w.jsx)(m.span,{style:W,initial:!1,animate:{x:t?280:0},transition:i}),(0,w.jsx)(n,{tone:`ghost`,onClick:()=>a(!t),children:e.move})]})}function K(){let e=v(z);return(0,w.jsxs)(p,{children:[(0,w.jsx)(u,{id:`basic`,code:{ja:`import { AnimatePresence, motion } from "motion/react";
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
}`},needs:{parts:[`button`,`glide`,`surface`],packages:[]},title:e.corners,note:e.cornersNote,of:H}),(0,w.jsx)(u,{id:`compared`,code:{ja:`import { AnimatePresence, motion } from "motion/react";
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
}`},needs:{parts:[`button`,`glide`,`surface`],packages:[]},title:e.compared,of:U}),(0,w.jsx)(u,{id:`lead-and-trail`,code:{ja:`import { motion } from "motion/react";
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