import{$r as e,Bs as t,Cl as n,Mr as r,Nc as i,Sl as a,Ta as o,ci as s,g as c,h as l,oi as u,tc as d,zs as f}from"./index-B076_Xk3.js";var p=n(a(),1),m=i(),h={title:{ja:`遅延読み込み`,zh:`按需加载`,en:`Lazy code`},group:`motion`,order:3},g=u({ja:{lazy:`必要になってから読み込む`,lazyNote:`ポインターが重なった時点で先に読み込みます。届いたあとはすぐに描かれ、スケルトンはちらつきません。`,write:`本文を入力できます。`,closed:`編集画面は閉じています。`,close:`閉じる`,edit:`編集する`},zh:{lazy:`用到时才加载`,lazyNote:`悬停时预先加载。代码到达后立即画出，骨架不会闪现。`,write:`可以输入正文了。`,closed:`编辑界面已关闭。`,close:`关闭`,edit:`编辑`},en:{lazy:`Loaded when it is needed`,lazyNote:`Hovering loads it ahead. Code that has arrived is drawn at once, without a flash of skeleton.`,write:`You can write here now.`,closed:`The editor is closed.`,close:`Close`,edit:`Edit`}});function _(){let e=s(g);return(0,m.jsx)(`p`,{style:{margin:0},children:e.write})}var v=()=>f(()=>new Promise(e=>{window.setTimeout(()=>e(_),1200)}));function y({code:e}){let n=t(e);return n===void 0?(0,m.jsx)(o,{width:180,line:22}):(0,m.jsx)(n,{})}function b(){let t=s(g),[n,i]=(0,p.useState)(v),[a,o]=(0,p.useState)(!1);return(0,m.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`minmax(0, 1fr)`,justifyItems:`start`,gap:`var(--space-8)`},children:[(0,m.jsx)(d,{tone:`ghost`,onPointerEnter:()=>void n.preload(),onClick:()=>{a&&i(v),o(!a)},children:(0,m.jsx)(r,{current:a?t.close:t.edit,variants:[t.close,t.edit],align:`center`})}),(0,m.jsx)(e,{style:{width:420,maxWidth:`100%`},children:a?(0,m.jsx)(y,{code:n}):t.closed})]})}function x(){let e=s(g);return(0,m.jsx)(c,{children:(0,m.jsx)(l,{id:`when-needed`,code:{ja:`import { useState } from "react";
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