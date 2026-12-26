import{Ji as e,Ps as t,Qc as n,Zc as r,ai as i,bs as a,ci as o,dr as s,fc as c,fr as l,oi as u,ti as d,ui as f}from"./index-C4WDyg1P.js";import{t as p}from"./error-bar-C6Z3aSKf.js";import{t as m}from"./page-Ce5CMQ9F.js";import{r as h,t as g}from"./toast-QtTsIu_E.js";var _=n(r(),1),v=c(),y={ja:{broken:`{name}を表示できませんでした`,retry:`再試行`},zh:{broken:`无法显示{name}`,retry:`重试`},"zh-Hant":{broken:`無法顯示{name}`,retry:`重試`},ko:{broken:`{name} 표시 중 문제가 발생했습니다`,retry:`다시 시도`},en:{broken:`Couldn’t display {name}`,retry:`Try again`}},b=class extends _.Component{constructor(...e){super(...e),this.state={broken:!1},this.#e=()=>{this.props.onRetry?.(),this.setState({broken:!1})}}static getDerivedStateFromError(){return{broken:!0}}componentDidCatch(e){let{id:t,onBroken:n}=this.props;a(`pane`,e,t),n?.()}#e;render(){let{name:e,frame:t,message:n,retryLabel:r,children:i}=this.props;return this.state.broken?(0,v.jsx)(S,{name:e,frame:t,message:n,retryLabel:r,onRetry:this.#e}):(0,v.jsx)(x,{draw:i})}};function x({draw:e}){return e()}function S({name:n,frame:r,message:i,retryLabel:a,onRetry:o}){let s=e(y,{broken:i,retry:a}),c=s.broken.replace(`{name}`,()=>n);if(r===`dialog`)return(0,v.jsx)(h,{children:(0,v.jsx)(g,{urgent:!0,onClose:o,children:c})});let l=(0,v.jsx)(p,{action:(0,v.jsx)(t,{tone:`ghost`,size:`compact`,onClick:o,children:s.retry}),children:c});if(typeof r==`function`)return r(l);switch(r){case`bar`:return l;case`card`:return(0,v.jsx)(d,{children:l});case`screen`:return(0,v.jsx)(m,{children:(0,v.jsx)(d,{size:`large`,children:l})})}}var C={title:{ja:`ペイン`,zh:`窗格`,en:`Pane`},group:`layout`,order:16},w=o({ja:{card:`カードの枠`,dialog:`ダイアログの場合`,words:`文言を替える`,dialogNote:`ダイアログではトーストで知らせ、開き直すと再試行になります。`,message:`利用状況を読み込めませんでした`,again:`読み込み直す`,kept:`エラーは自分の枠の中だけに`,keptNote:`ほかの部分はそのまま使えます。再試行すると、その部分だけを描き直します。`,usage:`利用状況`,usageText:`今月は128件の文書を作成しました。`,raise:`エラーを起こす`,custom:`自分の枠`},zh:{card:`卡片样式`,dialog:`对话框中出错`,words:`更换文字`,dialogNote:`对话框出错时用轻提示告知，重新打开即可重试。`,message:`使用情况加载失败`,again:`重新加载`,kept:`错误留在自己的窗格里`,keptNote:`其余部分照常工作，重试只会重新绘制这一部分。`,usage:`使用情况`,usageText:`本月创建了 128 份文档。`,raise:`触发错误`,custom:`自定义`},en:{card:`Framed as a card`,dialog:`In a dialog`,words:`Your own words`,dialogNote:`A dialog leaves a toast, and opening it again tries again.`,message:`The usage is not available`,again:`Load again`,kept:`An error stays in its own pane`,keptNote:`Everything else goes on working. Trying again draws only this part anew.`,usage:`Usage`,usageText:`128 documents this month.`,raise:`Cause an error`,custom:`A frame of your own`}});function T({broken:e}){let t=f(w);if(e)throw Error(`The usage has no total`);return(0,v.jsx)(`p`,{children:t.usageText})}var E={display:`grid`,justifyItems:`start`,gap:`var(--space-6)`,width:480};function D(){let e=f(w),[n,r]=(0,_.useState)(!1);return(0,v.jsxs)(`div`,{style:E,children:[(0,v.jsx)(t,{tone:`danger-soft`,size:`small`,onClick:()=>r(!0),children:e.raise}),(0,v.jsx)(b,{id:`usage`,name:e.usage,frame:`bar`,onRetry:()=>r(!1),children:()=>(0,v.jsx)(T,{broken:n})})]})}function O(){let e=f(w),[n,r]=(0,_.useState)(!1);return(0,v.jsxs)(`div`,{style:E,children:[(0,v.jsx)(t,{tone:`danger-soft`,size:`small`,onClick:()=>r(!0),children:e.raise}),(0,v.jsx)(b,{id:`usage`,name:e.usage,frame:`card`,onRetry:()=>r(!1),children:()=>(0,v.jsx)(T,{broken:n})})]})}function k(){let e=f(w),[n,r]=(0,_.useState)(!1);return(0,v.jsxs)(`div`,{style:E,children:[(0,v.jsx)(t,{tone:`danger-soft`,size:`small`,onClick:()=>r(!0),children:e.raise}),(0,v.jsx)(b,{id:`usage`,name:e.usage,frame:`dialog`,onRetry:()=>r(!1),children:()=>(0,v.jsx)(T,{broken:n})})]})}function A(){let e=f(w),[n,r]=(0,_.useState)(!1);return(0,v.jsxs)(`div`,{style:E,children:[(0,v.jsx)(t,{tone:`danger-soft`,size:`small`,onClick:()=>r(!0),children:e.raise}),(0,v.jsx)(b,{id:`usage`,name:e.usage,frame:`bar`,message:e.message,retryLabel:e.again,onRetry:()=>r(!1),children:()=>(0,v.jsx)(T,{broken:n})})]})}function j(){let e=f(w),[n,r]=(0,_.useState)(!1);return(0,v.jsxs)(`div`,{style:E,children:[(0,v.jsx)(t,{tone:`danger-soft`,size:`small`,onClick:()=>r(!0),children:e.raise}),(0,v.jsx)(b,{id:`usage`,name:e.usage,frame:t=>(0,v.jsxs)(d,{children:[(0,v.jsx)(i,{children:(0,v.jsx)(u,{children:e.usage})}),t]}),onRetry:()=>r(!1),children:()=>(0,v.jsx)(T,{broken:n})})]})}function M(){let e=f(w);return(0,v.jsxs)(l,{children:[(0,v.jsx)(s,{id:`basic`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { Pane } from "./ui/pane";

function Usage({ broken }: { readonly broken: boolean }) {
  if (broken) throw new Error("The usage has no total");
  return <p>今月は128件の文書を作成しました。</p>;
}

const column = {
  display: "grid",
  justifyItems: "start",
  gap: "var(--space-6)",
  width: 480,
} as const;

export function Basic() {
  const [broken, setBroken] = useState(false);
  return (
    <div style={column}>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        エラーを起こす
      </Button>
      <Pane
        id="usage"
        name="利用状況"
        frame="bar"
        onRetry={() => setBroken(false)}
      >
        {() => <Usage broken={broken} />}
      </Pane>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { Pane } from "./ui/pane";

function Usage({ broken }: { readonly broken: boolean }) {
  if (broken) throw new Error("The usage has no total");
  return <p>本月创建了 128 份文档。</p>;
}

const column = {
  display: "grid",
  justifyItems: "start",
  gap: "var(--space-6)",
  width: 480,
} as const;

export function Basic() {
  const [broken, setBroken] = useState(false);
  return (
    <div style={column}>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        触发错误
      </Button>
      <Pane
        id="usage"
        name="使用情况"
        frame="bar"
        onRetry={() => setBroken(false)}
      >
        {() => <Usage broken={broken} />}
      </Pane>
    </div>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { Pane } from "./ui/pane";

function Usage({ broken }: { readonly broken: boolean }) {
  if (broken) throw new Error("The usage has no total");
  return <p>128 documents this month.</p>;
}

const column = {
  display: "grid",
  justifyItems: "start",
  gap: "var(--space-6)",
  width: 480,
} as const;

export function Basic() {
  const [broken, setBroken] = useState(false);
  return (
    <div style={column}>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        Cause an error
      </Button>
      <Pane
        id="usage"
        name="Usage"
        frame="bar"
        onRetry={() => setBroken(false)}
      >
        {() => <Usage broken={broken} />}
      </Pane>
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.kept,note:e.keptNote,ground:`desk`,of:D}),(0,v.jsx)(s,{id:`as-card`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { Pane } from "./ui/pane";

function Usage({ broken }: { readonly broken: boolean }) {
  if (broken) throw new Error("The usage has no total");
  return <p>今月は128件の文書を作成しました。</p>;
}

const column = {
  display: "grid",
  justifyItems: "start",
  gap: "var(--space-6)",
  width: 480,
} as const;

export function AsCard() {
  const [broken, setBroken] = useState(false);
  return (
    <div style={column}>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        エラーを起こす
      </Button>
      <Pane
        id="usage"
        name="利用状況"
        frame="card"
        onRetry={() => setBroken(false)}
      >
        {() => <Usage broken={broken} />}
      </Pane>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { Pane } from "./ui/pane";

function Usage({ broken }: { readonly broken: boolean }) {
  if (broken) throw new Error("The usage has no total");
  return <p>本月创建了 128 份文档。</p>;
}

const column = {
  display: "grid",
  justifyItems: "start",
  gap: "var(--space-6)",
  width: 480,
} as const;

export function AsCard() {
  const [broken, setBroken] = useState(false);
  return (
    <div style={column}>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        触发错误
      </Button>
      <Pane
        id="usage"
        name="使用情况"
        frame="card"
        onRetry={() => setBroken(false)}
      >
        {() => <Usage broken={broken} />}
      </Pane>
    </div>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { Pane } from "./ui/pane";

function Usage({ broken }: { readonly broken: boolean }) {
  if (broken) throw new Error("The usage has no total");
  return <p>128 documents this month.</p>;
}

const column = {
  display: "grid",
  justifyItems: "start",
  gap: "var(--space-6)",
  width: 480,
} as const;

export function AsCard() {
  const [broken, setBroken] = useState(false);
  return (
    <div style={column}>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        Cause an error
      </Button>
      <Pane
        id="usage"
        name="Usage"
        frame="card"
        onRetry={() => setBroken(false)}
      >
        {() => <Usage broken={broken} />}
      </Pane>
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.card,ground:`desk`,of:O}),(0,v.jsx)(s,{id:`from-dialog`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { Pane } from "./ui/pane";

function Usage({ broken }: { readonly broken: boolean }) {
  if (broken) throw new Error("The usage has no total");
  return <p>今月は128件の文書を作成しました。</p>;
}

const column = {
  display: "grid",
  justifyItems: "start",
  gap: "var(--space-6)",
  width: 480,
} as const;

export function FromDialog() {
  const [broken, setBroken] = useState(false);
  return (
    <div style={column}>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        エラーを起こす
      </Button>
      <Pane
        id="usage"
        name="利用状況"
        frame="dialog"
        onRetry={() => setBroken(false)}
      >
        {() => <Usage broken={broken} />}
      </Pane>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { Pane } from "./ui/pane";

function Usage({ broken }: { readonly broken: boolean }) {
  if (broken) throw new Error("The usage has no total");
  return <p>本月创建了 128 份文档。</p>;
}

const column = {
  display: "grid",
  justifyItems: "start",
  gap: "var(--space-6)",
  width: 480,
} as const;

export function FromDialog() {
  const [broken, setBroken] = useState(false);
  return (
    <div style={column}>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        触发错误
      </Button>
      <Pane
        id="usage"
        name="使用情况"
        frame="dialog"
        onRetry={() => setBroken(false)}
      >
        {() => <Usage broken={broken} />}
      </Pane>
    </div>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { Pane } from "./ui/pane";

function Usage({ broken }: { readonly broken: boolean }) {
  if (broken) throw new Error("The usage has no total");
  return <p>128 documents this month.</p>;
}

const column = {
  display: "grid",
  justifyItems: "start",
  gap: "var(--space-6)",
  width: 480,
} as const;

export function FromDialog() {
  const [broken, setBroken] = useState(false);
  return (
    <div style={column}>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        Cause an error
      </Button>
      <Pane
        id="usage"
        name="Usage"
        frame="dialog"
        onRetry={() => setBroken(false)}
      >
        {() => <Usage broken={broken} />}
      </Pane>
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.dialog,note:e.dialogNote,ground:`desk`,of:k}),(0,v.jsx)(s,{id:`own-words`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { Pane } from "./ui/pane";

function Usage({ broken }: { readonly broken: boolean }) {
  if (broken) throw new Error("The usage has no total");
  return <p>今月は128件の文書を作成しました。</p>;
}

const column = {
  display: "grid",
  justifyItems: "start",
  gap: "var(--space-6)",
  width: 480,
} as const;

export function OwnWords() {
  const [broken, setBroken] = useState(false);
  return (
    <div style={column}>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        エラーを起こす
      </Button>
      <Pane
        id="usage"
        name="利用状況"
        frame="bar"
        message="利用状況を読み込めませんでした"
        retryLabel="読み込み直す"
        onRetry={() => setBroken(false)}
      >
        {() => <Usage broken={broken} />}
      </Pane>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { Pane } from "./ui/pane";

function Usage({ broken }: { readonly broken: boolean }) {
  if (broken) throw new Error("The usage has no total");
  return <p>本月创建了 128 份文档。</p>;
}

const column = {
  display: "grid",
  justifyItems: "start",
  gap: "var(--space-6)",
  width: 480,
} as const;

export function OwnWords() {
  const [broken, setBroken] = useState(false);
  return (
    <div style={column}>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        触发错误
      </Button>
      <Pane
        id="usage"
        name="使用情况"
        frame="bar"
        message="使用情况加载失败"
        retryLabel="重新加载"
        onRetry={() => setBroken(false)}
      >
        {() => <Usage broken={broken} />}
      </Pane>
    </div>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { Pane } from "./ui/pane";

function Usage({ broken }: { readonly broken: boolean }) {
  if (broken) throw new Error("The usage has no total");
  return <p>128 documents this month.</p>;
}

const column = {
  display: "grid",
  justifyItems: "start",
  gap: "var(--space-6)",
  width: 480,
} as const;

export function OwnWords() {
  const [broken, setBroken] = useState(false);
  return (
    <div style={column}>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        Cause an error
      </Button>
      <Pane
        id="usage"
        name="Usage"
        frame="bar"
        message="The usage is not available"
        retryLabel="Load again"
        onRetry={() => setBroken(false)}
      >
        {() => <Usage broken={broken} />}
      </Pane>
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.words,ground:`desk`,of:A}),(0,v.jsx)(s,{id:`own-frame`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Pane } from "./ui/pane";

function Usage({ broken }: { readonly broken: boolean }) {
  if (broken) throw new Error("The usage has no total");
  return <p>今月は128件の文書を作成しました。</p>;
}

const column = {
  display: "grid",
  justifyItems: "start",
  gap: "var(--space-6)",
  width: 480,
} as const;

export function OwnFrame() {
  const [broken, setBroken] = useState(false);
  return (
    <div style={column}>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        エラーを起こす
      </Button>
      <Pane
        id="usage"
        name="利用状況"
        frame={(notice) => (
          <Card>
            <CardHeader>
              <CardTitle>利用状況</CardTitle>
            </CardHeader>
            {notice}
          </Card>
        )}
        onRetry={() => setBroken(false)}
      >
        {() => <Usage broken={broken} />}
      </Pane>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Pane } from "./ui/pane";

function Usage({ broken }: { readonly broken: boolean }) {
  if (broken) throw new Error("The usage has no total");
  return <p>本月创建了 128 份文档。</p>;
}

const column = {
  display: "grid",
  justifyItems: "start",
  gap: "var(--space-6)",
  width: 480,
} as const;

export function OwnFrame() {
  const [broken, setBroken] = useState(false);
  return (
    <div style={column}>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        触发错误
      </Button>
      <Pane
        id="usage"
        name="使用情况"
        frame={(notice) => (
          <Card>
            <CardHeader>
              <CardTitle>使用情况</CardTitle>
            </CardHeader>
            {notice}
          </Card>
        )}
        onRetry={() => setBroken(false)}
      >
        {() => <Usage broken={broken} />}
      </Pane>
    </div>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Pane } from "./ui/pane";

function Usage({ broken }: { readonly broken: boolean }) {
  if (broken) throw new Error("The usage has no total");
  return <p>128 documents this month.</p>;
}

const column = {
  display: "grid",
  justifyItems: "start",
  gap: "var(--space-6)",
  width: 480,
} as const;

export function OwnFrame() {
  const [broken, setBroken] = useState(false);
  return (
    <div style={column}>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        Cause an error
      </Button>
      <Pane
        id="usage"
        name="Usage"
        frame={(notice) => (
          <Card>
            <CardHeader>
              <CardTitle>Usage</CardTitle>
            </CardHeader>
            {notice}
          </Card>
        )}
        onRetry={() => setBroken(false)}
      >
        {() => <Usage broken={broken} />}
      </Pane>
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.custom,ground:`desk`,of:j})]})}export{M as default,C as meta};