import{t as e}from"./arrow-left-B5SBXc0J.js";import{$r as t,Cs as n,Ic as r,Kr as i,Lc as a,Mc as o,Ss as s,Ts as c,Xr as l,Zr as u,ca as d,ea as f,fa as p,fs as m,la as h,o as g,oa as _,pa as v,ra as y,rc as b,s as x,sa as S,ta as C,ti as w,ua as T}from"./index-Ceqs20oN.js";/* empty css             */function E(...e){let t=!Array.isArray(e[0]),n=t?0:-1,r=e[0+n],i=e[1+n],a=e[2+n],o=e[3+n],s=d(i,a,o);return t?s(r):s}var D=a(r(),1);function O(e){let t=v(()=>S(e)),{isStatic:n}=(0,D.useContext)(y);if(n){let[,n]=(0,D.useState)(e);(0,D.useEffect)(()=>t.on(`change`,n),[])}return t}function k(e,t){let n=O(t()),r=()=>n.set(t());return r(),p(()=>{let t=()=>T.preRender(r,!1,!0),n=e.map(e=>e.on(`change`,t));return r(),()=>{n.forEach(e=>e()),h(r)}}),n}function A(e){_.current=[],e();let t=k(_.current,e);return _.current=void 0,t}function j(e,t,n,r){if(typeof e==`function`)return A(e);if(n!==void 0&&!Array.isArray(n)&&typeof t!=`function`)return N(e,t,n,r);let i=typeof t==`function`?t:E(t,n,r),a=Array.isArray(e)?M(e,i):M([e],([e])=>i(e)),o=Array.isArray(e)?void 0:e.accelerate;if(o&&!o.isTransformed&&typeof t!=`function`&&Array.isArray(n)&&r?.clamp!==!1&&!r?.mixer){let e=r?.ease;a.accelerate={...o,times:[0,...t,1],keyframes:[n[0],...n,n[n.length-1]],isTransformed:!0,...e?{ease:Array.isArray(e)?[e[0],...e]:e}:{}}}return a}function M(e,t){let n=v(()=>[]);return k(e,()=>{n.length=0;let r=e.length;for(let t=0;t<r;t++)n[t]=e[t].get();return t(n)})}function N(e,t,n,r){let i=v(()=>Object.keys(n)),a=v(()=>({}));for(let o of i)a[o]=j(e,t,n[o],r);return a}var P=.62,F=({row:e,gap:t})=>e-t;function I(e,t){let n=e.bare+e.text;return F(e)>=n*2?`wide`:t&&F(e)>=n+e.bare?`narrow`:`stacked`}function L(e){let t=Math.max(e.bare+e.text,F(e)*P);return Math.min(t,F(e)-e.bare)}function R(e,t){return t===void 0?F(e)/2:t===`first`?L(e):F(e)-L(e)}function z(e,t,n){let r=F(e)/2,i=n===`first`?t:F(e)-t,a=L(e)-r;return a<=0?0:Math.min(1,Math.max(0,(i-r)/a))}var B=b(),V=e=>Number.parseFloat(e)||0;function H(e){let t=e.querySelector(`:scope > .ui-button`),n=t?.querySelector(`.ui-icon`);if(!t||!n||e.offsetWidth===0)return;let r=getComputedStyle(t),[i=0,a=0]=Array.from(e.querySelectorAll(`.ui-button-pair__text`),e=>e.offsetWidth+1);return{row:e.offsetWidth,gap:V(getComputedStyle(e).columnGap),bare:V(r.paddingLeft)+V(r.paddingRight)+V(r.borderLeftWidth)+V(r.borderRightWidth)+V(getComputedStyle(n).width),text:Math.max(i,a),first:i,second:a}}function U(e){let t=(e instanceof Element?e.closest(`[data-pair]`):null)?.getAttribute(`data-pair`);return t===`first`||t===`second`?t:void 0}function W({first:e,second:t}){let r=(0,D.useRef)(null),[i,a]=(0,D.useState)(`wide`),[o,l]=(0,D.useState)(),[u,d]=(0,D.useState)(),p=o??u??`second`,h=O(void 0),g=O(0),_=(0,D.useRef)(void 0),v=(0,D.useRef)(void 0);(0,D.useLayoutEffect)(()=>{let e=r.current;if(e===null)return;let t=window.matchMedia(`(hover: hover)`),i=r=>{let i=H(e);if(i===void 0)return;let o=h.get();h.set(i),a(I(i,t.matches));let c=R(i,p);c!==_.current&&(_.current=c,v.current?.stop(),r&&o!==void 0&&!n()?v.current=C(g,c,s):g.jump(c))};i(!0);let o=()=>i(!1),c=new ResizeObserver(o);c.observe(e);for(let t of e.querySelectorAll(`.ui-button-pair__text`))c.observe(t);return t.addEventListener(`change`,o),()=>{c.disconnect(),t.removeEventListener(`change`,o)}},[p,h,g]);let y=e=>()=>{let t=h.get(),n=g.get();return t===void 0?`0px`:`${z(t,n,e)*t[e]}px`},b=j(y(`first`)),x=j(y(`second`)),S=j(()=>`${g.get()}px`),w=(e,{label:t,icon:n,...r})=>(0,B.jsx)(c,{...r,"data-pair":e,"data-grown":p===e||void 0,leading:e===`first`&&(0,B.jsx)(m,{icon:n}),trailing:e===`second`&&(0,B.jsx)(m,{icon:n}),children:(0,B.jsx)(`span`,{className:`ui-button-pair__label`,children:(0,B.jsx)(`span`,{className:`ui-button-pair__text`,children:t})})});return(0,B.jsxs)(f.div,{ref:r,className:`ui-button-pair`,"data-form":i,style:{"--pair-first":S,"--pair-first-text":b,"--pair-second-text":x},onPointerOver:e=>l(t=>U(e.target)??t),onPointerLeave:()=>l(void 0),onFocus:e=>{e.target.matches(`:focus-visible`)&&d(U(e.target))},onBlur:()=>d(void 0),children:[w(`first`,e),w(`second`,t)]})}var G={title:{ja:`ボタンのペア`,zh:`按钮对`,en:`Button pair`},group:`layout`,order:4},K=t({ja:{forms:`三つの形`,formsNote:`幅に応じて、二つとも文字、片方だけ矢印、上下に並ぶ形へ変わります。矢印は、重ねるかフォーカスすると文字と入れ替わります。`,back:`一覧へ戻る`,start:`会議を開始`,scene:`カードの中で`,prepare:`会議の準備`,prepareText:`確認リストに8件あります。開始してからも追加できます。`,width:`幅を切り替える`},zh:{forms:`三种形态`,formsNote:`宽度决定形态：两个都显示文字、一个收成箭头、上下排列。悬停或聚焦时，箭头与文字互换。`,back:`返回列表`,start:`开始会议`,scene:`在卡片里`,prepare:`会议准备`,prepareText:`确认清单里有 8 项，开始后也能继续添加。`,width:`切换宽度`},en:{forms:`Three forms`,formsNote:`By width: both with text, one as an arrow, or one above the other. Hover or focus swaps the arrow and the text.`,back:`Back to the list`,start:`Start meeting`,scene:`In a card`,prepare:`Getting ready`,prepareText:`There are eight things on the checklist. You can add more once it has begun.`,width:`Change the width`}}),q=[360,200,140];function J(){let t=w(K);return(0,B.jsx)(W,{first:{label:t.back,icon:e,tone:`ghost`},second:{label:t.start,icon:o,tone:`primary`}})}function Y(){let e=w(K),[t,n]=(0,D.useState)(!1);return(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(x,{title:e.forms,note:e.formsNote,code:{ja:`import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonPair } from "./ui/button-pair";

const widths = [360, 200, 140] as const;

function Pair() {
  return (
    <ButtonPair
      first={{ label: "一覧へ戻る", icon: ArrowLeft, tone: "ghost" }}
      second={{ label: "会議を開始", icon: ArrowRight, tone: "primary" }}
    />
  );
}

{widths.map((width) => (
  <div key={width}>
    <div style={{ width }}>
      <Pair />
    </div>
  </div>
))}`,zh:`import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonPair } from "./ui/button-pair";

const widths = [360, 200, 140] as const;

function Pair() {
  return (
    <ButtonPair
      first={{ label: "返回列表", icon: ArrowLeft, tone: "ghost" }}
      second={{ label: "开始会议", icon: ArrowRight, tone: "primary" }}
    />
  );
}

{widths.map((width) => (
  <div key={width}>
    <div style={{ width }}>
      <Pair />
    </div>
  </div>
))}`,en:`import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonPair } from "./ui/button-pair";

const widths = [360, 200, 140] as const;

function Pair() {
  return (
    <ButtonPair
      first={{ label: "Back to the list", icon: ArrowLeft, tone: "ghost" }}
      second={{ label: "Start meeting", icon: ArrowRight, tone: "primary" }}
    />
  );
}

{widths.map((width) => (
  <div key={width}>
    <div style={{ width }}>
      <Pair />
    </div>
  </div>
))}`},children:q.map(e=>(0,B.jsx)(g,{measure:`${e}px`,children:(0,B.jsx)(`div`,{style:{width:e},children:(0,B.jsx)(J,{})})},e))}),(0,B.jsx)(x,{title:e.scene,code:{ja:`import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { ButtonPair } from "./ui/button-pair";
import { Card, CardHeader, CardTitle } from "./ui/card";

function Pair() {
  return (
    <ButtonPair
      first={{ label: "一覧へ戻る", icon: ArrowLeft, tone: "ghost" }}
      second={{ label: "会議を開始", icon: ArrowRight, tone: "primary" }}
    />
  );
}

const [narrow, setNarrow] = useState(false);

<div>
  <Card style={{ width: narrow ? 280 : 420, maxWidth: "100%" }}>
    <CardHeader>
      <CardTitle>会議の準備</CardTitle>
    </CardHeader>
    確認リストに8件あります。開始してからも追加できます。
    <Pair />
  </Card>
  <Button
    tone="ghost"
    size="small"
    onClick={() => setNarrow((now) => !now)}
  >
    幅を切り替える
  </Button>
</div>`,zh:`import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { ButtonPair } from "./ui/button-pair";
import { Card, CardHeader, CardTitle } from "./ui/card";

function Pair() {
  return (
    <ButtonPair
      first={{ label: "返回列表", icon: ArrowLeft, tone: "ghost" }}
      second={{ label: "开始会议", icon: ArrowRight, tone: "primary" }}
    />
  );
}

const [narrow, setNarrow] = useState(false);

<div>
  <Card style={{ width: narrow ? 280 : 420, maxWidth: "100%" }}>
    <CardHeader>
      <CardTitle>会议准备</CardTitle>
    </CardHeader>
    确认清单里有 8 项，开始后也能继续添加。
    <Pair />
  </Card>
  <Button
    tone="ghost"
    size="small"
    onClick={() => setNarrow((now) => !now)}
  >
    切换宽度
  </Button>
</div>`,en:`import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { ButtonPair } from "./ui/button-pair";
import { Card, CardHeader, CardTitle } from "./ui/card";

function Pair() {
  return (
    <ButtonPair
      first={{ label: "Back to the list", icon: ArrowLeft, tone: "ghost" }}
      second={{ label: "Start meeting", icon: ArrowRight, tone: "primary" }}
    />
  );
}

const [narrow, setNarrow] = useState(false);

<div>
  <Card style={{ width: narrow ? 280 : 420, maxWidth: "100%" }}>
    <CardHeader>
      <CardTitle>Getting ready</CardTitle>
    </CardHeader>
    There are eight things on the checklist. You can add more once it has begun.
    <Pair />
  </Card>
  <Button
    tone="ghost"
    size="small"
    onClick={() => setNarrow((now) => !now)}
  >
    Change the width
  </Button>
</div>`},children:(0,B.jsxs)(`div`,{className:`pv-desk`,children:[(0,B.jsxs)(i,{style:{width:t?280:420,maxWidth:`100%`},children:[(0,B.jsx)(l,{children:(0,B.jsx)(u,{children:e.prepare})}),e.prepareText,(0,B.jsx)(J,{})]}),(0,B.jsx)(c,{tone:`ghost`,size:`small`,onClick:()=>n(e=>!e),children:e.width})]})})]})}export{Y as default,G as meta};