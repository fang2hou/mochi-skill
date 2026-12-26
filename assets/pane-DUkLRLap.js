import{$r as e,Hc as t,Hi as n,Os as r,Vc as i,Yr as a,ei as o,ii as s,ms as c,ni as l,o as u,oc as d,s as f}from"./index-DhEqkKWZ.js";import{t as p}from"./error-bar-BoxgWUiA.js";import{t as m}from"./page-DCJIsanS.js";import{r as h,t as g}from"./toast-C4czfE6W.js";/* empty css             */var _=t(i(),1),v=d(),y={ja:{broken:`{name}を表示できませんでした`,retry:`再試行`},zh:{broken:`无法显示{name}`,retry:`重试`},"zh-Hant":{broken:`無法顯示{name}`,retry:`重試`},ko:{broken:`{name} 표시 중 문제가 발생했습니다`,retry:`다시 시도`},en:{broken:`Couldn’t display {name}`,retry:`Try again`}},b=class extends _.Component{constructor(...e){super(...e),this.state={broken:!1},this.#e=()=>{this.props.onRetry?.(),this.setState({broken:!1})}}static getDerivedStateFromError(){return{broken:!0}}componentDidCatch(e){let{id:t,onBroken:n}=this.props;c(`pane`,e,t),n?.()}#e;render(){let{name:e,frame:t,message:n,retryLabel:r,children:i}=this.props;return this.state.broken?(0,v.jsx)(S,{name:e,frame:t,message:n,retryLabel:r,onRetry:this.#e}):(0,v.jsx)(x,{draw:i})}};function x({draw:e}){return e()}function S({name:e,frame:t,message:i,retryLabel:o,onRetry:s}){let c=n(y,{broken:i,retry:o}),l=c.broken.replace(`{name}`,()=>e);if(t===`dialog`)return(0,v.jsx)(h,{children:(0,v.jsx)(g,{urgent:!0,onClose:s,children:l})});let u=(0,v.jsx)(p,{action:(0,v.jsx)(r,{tone:`ghost`,size:`compact`,onClick:s,children:c.retry}),children:l});if(typeof t==`function`)return t(u);switch(t){case`bar`:return u;case`card`:return(0,v.jsx)(a,{children:u});case`screen`:return(0,v.jsx)(m,{children:(0,v.jsx)(a,{size:`large`,children:u})})}}var C={title:{ja:`ペイン`,zh:`窗格`,en:`Pane`},group:`layout`,order:16},w=l({ja:{kept:`エラーは自分の枠の中だけに`,keptNote:`ほかの部分はそのまま使えます。再試行すると、その部分だけを描き直します。`,usage:`利用状況`,usageText:`今月は128件の文書を作成しました。`,raise:`エラーを起こす`,custom:`自分の枠`},zh:{kept:`错误留在自己的窗格里`,keptNote:`其余部分照常工作，重试只会重新绘制这一部分。`,usage:`使用情况`,usageText:`本月创建了 128 份文档。`,raise:`触发错误`,custom:`自定义`},en:{kept:`An error stays in its own pane`,keptNote:`Everything else goes on working. Trying again draws only this part anew.`,usage:`Usage`,usageText:`128 documents this month.`,raise:`Cause an error`,custom:`A frame of your own`}});function T({broken:e}){let t=s(w);if(e)throw Error(`The usage has no total`);return(0,v.jsx)(`p`,{children:t.usageText})}function E({frame:e,label:t}){let n=s(w),[i,a]=(0,_.useState)(!1);return(0,v.jsxs)(u,{label:t,name:typeof e==`string`?e:void 0,children:[(0,v.jsx)(`div`,{style:{width:`min(100%, 480px)`},children:(0,v.jsx)(b,{id:`usage`,name:n.usage,frame:e,onRetry:()=>a(!1),children:()=>(0,v.jsx)(T,{broken:i})})}),(0,v.jsx)(r,{tone:`danger-soft`,size:`small`,onClick:()=>a(!0),children:n.raise})]})}function D(){let t=s(w);return(0,v.jsx)(f,{title:t.kept,props:[`frame`],note:t.keptNote,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Pane, type PaneFrame } from "./ui/pane";

function Usage({ broken }: { readonly broken: boolean }) {
  if (broken) throw new Error("The usage has no total");
  return <p>今月は128件の文書を作成しました。</p>;
}

function Breakable({
  frame,
  label,
}: {
  readonly frame: PaneFrame;
  readonly label?: string;
}) {
  const [broken, setBroken] = useState(false);
  return (
    <div>
      <div style={{ width: "min(100%, 480px)" }}>
        <Pane
          id="usage"
          name="利用状況"
          frame={frame}
          onRetry={() => setBroken(false)}
        >
          {() => <Usage broken={broken} />}
        </Pane>
      </div>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        エラーを起こす
      </Button>
    </div>
  );
}

<div>
  <Breakable frame="bar" />
  <Breakable frame="card" />
  <Breakable frame="dialog" />
  <Breakable
    label="自分の枠"
    frame={(notice) => (
      <Card>
        <CardHeader>
          <CardTitle>利用状況</CardTitle>
        </CardHeader>
        {notice}
      </Card>
    )}
  />
</div>`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Pane, type PaneFrame } from "./ui/pane";

function Usage({ broken }: { readonly broken: boolean }) {
  if (broken) throw new Error("The usage has no total");
  return <p>本月创建了 128 份文档。</p>;
}

function Breakable({
  frame,
  label,
}: {
  readonly frame: PaneFrame;
  readonly label?: string;
}) {
  const [broken, setBroken] = useState(false);
  return (
    <div>
      <div style={{ width: "min(100%, 480px)" }}>
        <Pane
          id="usage"
          name="使用情况"
          frame={frame}
          onRetry={() => setBroken(false)}
        >
          {() => <Usage broken={broken} />}
        </Pane>
      </div>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        触发错误
      </Button>
    </div>
  );
}

<div>
  <Breakable frame="bar" />
  <Breakable frame="card" />
  <Breakable frame="dialog" />
  <Breakable
    label="自定义"
    frame={(notice) => (
      <Card>
        <CardHeader>
          <CardTitle>使用情况</CardTitle>
        </CardHeader>
        {notice}
      </Card>
    )}
  />
</div>`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Pane, type PaneFrame } from "./ui/pane";

function Usage({ broken }: { readonly broken: boolean }) {
  if (broken) throw new Error("The usage has no total");
  return <p>128 documents this month.</p>;
}

function Breakable({
  frame,
  label,
}: {
  readonly frame: PaneFrame;
  readonly label?: string;
}) {
  const [broken, setBroken] = useState(false);
  return (
    <div>
      <div style={{ width: "min(100%, 480px)" }}>
        <Pane
          id="usage"
          name="Usage"
          frame={frame}
          onRetry={() => setBroken(false)}
        >
          {() => <Usage broken={broken} />}
        </Pane>
      </div>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        Cause an error
      </Button>
    </div>
  );
}

<div>
  <Breakable frame="bar" />
  <Breakable frame="card" />
  <Breakable frame="dialog" />
  <Breakable
    label="A frame of your own"
    frame={(notice) => (
      <Card>
        <CardHeader>
          <CardTitle>Usage</CardTitle>
        </CardHeader>
        {notice}
      </Card>
    )}
  />
</div>`},children:(0,v.jsxs)(`div`,{className:`pv-desk`,children:[(0,v.jsx)(E,{frame:`bar`}),(0,v.jsx)(E,{frame:`card`}),(0,v.jsx)(E,{frame:`dialog`}),(0,v.jsx)(E,{label:t.custom,frame:n=>(0,v.jsxs)(a,{children:[(0,v.jsx)(e,{children:(0,v.jsx)(o,{children:t.usage})}),n]})})]})})}export{D as default,C as meta};