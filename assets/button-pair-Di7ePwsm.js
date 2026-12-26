import{t as e}from"./arrow-left-CzmzwMYy.js";import{Ms as t,Ps as n,Qc as r,Sa as i,Zc as a,_a as o,ai as s,ci as c,dr as l,fa as u,fc as d,fr as f,ga as p,ha as m,js as h,la as g,oi as _,qc as v,ti as y,ua as b,ui as x,va as S,xa as C,xs as w,ya as T}from"./index-C4WDyg1P.js";function E(...e){let t=!Array.isArray(e[0]),n=t?0:-1,r=e[0+n],i=e[1+n],a=e[2+n],s=e[3+n],c=o(i,a,s);return t?c(r):c}var D=r(a(),1);function O(e){let t=i(()=>p(e)),{isStatic:n}=(0,D.useContext)(u);if(n){let[,n]=(0,D.useState)(e);(0,D.useEffect)(()=>t.on(`change`,n),[])}return t}function k(e,t){let n=O(t()),r=()=>n.set(t());return r(),C(()=>{let t=()=>T.preRender(r,!1,!0),n=e.map(e=>e.on(`change`,t));return r(),()=>{n.forEach(e=>e()),S(r)}}),n}function A(e){m.current=[],e();let t=k(m.current,e);return m.current=void 0,t}function j(e,t,n,r){if(typeof e==`function`)return A(e);if(n!==void 0&&!Array.isArray(n)&&typeof t!=`function`)return N(e,t,n,r);let i=typeof t==`function`?t:E(t,n,r),a=Array.isArray(e)?M(e,i):M([e],([e])=>i(e)),o=Array.isArray(e)?void 0:e.accelerate;if(o&&!o.isTransformed&&typeof t!=`function`&&Array.isArray(n)&&r?.clamp!==!1&&!r?.mixer){let e=r?.ease;a.accelerate={...o,times:[0,...t,1],keyframes:[n[0],...n,n[n.length-1]],isTransformed:!0,...e?{ease:Array.isArray(e)?[e[0],...e]:e}:{}}}return a}function M(e,t){let n=i(()=>[]);return k(e,()=>{n.length=0;let r=e.length;for(let t=0;t<r;t++)n[t]=e[t].get();return t(n)})}function N(e,t,n,r){let a=i(()=>Object.keys(n)),o=i(()=>({}));for(let i of a)o[i]=j(e,t,n[i],r);return o}var P=.62,F=({row:e,gap:t})=>e-t;function I(e,t){let n=e.bare+e.text;return F(e)>=n*2?`wide`:t&&F(e)>=n+e.bare?`narrow`:`stacked`}function L(e){let t=Math.max(e.bare+e.text,F(e)*P);return Math.min(t,F(e)-e.bare)}function R(e,t){return t===void 0?F(e)/2:t===`first`?L(e):F(e)-L(e)}function z(e,t,n){let r=F(e)/2,i=n===`first`?t:F(e)-t,a=L(e)-r;return a<=0?0:Math.min(1,Math.max(0,(i-r)/a))}var B=d(),V=e=>Number.parseFloat(e)||0;function H(e){let t=e.querySelector(`:scope > .ui-button`),n=t?.querySelector(`.ui-icon`);if(!t||!n||e.offsetWidth===0)return;let r=getComputedStyle(t),[i=0,a=0]=Array.from(e.querySelectorAll(`.ui-button-pair__text`),e=>e.offsetWidth+1);return{row:e.offsetWidth,gap:V(getComputedStyle(e).columnGap),bare:V(r.paddingLeft)+V(r.paddingRight)+V(r.borderLeftWidth)+V(r.borderRightWidth)+V(getComputedStyle(n).width),text:Math.max(i,a),first:i,second:a}}function U(e){let t=(e instanceof Element?e.closest(`[data-pair]`):null)?.getAttribute(`data-pair`);return t===`first`||t===`second`?t:void 0}function W({first:e,second:r}){let i=(0,D.useRef)(null),[a,o]=(0,D.useState)(`wide`),[s,c]=(0,D.useState)(),[l,u]=(0,D.useState)(),d=s??l??`second`,f=O(void 0),p=O(0),m=(0,D.useRef)(void 0),_=(0,D.useRef)(void 0);(0,D.useLayoutEffect)(()=>{let e=i.current;if(e===null)return;let n=window.matchMedia(`(hover: hover)`),r=r=>{let i=H(e);if(i===void 0)return;let a=f.get();f.set(i),o(I(i,n.matches));let s=R(i,d);s!==m.current&&(m.current=s,_.current?.stop(),r&&a!==void 0&&!t()?_.current=b(p,s,h):p.jump(s))};r(!0);let a=()=>r(!1),s=new ResizeObserver(a);s.observe(e);for(let t of e.querySelectorAll(`.ui-button-pair__text`))s.observe(t);return n.addEventListener(`change`,a),()=>{s.disconnect(),n.removeEventListener(`change`,a)}},[d,f,p]);let v=e=>()=>{let t=f.get(),n=p.get();return t===void 0?`0px`:`${z(t,n,e)*t[e]}px`},y=j(v(`first`)),x=j(v(`second`)),S=j(()=>`${p.get()}px`),C=(e,{label:t,icon:r,...i})=>(0,B.jsx)(n,{...i,"data-pair":e,"data-grown":d===e||void 0,leading:e===`first`&&(0,B.jsx)(w,{icon:r}),trailing:e===`second`&&(0,B.jsx)(w,{icon:r}),children:(0,B.jsx)(`span`,{className:`ui-button-pair__label`,children:(0,B.jsx)(`span`,{className:`ui-button-pair__text`,children:t})})});return(0,B.jsxs)(g.div,{ref:i,className:`ui-button-pair`,"data-form":a,style:{"--pair-first":S,"--pair-first-text":y,"--pair-second-text":x},onPointerOver:e=>c(t=>U(e.target)??t),onPointerLeave:()=>c(void 0),onFocus:e=>{e.target.matches(`:focus-visible`)&&u(U(e.target))},onBlur:()=>u(void 0),children:[C(`first`,e),C(`second`,r)]})}var G={title:{ja:`ボタンのペア`,zh:`按钮对`,en:`Button pair`},group:`layout`,order:4},K=c({ja:{basic:`基本`,arrow:`片方を矢印にする`,stacked:`上下に並ぶ`,basicNote:`幅が足りれば、二つとも文字で並びます。`,arrowNote:`狭い幅では片方が矢印になり、重ねるかフォーカスすると文字と入れ替わります。`,back:`一覧へ戻る`,start:`会議を開始`,scene:`カードの中で`,prepare:`会議の準備`,prepareText:`確認リストに8件あります。開始してからも追加できます。`,width:`幅を切り替える`},zh:{basic:`基本用法`,arrow:`一个收成箭头`,stacked:`上下排列`,basicNote:`宽度够时，两个按钮都显示文字。`,arrowNote:`较窄时一个收成箭头，悬停或聚焦时箭头与文字互换。`,back:`返回列表`,start:`开始会议`,scene:`在卡片里`,prepare:`会议准备`,prepareText:`确认清单里有 8 项，开始后也能继续添加。`,width:`切换宽度`},en:{basic:`Basic`,arrow:`One as an arrow`,stacked:`One above the other`,basicNote:`With room enough, both show their text.`,arrowNote:`In less room one is an arrow, and hover or focus swaps the arrow and the text.`,back:`Back to the list`,start:`Start meeting`,scene:`In a card`,prepare:`Getting ready`,prepareText:`There are eight things on the checklist. You can add more once it has begun.`,width:`Change the width`}});function q(){let t=x(K);return(0,B.jsx)(`div`,{style:{width:360},children:(0,B.jsx)(W,{first:{label:t.back,icon:e,tone:`ghost`},second:{label:t.start,icon:v,tone:`primary`}})})}function J(){let t=x(K);return(0,B.jsx)(`div`,{style:{width:200},children:(0,B.jsx)(W,{first:{label:t.back,icon:e,tone:`ghost`},second:{label:t.start,icon:v,tone:`primary`}})})}function Y(){let t=x(K);return(0,B.jsx)(`div`,{style:{width:140},children:(0,B.jsx)(W,{first:{label:t.back,icon:e,tone:`ghost`},second:{label:t.start,icon:v,tone:`primary`}})})}function X(){let t=x(K),[r,i]=(0,D.useState)(!1);return(0,B.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`minmax(0, 1fr)`,justifyItems:`start`,gap:`var(--space-8)`,width:420},children:[(0,B.jsx)(n,{tone:`ghost`,size:`small`,onClick:()=>i(!r),children:t.width}),(0,B.jsxs)(y,{style:{width:r?280:420,maxWidth:`100%`},children:[(0,B.jsx)(s,{children:(0,B.jsx)(_,{children:t.prepare})}),t.prepareText,(0,B.jsx)(W,{first:{label:t.back,icon:e,tone:`ghost`},second:{label:t.start,icon:v,tone:`primary`}})]})]})}function Z(){let e=x(K);return(0,B.jsxs)(f,{children:[(0,B.jsx)(l,{id:`basic`,code:{ja:`import { ArrowLeft, ArrowRight } from "lucide-react";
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
}`},needs:{parts:[],packages:[]},title:e.basic,note:e.basicNote,of:q}),(0,B.jsx)(l,{id:`with-arrow`,code:{ja:`import { ArrowLeft, ArrowRight } from "lucide-react";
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
}`},needs:{parts:[],packages:[]},title:e.arrow,note:e.arrowNote,of:J}),(0,B.jsx)(l,{id:`stacked`,code:{ja:`import { ArrowLeft, ArrowRight } from "lucide-react";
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
}`},needs:{parts:[],packages:[]},title:e.stacked,of:Y}),(0,B.jsx)(l,{id:`in-a-card`,code:{ja:`import { ArrowLeft, ArrowRight } from "lucide-react";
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
}`},needs:{parts:[`card`],packages:[]},title:e.scene,ground:`desk`,of:X})]})}export{Z as default,G as meta};