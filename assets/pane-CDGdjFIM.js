import{Bi as e,Lc as t,Qr as n,Rc as r,Ts as i,Zr as a,ei as o,fs as s,ni as c,o as l,qr as u,rc as d,s as f}from"./index-B8a_ndTq.js";import{t as p}from"./error-bar-DCr67Ltm.js";import{t as m}from"./page-vLoNBgwV.js";import{r as h,t as g}from"./toast-4hPGJI4j.js";/* empty css             */var _=r(t(),1),v=d(),y={ja:{broken:`{name}を表示できませんでした`,retry:`再試行`},zh:{broken:`无法显示{name}`,retry:`重试`},"zh-Hant":{broken:`無法顯示{name}`,retry:`重試`},ko:{broken:`{name} 표시 중 문제가 발생했습니다`,retry:`다시 시도`},en:{broken:`Couldn’t display {name}`,retry:`Try again`}},b=class extends _.Component{constructor(...e){super(...e),this.state={broken:!1},this.#e=()=>{this.props.onRetry?.(),this.setState({broken:!1})}}static getDerivedStateFromError(){return{broken:!0}}componentDidCatch(e){let{id:t,onBroken:n}=this.props;s(`pane`,e,t),n?.()}#e;render(){let{name:e,frame:t,message:n,retryLabel:r,children:i}=this.props;return this.state.broken?(0,v.jsx)(S,{name:e,frame:t,message:n,retryLabel:r,onRetry:this.#e}):(0,v.jsx)(x,{draw:i})}};function x({draw:e}){return e()}function S({name:t,frame:n,message:r,retryLabel:a,onRetry:o}){let s=e(y,{broken:r,retry:a}),c=s.broken.replace(`{name}`,()=>t);if(n===`dialog`)return(0,v.jsx)(h,{children:(0,v.jsx)(g,{urgent:!0,onClose:o,children:c})});let l=(0,v.jsx)(p,{action:(0,v.jsx)(i,{tone:`ghost`,size:`compact`,onClick:o,children:s.retry}),children:c});if(typeof n==`function`)return n(l);switch(n){case`bar`:return l;case`card`:return(0,v.jsx)(u,{children:l});case`screen`:return(0,v.jsx)(m,{children:(0,v.jsx)(u,{size:`large`,children:l})})}}var C={title:{ja:`ペイン`,zh:`窗格`,en:`Pane`},group:`layout`,order:16},w=o({ja:{kept:`エラーは自分の枠の中だけに`,keptNote:`ほかの部分はそのまま使えます。再試行すると、その部分だけを描き直します。`,usage:`利用状況`,usageText:`今月は128件の文書を作成しました。`,raise:`エラーを起こす`,custom:`自分の枠`},zh:{kept:`错误留在自己的窗格里`,keptNote:`其余部分照常工作，重试只会重新绘制这一部分。`,usage:`使用情况`,usageText:`本月创建了 128 份文档。`,raise:`触发错误`,custom:`自定义`},en:{kept:`An error stays in its own pane`,keptNote:`Everything else goes on working. Trying again draws only this part anew.`,usage:`Usage`,usageText:`128 documents this month.`,raise:`Cause an error`,custom:`A frame of your own`}});function T({broken:e}){let t=c(w);if(e)throw Error(`The usage has no total`);return(0,v.jsx)(`p`,{children:t.usageText})}function E({frame:e,label:t}){let n=c(w),[r,a]=(0,_.useState)(!1);return(0,v.jsxs)(l,{label:t,name:typeof e==`string`?e:void 0,children:[(0,v.jsx)(`div`,{style:{width:`min(100%, 480px)`},children:(0,v.jsx)(b,{id:`usage`,name:n.usage,frame:e,onRetry:()=>a(!1),children:()=>(0,v.jsx)(T,{broken:r})})}),(0,v.jsx)(i,{tone:`danger-soft`,size:`small`,onClick:()=>a(!0),children:n.raise})]})}function D(){let e=c(w);return(0,v.jsx)(f,{title:e.kept,props:[`frame`],note:e.keptNote,code:{ja:`import { useState } from "react";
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
</div>`},children:(0,v.jsxs)(`div`,{className:`pv-desk`,children:[(0,v.jsx)(E,{frame:`bar`}),(0,v.jsx)(E,{frame:`card`}),(0,v.jsx)(E,{frame:`dialog`}),(0,v.jsx)(E,{label:e.custom,frame:t=>(0,v.jsxs)(u,{children:[(0,v.jsx)(a,{children:(0,v.jsx)(n,{children:e.usage})}),t]})})]})})}export{D as default,C as meta};