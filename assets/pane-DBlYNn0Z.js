import{Bs as e,Mc as t,Qr as n,Sl as r,ai as i,da as a,ec as o,g as s,h as c,ni as l,ri as u,si as d,xl as f}from"./index-Bgmy5PBs.js";import{t as p}from"./error-bar-B1D127UO.js";import{t as m}from"./page-DNXxrIV6.js";import{r as h,t as g}from"./toast-CjLq5GlO.js";var _=r(f(),1),v=t(),y={ja:{broken:`{name}を表示できませんでした`,retry:`再試行`},zh:{broken:`无法显示{name}`,retry:`重试`},"zh-Hant":{broken:`無法顯示{name}`,retry:`重試`},ko:{broken:`{name} 표시 중 문제가 발생했습니다`,retry:`다시 시도`},en:{broken:`Couldn’t display {name}`,retry:`Try again`}},b=class extends _.Component{constructor(...e){super(...e),this.state={broken:!1},this.#e=()=>{this.props.onRetry?.(),this.setState({broken:!1})}}static getDerivedStateFromError(){return{broken:!0}}componentDidCatch(t){let{id:n,onBroken:r}=this.props;e(`pane`,t,n),r?.()}#e;render(){let{name:e,frame:t,message:n,retryLabel:r,children:i}=this.props;return this.state.broken?(0,v.jsx)(S,{name:e,frame:t,message:n,retryLabel:r,onRetry:this.#e}):(0,v.jsx)(x,{draw:i})}};function x({draw:e}){return e()}function S({name:e,frame:t,message:r,retryLabel:i,onRetry:s}){let c=a(y,{broken:r,retry:i}),l=c.broken.replace(`{name}`,()=>e);if(t===`dialog`)return(0,v.jsx)(h,{children:(0,v.jsx)(g,{urgent:!0,onClose:s,children:l})});let u=(0,v.jsx)(p,{action:(0,v.jsx)(o,{tone:`ghost`,size:`compact`,onClick:s,children:c.retry}),children:l});if(typeof t==`function`)return t(u);switch(t){case`bar`:return u;case`card`:return(0,v.jsx)(n,{children:u});case`screen`:return(0,v.jsx)(m,{children:(0,v.jsx)(n,{size:`large`,children:u})})}}var C={title:{ja:`ペイン`,zh:`窗格`,en:`Pane`},group:`layout`,order:16},w=i({ja:{card:`カードの枠`,dialog:`ダイアログの場合`,words:`文言を替える`,dialogNote:`ダイアログではトーストで知らせ、開き直すと再試行になります。`,message:`利用状況を読み込めませんでした`,again:`読み込み直す`,kept:`エラーは自分の枠の中だけに`,keptNote:`ほかの部分はそのまま使えます。再試行すると、その部分だけを描き直します。`,usage:`利用状況`,usageText:`今月は128件の文書を作成しました。`,raise:`エラーを起こす`,custom:`自分の枠`},zh:{card:`卡片样式`,dialog:`对话框中出错`,words:`更换文字`,dialogNote:`对话框出错时用轻提示告知，重新打开即可重试。`,message:`使用情况加载失败`,again:`重新加载`,kept:`错误留在自己的窗格里`,keptNote:`其余部分照常工作，重试只会重新绘制这一部分。`,usage:`使用情况`,usageText:`本月创建了 128 份文档。`,raise:`触发错误`,custom:`自定义`},en:{card:`Framed as a card`,dialog:`In a dialog`,words:`Your own words`,dialogNote:`A dialog leaves a toast, and opening it again tries again.`,message:`The usage is not available`,again:`Load again`,kept:`An error stays in its own pane`,keptNote:`Everything else goes on working. Trying again draws only this part anew.`,usage:`Usage`,usageText:`128 documents this month.`,raise:`Cause an error`,custom:`A frame of your own`}});function T({broken:e}){let t=d(w);if(e)throw Error(`The usage has no total`);return(0,v.jsx)(`p`,{children:t.usageText})}var E={display:`grid`,justifyItems:`start`,gap:`var(--space-6)`,width:480};function D(){let e=d(w),[t,n]=(0,_.useState)(!1);return(0,v.jsxs)(`div`,{style:E,children:[(0,v.jsx)(o,{tone:`danger-soft`,size:`small`,onClick:()=>n(!0),children:e.raise}),(0,v.jsx)(b,{id:`usage`,name:e.usage,frame:`bar`,onRetry:()=>n(!1),children:()=>(0,v.jsx)(T,{broken:t})})]})}function O(){let e=d(w),[t,n]=(0,_.useState)(!1);return(0,v.jsxs)(`div`,{style:E,children:[(0,v.jsx)(o,{tone:`danger-soft`,size:`small`,onClick:()=>n(!0),children:e.raise}),(0,v.jsx)(b,{id:`usage`,name:e.usage,frame:`card`,onRetry:()=>n(!1),children:()=>(0,v.jsx)(T,{broken:t})})]})}function k(){let e=d(w),[t,n]=(0,_.useState)(!1);return(0,v.jsxs)(`div`,{style:E,children:[(0,v.jsx)(o,{tone:`danger-soft`,size:`small`,onClick:()=>n(!0),children:e.raise}),(0,v.jsx)(b,{id:`usage`,name:e.usage,frame:`dialog`,onRetry:()=>n(!1),children:()=>(0,v.jsx)(T,{broken:t})})]})}function A(){let e=d(w),[t,n]=(0,_.useState)(!1);return(0,v.jsxs)(`div`,{style:E,children:[(0,v.jsx)(o,{tone:`danger-soft`,size:`small`,onClick:()=>n(!0),children:e.raise}),(0,v.jsx)(b,{id:`usage`,name:e.usage,frame:`bar`,message:e.message,retryLabel:e.again,onRetry:()=>n(!1),children:()=>(0,v.jsx)(T,{broken:t})})]})}function j(){let e=d(w),[t,r]=(0,_.useState)(!1);return(0,v.jsxs)(`div`,{style:E,children:[(0,v.jsx)(o,{tone:`danger-soft`,size:`small`,onClick:()=>r(!0),children:e.raise}),(0,v.jsx)(b,{id:`usage`,name:e.usage,frame:t=>(0,v.jsxs)(n,{children:[(0,v.jsx)(l,{children:(0,v.jsx)(u,{children:e.usage})}),t]}),onRetry:()=>r(!1),children:()=>(0,v.jsx)(T,{broken:t})})]})}function M(){let e=d(w);return(0,v.jsxs)(s,{children:[(0,v.jsx)(c,{id:`basic`,code:{ja:`import { useState } from "react";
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
}`},needs:{parts:[],packages:[]},title:e.kept,note:e.keptNote,ground:`desk`,of:D}),(0,v.jsx)(c,{id:`as-card`,code:{ja:`import { useState } from "react";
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
}`},needs:{parts:[],packages:[]},title:e.card,ground:`desk`,of:O}),(0,v.jsx)(c,{id:`from-dialog`,code:{ja:`import { useState } from "react";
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
}`},needs:{parts:[],packages:[]},title:e.dialog,note:e.dialogNote,ground:`desk`,of:k}),(0,v.jsx)(c,{id:`own-words`,code:{ja:`import { useState } from "react";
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
}`},needs:{parts:[],packages:[]},title:e.words,ground:`desk`,of:A}),(0,v.jsx)(c,{id:`own-frame`,code:{ja:`import { useState } from "react";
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