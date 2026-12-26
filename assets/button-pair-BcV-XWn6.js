import{t as e}from"./arrow-left-CryC8vJF.js";import{As as t,Hc as n,Kc as r,Ns as i,_a as a,ai as o,ba as s,bs as c,ca as l,da as u,dc as d,dr as f,ei as p,ga as m,ha as h,ii as g,js as _,la as v,li as y,ma as b,qc as x,si as S,ur as C,va as w,xa as T}from"./index-CpuXsXB2.js";function E(...e){let t=!Array.isArray(e[0]),n=t?0:-1,r=e[0+n],i=e[1+n],a=e[2+n],o=e[3+n],s=m(i,a,o);return t?s(r):s}var D=x(r(),1);function O(e){let t=T(()=>h(e)),{isStatic:n}=(0,D.useContext)(u);if(n){let[,n]=(0,D.useState)(e);(0,D.useEffect)(()=>t.on(`change`,n),[])}return t}function k(e,t){let n=O(t()),r=()=>n.set(t());return r(),s(()=>{let t=()=>w.preRender(r,!1,!0),n=e.map(e=>e.on(`change`,t));return r(),()=>{n.forEach(e=>e()),a(r)}}),n}function A(e){b.current=[],e();let t=k(b.current,e);return b.current=void 0,t}function j(e,t,n,r){if(typeof e==`function`)return A(e);if(n!==void 0&&!Array.isArray(n)&&typeof t!=`function`)return N(e,t,n,r);let i=typeof t==`function`?t:E(t,n,r),a=Array.isArray(e)?M(e,i):M([e],([e])=>i(e)),o=Array.isArray(e)?void 0:e.accelerate;if(o&&!o.isTransformed&&typeof t!=`function`&&Array.isArray(n)&&r?.clamp!==!1&&!r?.mixer){let e=r?.ease;a.accelerate={...o,times:[0,...t,1],keyframes:[n[0],...n,n[n.length-1]],isTransformed:!0,...e?{ease:Array.isArray(e)?[e[0],...e]:e}:{}}}return a}function M(e,t){let n=T(()=>[]);return k(e,()=>{n.length=0;let r=e.length;for(let t=0;t<r;t++)n[t]=e[t].get();return t(n)})}function N(e,t,n,r){let i=T(()=>Object.keys(n)),a=T(()=>({}));for(let o of i)a[o]=j(e,t,n[o],r);return a}var P=.62,F=({row:e,gap:t})=>e-t;function I(e,t){let n=e.bare+e.text;return F(e)>=n*2?`wide`:t&&F(e)>=n+e.bare?`narrow`:`stacked`}function L(e){let t=Math.max(e.bare+e.text,F(e)*P);return Math.min(t,F(e)-e.bare)}function R(e,t){return t===void 0?F(e)/2:t===`first`?L(e):F(e)-L(e)}function z(e,t,n){let r=F(e)/2,i=n===`first`?t:F(e)-t,a=L(e)-r;return a<=0?0:Math.min(1,Math.max(0,(i-r)/a))}var B=d(),V=e=>Number.parseFloat(e)||0;function H(e){let t=e.querySelector(`:scope > .ui-button`),n=t?.querySelector(`.ui-icon`);if(!t||!n||e.offsetWidth===0)return;let r=getComputedStyle(t),[i=0,a=0]=Array.from(e.querySelectorAll(`.ui-button-pair__text`),e=>e.offsetWidth+1);return{row:e.offsetWidth,gap:V(getComputedStyle(e).columnGap),bare:V(r.paddingLeft)+V(r.paddingRight)+V(r.borderLeftWidth)+V(r.borderRightWidth)+V(getComputedStyle(n).width),text:Math.max(i,a),first:i,second:a}}function U(e){let t=(e instanceof Element?e.closest(`[data-pair]`):null)?.getAttribute(`data-pair`);return t===`first`||t===`second`?t:void 0}function W({first:e,second:n}){let r=(0,D.useRef)(null),[a,o]=(0,D.useState)(`wide`),[s,u]=(0,D.useState)(),[d,f]=(0,D.useState)(),p=s??d??`second`,m=O(void 0),h=O(0),g=(0,D.useRef)(void 0),y=(0,D.useRef)(void 0);(0,D.useLayoutEffect)(()=>{let e=r.current;if(e===null)return;let n=window.matchMedia(`(hover: hover)`),i=r=>{let i=H(e);if(i===void 0)return;let a=m.get();m.set(i),o(I(i,n.matches));let s=R(i,p);s!==g.current&&(g.current=s,y.current?.stop(),r&&a!==void 0&&!_()?y.current=v(h,s,t):h.jump(s))};i(!0);let a=()=>i(!1),s=new ResizeObserver(a);s.observe(e);for(let t of e.querySelectorAll(`.ui-button-pair__text`))s.observe(t);return n.addEventListener(`change`,a),()=>{s.disconnect(),n.removeEventListener(`change`,a)}},[p,m,h]);let b=e=>()=>{let t=m.get(),n=h.get();return t===void 0?`0px`:`${z(t,n,e)*t[e]}px`},x=j(b(`first`)),S=j(b(`second`)),C=j(()=>`${h.get()}px`),w=(e,{label:t,icon:n,...r})=>(0,B.jsx)(i,{...r,"data-pair":e,"data-grown":p===e||void 0,leading:e===`first`&&(0,B.jsx)(c,{icon:n}),trailing:e===`second`&&(0,B.jsx)(c,{icon:n}),children:(0,B.jsx)(`span`,{className:`ui-button-pair__label`,children:(0,B.jsx)(`span`,{className:`ui-button-pair__text`,children:t})})});return(0,B.jsxs)(l.div,{ref:r,className:`ui-button-pair`,"data-form":a,style:{"--pair-first":C,"--pair-first-text":x,"--pair-second-text":S},onPointerOver:e=>u(t=>U(e.target)??t),onPointerLeave:()=>u(void 0),onFocus:e=>{e.target.matches(`:focus-visible`)&&f(U(e.target))},onBlur:()=>f(void 0),children:[w(`first`,e),w(`second`,n)]})}var G={title:{ja:`ボタンのペア`,zh:`按钮对`,en:`Button pair`},group:`layout`,order:4},K=S({ja:{basic:`基本`,arrow:`片方を矢印にする`,stacked:`上下に並ぶ`,basicNote:`幅が足りれば、二つとも文字で並びます。`,arrowNote:`狭い幅では片方が矢印になり、重ねるかフォーカスすると文字と入れ替わります。`,back:`一覧へ戻る`,start:`会議を開始`,scene:`カードの中で`,prepare:`会議の準備`,prepareText:`確認リストに8件あります。開始してからも追加できます。`,width:`幅を切り替える`},zh:{basic:`基本用法`,arrow:`一个收成箭头`,stacked:`上下排列`,basicNote:`宽度够时，两个按钮都显示文字。`,arrowNote:`较窄时一个收成箭头，悬停或聚焦时箭头与文字互换。`,back:`返回列表`,start:`开始会议`,scene:`在卡片里`,prepare:`会议准备`,prepareText:`确认清单里有 8 项，开始后也能继续添加。`,width:`切换宽度`},en:{basic:`Basic`,arrow:`One as an arrow`,stacked:`One above the other`,basicNote:`With room enough, both show their text.`,arrowNote:`In less room one is an arrow, and hover or focus swaps the arrow and the text.`,back:`Back to the list`,start:`Start meeting`,scene:`In a card`,prepare:`Getting ready`,prepareText:`There are eight things on the checklist. You can add more once it has begun.`,width:`Change the width`}});function q(){let t=y(K);return(0,B.jsx)(`div`,{style:{width:360},children:(0,B.jsx)(W,{first:{label:t.back,icon:e,tone:`ghost`},second:{label:t.start,icon:n,tone:`primary`}})})}function J(){let t=y(K);return(0,B.jsx)(`div`,{style:{width:200},children:(0,B.jsx)(W,{first:{label:t.back,icon:e,tone:`ghost`},second:{label:t.start,icon:n,tone:`primary`}})})}function Y(){let t=y(K);return(0,B.jsx)(`div`,{style:{width:140},children:(0,B.jsx)(W,{first:{label:t.back,icon:e,tone:`ghost`},second:{label:t.start,icon:n,tone:`primary`}})})}function X(){let t=y(K),[r,a]=(0,D.useState)(!1);return(0,B.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`minmax(0, 1fr)`,justifyItems:`start`,gap:`var(--space-8)`,width:420},children:[(0,B.jsx)(i,{tone:`ghost`,size:`small`,onClick:()=>a(!r),children:t.width}),(0,B.jsxs)(p,{style:{width:r?280:420,maxWidth:`100%`},children:[(0,B.jsx)(g,{children:(0,B.jsx)(o,{children:t.prepare})}),t.prepareText,(0,B.jsx)(W,{first:{label:t.back,icon:e,tone:`ghost`},second:{label:t.start,icon:n,tone:`primary`}})]})]})}function Z(){let e=y(K);return(0,B.jsxs)(f,{children:[(0,B.jsx)(C,{id:`basic`,code:{ja:`import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonPair } from "./ui/button-pair";

export function Basic() {
  return (
    <div style={{ width: 360 }}>
      <ButtonPair
        first={{ label: "一覧へ戻る", icon: ArrowLeft, tone: "ghost" }}
        second={{ label: "会議を開始", icon: ArrowRight, tone: "primary" }}
      />
    </div>
  );
}`,zh:`import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonPair } from "./ui/button-pair";

export function Basic() {
  return (
    <div style={{ width: 360 }}>
      <ButtonPair
        first={{ label: "返回列表", icon: ArrowLeft, tone: "ghost" }}
        second={{ label: "开始会议", icon: ArrowRight, tone: "primary" }}
      />
    </div>
  );
}`,en:`import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonPair } from "./ui/button-pair";

export function Basic() {
  return (
    <div style={{ width: 360 }}>
      <ButtonPair
        first={{ label: "Back to the list", icon: ArrowLeft, tone: "ghost" }}
        second={{ label: "Start meeting", icon: ArrowRight, tone: "primary" }}
      />
    </div>
  );
}`},needs:[],title:e.basic,note:e.basicNote,of:q}),(0,B.jsx)(C,{id:`with-arrow`,code:{ja:`import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonPair } from "./ui/button-pair";

export function WithArrow() {
  return (
    <div style={{ width: 200 }}>
      <ButtonPair
        first={{ label: "一覧へ戻る", icon: ArrowLeft, tone: "ghost" }}
        second={{ label: "会議を開始", icon: ArrowRight, tone: "primary" }}
      />
    </div>
  );
}`,zh:`import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonPair } from "./ui/button-pair";

export function WithArrow() {
  return (
    <div style={{ width: 200 }}>
      <ButtonPair
        first={{ label: "返回列表", icon: ArrowLeft, tone: "ghost" }}
        second={{ label: "开始会议", icon: ArrowRight, tone: "primary" }}
      />
    </div>
  );
}`,en:`import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonPair } from "./ui/button-pair";

export function WithArrow() {
  return (
    <div style={{ width: 200 }}>
      <ButtonPair
        first={{ label: "Back to the list", icon: ArrowLeft, tone: "ghost" }}
        second={{ label: "Start meeting", icon: ArrowRight, tone: "primary" }}
      />
    </div>
  );
}`},needs:[],title:e.arrow,note:e.arrowNote,of:J}),(0,B.jsx)(C,{id:`stacked`,code:{ja:`import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonPair } from "./ui/button-pair";

export function Stacked() {
  return (
    <div style={{ width: 140 }}>
      <ButtonPair
        first={{ label: "一覧へ戻る", icon: ArrowLeft, tone: "ghost" }}
        second={{ label: "会議を開始", icon: ArrowRight, tone: "primary" }}
      />
    </div>
  );
}`,zh:`import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonPair } from "./ui/button-pair";

export function Stacked() {
  return (
    <div style={{ width: 140 }}>
      <ButtonPair
        first={{ label: "返回列表", icon: ArrowLeft, tone: "ghost" }}
        second={{ label: "开始会议", icon: ArrowRight, tone: "primary" }}
      />
    </div>
  );
}`,en:`import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonPair } from "./ui/button-pair";

export function Stacked() {
  return (
    <div style={{ width: 140 }}>
      <ButtonPair
        first={{ label: "Back to the list", icon: ArrowLeft, tone: "ghost" }}
        second={{ label: "Start meeting", icon: ArrowRight, tone: "primary" }}
      />
    </div>
  );
}`},needs:[],title:e.stacked,of:Y}),(0,B.jsx)(C,{id:`in-a-card`,code:{ja:`import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { ButtonPair } from "./ui/button-pair";
import { Card, CardHeader, CardTitle } from "./ui/card";

export function InACard() {
  const [narrow, setNarrow] = useState(false);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "start",
        gap: "var(--space-8)",
        width: 420,
      }}
    >
      <Button tone="ghost" size="small" onClick={() => setNarrow(!narrow)}>
        幅を切り替える
      </Button>
      <Card style={{ width: narrow ? 280 : 420, maxWidth: "100%" }}>
        <CardHeader>
          <CardTitle>会議の準備</CardTitle>
        </CardHeader>
        確認リストに8件あります。開始してからも追加できます。
        <ButtonPair
          first={{ label: "一覧へ戻る", icon: ArrowLeft, tone: "ghost" }}
          second={{ label: "会議を開始", icon: ArrowRight, tone: "primary" }}
        />
      </Card>
    </div>
  );
}`,zh:`import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { ButtonPair } from "./ui/button-pair";
import { Card, CardHeader, CardTitle } from "./ui/card";

export function InACard() {
  const [narrow, setNarrow] = useState(false);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "start",
        gap: "var(--space-8)",
        width: 420,
      }}
    >
      <Button tone="ghost" size="small" onClick={() => setNarrow(!narrow)}>
        切换宽度
      </Button>
      <Card style={{ width: narrow ? 280 : 420, maxWidth: "100%" }}>
        <CardHeader>
          <CardTitle>会议准备</CardTitle>
        </CardHeader>
        确认清单里有 8 项，开始后也能继续添加。
        <ButtonPair
          first={{ label: "返回列表", icon: ArrowLeft, tone: "ghost" }}
          second={{ label: "开始会议", icon: ArrowRight, tone: "primary" }}
        />
      </Card>
    </div>
  );
}`,en:`import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { ButtonPair } from "./ui/button-pair";
import { Card, CardHeader, CardTitle } from "./ui/card";

export function InACard() {
  const [narrow, setNarrow] = useState(false);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "start",
        gap: "var(--space-8)",
        width: 420,
      }}
    >
      <Button tone="ghost" size="small" onClick={() => setNarrow(!narrow)}>
        Change the width
      </Button>
      <Card style={{ width: narrow ? 280 : 420, maxWidth: "100%" }}>
        <CardHeader>
          <CardTitle>Getting ready</CardTitle>
        </CardHeader>
        There are eight things on the checklist. You can add more once it has
        begun.
        <ButtonPair
          first={{ label: "Back to the list", icon: ArrowLeft, tone: "ghost" }}
          second={{ label: "Start meeting", icon: ArrowRight, tone: "primary" }}
        />
      </Card>
    </div>
  );
}`},needs:[`card`],title:e.scene,ground:`desk`,of:X})]})}export{Z as default,G as meta};