import{Pr as e,Ps as t,Qc as n,Zc as r,ci as i,dr as a,fc as o,fr as s,sa as c,ti as l,ui as u,vs as d,ys as f}from"./index-BwN-Vteh.js";var p=n(r(),1),m=o(),h={title:{ja:`遅延読み込み`,zh:`按需加载`,en:`Lazy code`},group:`motion`,order:3},g=i({ja:{lazy:`必要になってから読み込む`,lazyNote:`ポインターが重なった時点で先に読み込みます。届いたあとはすぐに描かれ、スケルトンはちらつきません。`,write:`本文を入力できます。`,closed:`編集画面は閉じています。`,close:`閉じる`,edit:`編集する`},zh:{lazy:`用到时才加载`,lazyNote:`悬停时预先加载。代码到达后立即画出，骨架不会闪现。`,write:`可以输入正文了。`,closed:`编辑界面已关闭。`,close:`关闭`,edit:`编辑`},en:{lazy:`Loaded when it is needed`,lazyNote:`Hovering loads it ahead. Code that has arrived is drawn at once, without a flash of skeleton.`,write:`You can write here now.`,closed:`The editor is closed.`,close:`Close`,edit:`Edit`}});function _(){let e=u(g);return(0,m.jsx)(`p`,{style:{margin:0},children:e.write})}var v=()=>d(()=>new Promise(e=>{window.setTimeout(()=>e(_),1200)}));function y({code:e}){let t=f(e);return t===void 0?(0,m.jsx)(c,{width:180,line:22}):(0,m.jsx)(t,{})}function b(){let n=u(g),[r,i]=(0,p.useState)(v),[a,o]=(0,p.useState)(!1);return(0,m.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`minmax(0, 1fr)`,justifyItems:`start`,gap:`var(--space-8)`},children:[(0,m.jsx)(t,{tone:`ghost`,onPointerEnter:()=>void r.preload(),onClick:()=>{a&&i(v),o(!a)},children:(0,m.jsx)(e,{current:a?n.close:n.edit,variants:[n.close,n.edit],align:`center`})}),(0,m.jsx)(l,{style:{width:420,maxWidth:`100%`},children:a?(0,m.jsx)(y,{code:r}):n.closed})]})}function x(){let e=u(g);return(0,m.jsx)(s,{children:(0,m.jsx)(a,{id:`when-needed`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { type LazyCode, lazyCode, useLazyCode } from "./ui/lazy-code";
import { Skeleton } from "./ui/skeleton";
import { StableText } from "./ui/stable-text";

function Editor() {
  return <p style={{ margin: 0 }}>本文を入力できます。</p>;
}

const slowEditor = () =>
  lazyCode(
    () =>
      new Promise<typeof Editor>((resolve) => {
        window.setTimeout(() => resolve(Editor), 1200);
      }),
  );

function LazyEditor({ code }: { readonly code: LazyCode<typeof Editor> }) {
  const Loaded = useLazyCode(code);
  return Loaded === undefined ? <Skeleton width={180} line={22} /> : <Loaded />;
}

export function WhenNeeded() {
  const [code, setCode] = useState(slowEditor);
  const [open, setOpen] = useState(false);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "start",
        gap: "var(--space-8)",
      }}
    >
      <Button
        tone="ghost"
        onPointerEnter={() => void code.preload()}
        onClick={() => {
          if (open) setCode(slowEditor);
          setOpen(!open);
        }}
      >
        <StableText
          current={open ? "閉じる" : "編集する"}
          variants={["閉じる", "編集する"]}
          align="center"
        />
      </Button>
      <Card style={{ width: 420, maxWidth: "100%" }}>
        {open ? <LazyEditor code={code} /> : "編集画面は閉じています。"}
      </Card>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { type LazyCode, lazyCode, useLazyCode } from "./ui/lazy-code";
import { Skeleton } from "./ui/skeleton";
import { StableText } from "./ui/stable-text";

function Editor() {
  return <p style={{ margin: 0 }}>可以输入正文了。</p>;
}

const slowEditor = () =>
  lazyCode(
    () =>
      new Promise<typeof Editor>((resolve) => {
        window.setTimeout(() => resolve(Editor), 1200);
      }),
  );

function LazyEditor({ code }: { readonly code: LazyCode<typeof Editor> }) {
  const Loaded = useLazyCode(code);
  return Loaded === undefined ? <Skeleton width={180} line={22} /> : <Loaded />;
}

export function WhenNeeded() {
  const [code, setCode] = useState(slowEditor);
  const [open, setOpen] = useState(false);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "start",
        gap: "var(--space-8)",
      }}
    >
      <Button
        tone="ghost"
        onPointerEnter={() => void code.preload()}
        onClick={() => {
          if (open) setCode(slowEditor);
          setOpen(!open);
        }}
      >
        <StableText
          current={open ? "关闭" : "编辑"}
          variants={["关闭", "编辑"]}
          align="center"
        />
      </Button>
      <Card style={{ width: 420, maxWidth: "100%" }}>
        {open ? <LazyEditor code={code} /> : "编辑界面已关闭。"}
      </Card>
    </div>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { type LazyCode, lazyCode, useLazyCode } from "./ui/lazy-code";
import { Skeleton } from "./ui/skeleton";
import { StableText } from "./ui/stable-text";

function Editor() {
  return <p style={{ margin: 0 }}>You can write here now.</p>;
}

const slowEditor = () =>
  lazyCode(
    () =>
      new Promise<typeof Editor>((resolve) => {
        window.setTimeout(() => resolve(Editor), 1200);
      }),
  );

function LazyEditor({ code }: { readonly code: LazyCode<typeof Editor> }) {
  const Loaded = useLazyCode(code);
  return Loaded === undefined ? <Skeleton width={180} line={22} /> : <Loaded />;
}

export function WhenNeeded() {
  const [code, setCode] = useState(slowEditor);
  const [open, setOpen] = useState(false);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "start",
        gap: "var(--space-8)",
      }}
    >
      <Button
        tone="ghost"
        onPointerEnter={() => void code.preload()}
        onClick={() => {
          if (open) setCode(slowEditor);
          setOpen(!open);
        }}
      >
        <StableText
          current={open ? "Close" : "Edit"}
          variants={["Close", "Edit"]}
          align="center"
        />
      </Button>
      <Card style={{ width: 420, maxWidth: "100%" }}>
        {open ? <LazyEditor code={code} /> : "The editor is closed."}
      </Card>
    </div>
  );
}`},needs:{parts:[`button`,`card`,`skeleton`,`stable-text`],packages:[]},title:e.lazy,note:e.lazyNote,ground:`desk`,of:b})})}export{x as default,h as meta};