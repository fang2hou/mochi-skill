import{Lc as e,Rc as t,Ss as n,Ts as r,aa as i,ei as a,fa as o,ha as s,ia as c,ma as l,ni as u,o as d,oa as f,pa as p,ra as m,rc as h,s as g,ta as _,ws as v}from"./index-D3EcfAKz.js";var y=t(e(),1);function b(e,t){if(typeof e==`function`)return e(t);e!=null&&(e.current=t)}function x(...e){return t=>{let n=!1,r=e.map(e=>{let r=b(e,t);return!n&&typeof r==`function`&&(n=!0),r});if(n)return()=>{for(let t=0;t<r.length;t++){let n=r[t];typeof n==`function`?n():b(e[t],null)}}}}function S(...e){return y.useCallback(x(...e),e)}var C=h(),w=e=>{let{width:t,height:n}=e?.getBoundingClientRect()||{};return[t/e?.offsetWidth||1,n/e?.offsetHeight||1]},T=e=>{let{left:t,top:n}=e.getBoundingClientRect(),r=e;for(;r=r.parentElement||r.parentNode?.host;){let{scrollLeft:e,scrollTop:i}=r;if(e||i){let[a,o]=w(r);t+=e*a,n+=i*o}if(getComputedStyle(r).position===`fixed`)break}let[i,a]=w(e.offsetParent);return[t/i,n/a]},E=class extends y.Component{getSnapshotBeforeUpdate(e){let t=this.props.getElement();if(f(t)&&e.isPresent&&!this.props.isPresent&&this.props.pop!==!1){let e=t.offsetParent,n=f(e)&&e.offsetWidth||0,r=f(e)&&e.offsetHeight||0,i=getComputedStyle(t),a=this.props.sizeRef.current;a.height=parseFloat(i.height),a.width=parseFloat(i.width),a.top=t.offsetTop,a.left=t.offsetLeft,a.right=n-a.width-a.left,a.bottom=r-a.height-a.top,a.direction=i.direction,a.point=T(t)}return null}componentDidUpdate(){}render(){return this.props.children}};function D({children:e,isPresent:t,anchorX:n,anchorY:r,root:a,pop:o,popNode:s}){let l=(0,y.useId)(),u=(0,y.useRef)(null),d=(0,y.useRef)({width:0,height:0,top:0,left:0,right:0,bottom:0,direction:`ltr`}),{nonce:f}=(0,y.useContext)(c),p=S(u,o===!1?void 0:e.props?.ref??e?.ref),m=()=>u.current||s?.current?.current,h=e=>{let{width:t,height:i,top:a,left:o,right:s,bottom:c,direction:u}=d.current,f=u===`rtl`,p=n===`left`?f?`right:${s}`:`left:${o}`:f?`left:${o}`:`right:${s}`,m=r===`bottom`?`bottom:${c}`:`top:${a}`;e?.insertRule(`[data-motion-pop-id="${l}"]{position:absolute!important;width:${t}px!important;height:${i}px!important;${p}px!important;${m}px!important}`)};return(0,y.useInsertionEffect)(()=>{let{width:e,height:n}=d.current,r=m();if(t||o===!1||!r||!e||!n)return;r.dataset.motionPopId=l;let s=r.ownerDocument,c=s.createElement(`style`);f&&(c.nonce=f);let u=a??s.head;u.appendChild(c),h(c.sheet);let p=0,g=0;return i.setup(()=>{let[e,t]=T(r);p=d.current.point[0]-e,g=d.current.point[1]-t}),i.read(()=>{let{sheet:e}=c;if(!e||!p&&!g)return;let t=d.current;t.left+=p,t.right-=p,t.top+=g,t.bottom-=g,e.deleteRule(0),h(e)}),()=>{r.removeAttribute(`data-motion-pop-id`),u.contains(c)&&u.removeChild(c)}},[t]),(0,C.jsx)(E,{isPresent:t,getElement:m,sizeRef:d,pop:o,children:o===!1?e:y.cloneElement(e,{ref:p})})}var O=({children:e,initial:t,isPresent:n,onExitComplete:r,custom:i,presenceAffectsLayout:a,mode:s,anchorX:c,anchorY:u,root:d})=>{let f=l(k),m=(0,y.useId)(),h=(0,y.useRef)(),g=(0,y.useRef)(n),_=(0,y.useRef)(r);p(()=>{g.current=n,_.current=r});let v=!0,b=(0,y.useMemo)(()=>(v=!1,{id:m,initial:t,isPresent:n,custom:i,onExitComplete:e=>{f.set(e,!0);for(let e of f.values())if(!e)return;r&&r()},register:(e,t)=>(f.set(e,!1),t&&t.parent?.presenceContext?.id!==m&&(h.current=t),()=>{f.delete(e),!g.current&&!f.size&&_.current?.()})}),[n,f,r]);return a&&v&&(b={...b}),(0,y.useMemo)(()=>{f.forEach((e,t)=>f.set(t,!1))},[n]),y.useEffect(()=>{!n&&!f.size&&r&&r()},[n]),e=(0,C.jsx)(D,{pop:s===`popLayout`,isPresent:n,anchorX:c,anchorY:u,root:d,popNode:h,children:e}),(0,C.jsx)(o.Provider,{value:b,children:e})};function k(){return new Map}var A=e=>e.key||``;function j(e){let t=[];return y.Children.forEach(e,e=>{(0,y.isValidElement)(e)&&t.push(e)}),t}var M=({children:e,custom:t,initial:n=!0,onExitComplete:r,presenceAffectsLayout:i=!0,mode:a=`sync`,propagate:o=!1,anchorX:c=`left`,anchorY:u=`top`,root:d})=>{let[f,h]=m(o),g=(0,y.useMemo)(()=>j(e),[e]),_=o&&!f?[]:g.map(A),v=(0,y.useRef)(!0),b=l(()=>new Map),x=(0,y.useRef)(new Set),[S,w]=(0,y.useState)(g),[T,E]=(0,y.useState)(g);p(()=>{o&&!f&&!T.length&&h?.()},[f,o,T.length,h]);let D=(0,y.useRef)();(0,y.useEffect)(()=>()=>{let e=D.current;D.current=void 0,e?.()},[T]),p(()=>{v.current=!1;for(let e=0;e<T.length;e++){let t=A(T[e]);_.includes(t)?(b.delete(t),x.current.delete(t)):b.get(t)!==!0&&b.set(t,!1)}},[T,_.length,_.join(`-`)]);let k=[];if(g!==S){let e=[...g],t=0;for(let n of T){let r=_.indexOf(A(n));r===-1?(e.splice(t++,0,n),k.push(n)):t=r+k.length+1}return k.every(e=>b.get(A(e)))?e=g:a===`wait`&&(e=k),E(j(e)),w(g),null}let{forceRender:M}=(0,y.useContext)(s);return(0,C.jsx)(C.Fragment,{children:T.map(e=>{let s=A(e),l=o&&!f?!1:g===T||_.includes(s);return(0,C.jsx)(O,{isPresent:l,initial:!v.current||n?void 0:!1,custom:t,presenceAffectsLayout:i,mode:a,root:d,onExitComplete:l?void 0:()=>{if(x.current.has(s))return;if(b.has(s))x.current.add(s),b.set(s,!0);else return;let e=!0;b.forEach(t=>{t||(e=!1)}),e&&(M?.(),w([]),o&&h?.(),D.current=r)},anchorX:c,anchorY:u,children:e},s)})})},N=[`borderTopLeftRadius`,`borderTopRightRadius`,`borderBottomRightRadius`,`borderBottomLeftRadius`];function P(e){let t=(e.ownerDocument.defaultView??window).getComputedStyle(e),[n,r,i,a]=N.map(e=>Number.parseFloat(t[e])),o={borderTopLeftRadius:n??0,borderTopRightRadius:r??0,borderBottomRightRadius:i??0,borderBottomLeftRadius:a??0};return N.some(e=>o[e]>0)?o:void 0}var F=(e,t)=>e===t||e!==void 0&&t!==void 0&&N.every(n=>e[n]===t[n]);function I(e){let[t,n]=(0,y.useState)();return{ref:(0,y.useCallback)(t=>{if(typeof e==`function`?e(t):e!=null&&(e.current=t),t===null)return;let r=P(t);n(e=>F(e,r)?e:r)},[e]),style:t}}var L={title:{ja:`変わらない角丸`,zh:`稳定的圆角`,en:`Steady corners`},group:`motion`,order:1},R=a({ja:{corners:`伸び縮みしても変わらない角`,cornersNote:`Motion の layout アニメーションは箱を引き伸ばしますが、角の形は最後まで変わりません。`,with:`あり`,without:`なし`,toggle:`開閉する`,glide:`先に着く縁と、あとから着く縁`,glideNote:`前の縁が先に着くので、動くものは途中で伸びて見えます。`,move:`動かす`,candidate:`確認候補`,candidateText:`見積もりの有効期限が、先方の回答と食い違っています。送付する前に、担当者へ確認してください。`},zh:{corners:`伸缩时圆角不变`,cornersNote:`Motion 的 layout 动画会拉伸盒子，圆角在整个过程中保持原样。`,with:`有`,without:`没有`,toggle:`展开或收起`,glide:`先到与后到的边`,glideNote:`前缘先到，移动的东西会在途中伸长。`,move:`移动`,candidate:`待确认事项`,candidateText:`报价的有效期与对方的答复不一致。发送之前，请先与负责人确认。`},en:{corners:`Corners that hold while the box stretches`,cornersNote:`A layout animation of Motion stretches the box; the corners keep their shape all the way.`,with:`With`,without:`Without`,toggle:`Open and close`,glide:`The edge that leads and the edge that follows`,glideNote:`The front edge arrives first, so what moves is stretched on its way.`,move:`Move`,candidate:`To check`,candidateText:`The quote expires on another day than the customer wrote. Check with the owner before you send it.`}});function z(){let e=u(R),[t,i]=(0,y.useState)(!1),[a,o]=(0,y.useState)(!1),s=I();return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(g,{title:e.corners,props:[`useSteadyCorners`],note:e.cornersNote,code:{ja:`import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Button } from "./ui/button";
import { leading } from "./ui/glide";
import { useSteadyCorners } from "./ui/steady-corners";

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
          >
            見積もりの有効期限が、先方の回答と食い違っています。送付する前に、担当者へ確認してください。
          </motion.p>
        )}
      </AnimatePresence>
    </>
  );
}

const [open, setOpen] = useState(false);
const corners = useSteadyCorners<HTMLElement>();

<motion.section
  layout
  {...corners}
  transition={leading}
>
  <Content open={open} />
</motion.section>

<motion.section
  layout
  transition={leading}
>
  <Content open={open} />
</motion.section>

<Button tone="ghost" onClick={() => setOpen((now) => !now)}>
  開閉する
</Button>`,zh:`import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Button } from "./ui/button";
import { leading } from "./ui/glide";
import { useSteadyCorners } from "./ui/steady-corners";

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
          >
            报价的有效期与对方的答复不一致。发送之前，请先与负责人确认。
          </motion.p>
        )}
      </AnimatePresence>
    </>
  );
}

const [open, setOpen] = useState(false);
const corners = useSteadyCorners<HTMLElement>();

<motion.section
  layout
  {...corners}
  transition={leading}
>
  <Content open={open} />
</motion.section>

<motion.section
  layout
  transition={leading}
>
  <Content open={open} />
</motion.section>

<Button tone="ghost" onClick={() => setOpen((now) => !now)}>
  展开或收起
</Button>`,en:`import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Button } from "./ui/button";
import { leading } from "./ui/glide";
import { useSteadyCorners } from "./ui/steady-corners";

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
          >
            The quote expires on another day than the customer wrote. Check with the owner before you send it.
          </motion.p>
        )}
      </AnimatePresence>
    </>
  );
}

const [open, setOpen] = useState(false);
const corners = useSteadyCorners<HTMLElement>();

<motion.section
  layout
  {...corners}
  transition={leading}
>
  <Content open={open} />
</motion.section>

<motion.section
  layout
  transition={leading}
>
  <Content open={open} />
</motion.section>

<Button tone="ghost" onClick={() => setOpen((now) => !now)}>
  Open and close
</Button>`},children:[(0,C.jsx)(d,{label:e.with,children:(0,C.jsx)(_.section,{layout:!0,...s,className:`pv-steady-card`,transition:n,children:(0,C.jsx)(B,{open:t})})}),(0,C.jsx)(d,{label:e.without,children:(0,C.jsx)(_.section,{layout:!0,className:`pv-steady-card`,transition:n,children:(0,C.jsx)(B,{open:t})})}),(0,C.jsx)(d,{children:(0,C.jsx)(r,{tone:`ghost`,onClick:()=>i(e=>!e),children:e.toggle})})]}),(0,C.jsxs)(g,{title:e.glide,props:[`leading`,`trailing`],note:e.glideNote,code:{ja:`import { motion } from "motion/react";
import { useState } from "react";
import { Button } from "./ui/button";
import { leading, trailing } from "./ui/glide";

const [far, setFar] = useState(false);

<div>
  <motion.span
    initial={false}
    animate={{ x: far ? 280 : 0 }}
    transition={leading}
  />
  <motion.span
    initial={false}
    animate={{ x: far ? 280 : 0 }}
    transition={trailing}
  />
</div>

  <Button tone="ghost" onClick={() => setFar((now) => !now)}>
    動かす
  </Button>`,zh:`import { motion } from "motion/react";
import { useState } from "react";
import { Button } from "./ui/button";
import { leading, trailing } from "./ui/glide";

const [far, setFar] = useState(false);

<div>
  <motion.span
    initial={false}
    animate={{ x: far ? 280 : 0 }}
    transition={leading}
  />
  <motion.span
    initial={false}
    animate={{ x: far ? 280 : 0 }}
    transition={trailing}
  />
</div>

  <Button tone="ghost" onClick={() => setFar((now) => !now)}>
    移动
  </Button>`,en:`import { motion } from "motion/react";
import { useState } from "react";
import { Button } from "./ui/button";
import { leading, trailing } from "./ui/glide";

const [far, setFar] = useState(false);

<div>
  <motion.span
    initial={false}
    animate={{ x: far ? 280 : 0 }}
    transition={leading}
  />
  <motion.span
    initial={false}
    animate={{ x: far ? 280 : 0 }}
    transition={trailing}
  />
</div>

  <Button tone="ghost" onClick={() => setFar((now) => !now)}>
    Move
  </Button>`},children:[(0,C.jsxs)(`div`,{className:`pv-steady-track`,children:[(0,C.jsx)(_.span,{className:`pv-steady-dot`,initial:!1,animate:{x:a?280:0},transition:n}),(0,C.jsx)(_.span,{className:`pv-steady-dot`,initial:!1,animate:{x:a?280:0},transition:v})]}),(0,C.jsx)(d,{children:(0,C.jsx)(r,{tone:`ghost`,onClick:()=>o(e=>!e),children:e.move})})]})]})}function B({open:e}){let t=u(R);return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(_.strong,{layout:`position`,children:t.candidate}),(0,C.jsx)(M,{initial:!1,mode:`popLayout`,children:e&&(0,C.jsx)(_.p,{layout:`position`,initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},children:t.candidateText})})]})}export{z as default,L as meta};