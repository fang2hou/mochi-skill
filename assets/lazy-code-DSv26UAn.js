import{Ar as e,Dc as t,Ns as n,Ps as r,Ys as i,Zr as a,g as o,h as s,ii as c,ml as l,oi as u,pl as d,xa as f}from"./index-Bm6jfikJ.js";var p=l(d(),1),m=t(),h={title:{ja:`遅延読み込み`,zh:`按需加载`,en:`Lazy code`},group:`motion`,order:3},g=c({ja:{lazy:`必要になってから読み込む`,lazyNote:`ポインターが重なった時点で先に読み込みます。届いたあとはすぐに描かれ、スケルトンはちらつきません。`,write:`本文を入力できます。`,closed:`編集画面は閉じています。`,close:`閉じる`,edit:`編集する`},zh:{lazy:`用到时才加载`,lazyNote:`悬停时预先加载。代码到达后立即画出，骨架不会闪现。`,write:`可以输入正文了。`,closed:`编辑界面已关闭。`,close:`关闭`,edit:`编辑`},en:{lazy:`Loaded when it is needed`,lazyNote:`Hovering loads it ahead. Code that has arrived is drawn at once, without a flash of skeleton.`,write:`You can write here now.`,closed:`The editor is closed.`,close:`Close`,edit:`Edit`}});function _(){let e=u(g);return(0,m.jsx)(`p`,{style:{margin:0},children:e.write})}var v=()=>n(()=>new Promise(e=>{window.setTimeout(()=>e(_),1200)}));function y({code:e}){let t=r(e);return t===void 0?(0,m.jsx)(f,{width:180,line:22}):(0,m.jsx)(t,{})}function b(){let t=u(g),[n,r]=(0,p.useState)(v),[o,s]=(0,p.useState)(!1);return(0,m.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`minmax(0, 1fr)`,justifyItems:`start`,gap:`var(--space-8)`},children:[(0,m.jsx)(i,{tone:`ghost`,onPointerEnter:()=>void n.preload(),onClick:()=>{o&&r(v),s(!o)},children:(0,m.jsx)(e,{current:o?t.close:t.edit,variants:[t.close,t.edit],align:`center`})}),(0,m.jsx)(a,{style:{width:420,maxWidth:`100%`},children:o?(0,m.jsx)(y,{code:n}):t.closed})]})}function x(){let e=u(g);return(0,m.jsx)(o,{children:(0,m.jsx)(s,{id:`when-needed`,code:{ja:`import { useState } from "react";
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