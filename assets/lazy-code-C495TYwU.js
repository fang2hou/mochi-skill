import{$r as e,Gc as t,Kc as n,Ms as r,_s as i,aa as a,ci as o,fr as s,gs as c,oi as l,uc as u}from"./index-DzGmfpB3.js";/* empty css             */var d=n(t(),1),f=u(),p={title:{ja:`遅延読み込み`,zh:`按需加载`,en:`Lazy code`},group:`motion`,order:3},m=l({ja:{lazy:`必要になってから読み込む`,lazyNote:`ポインターが重なった時点で先に読み込みます。届いたあとはすぐに描かれ、スケルトンはちらつきません。`,write:`本文を入力できます。`,closed:`編集画面は閉じています。`,close:`閉じる`,edit:`編集する`},zh:{lazy:`用到时才加载`,lazyNote:`悬停时预先加载。代码到达后立即画出，骨架不会闪现。`,write:`可以输入正文了。`,closed:`编辑界面已关闭。`,close:`关闭`,edit:`编辑`},en:{lazy:`Loaded when it is needed`,lazyNote:`Hovering loads it ahead. Code that has arrived is drawn at once, without a flash of skeleton.`,write:`You can write here now.`,closed:`The editor is closed.`,close:`Close`,edit:`Edit`}});function h(){let e=o(m);return(0,f.jsx)(`p`,{style:{margin:0},children:e.write})}var g=()=>c(()=>new Promise(e=>{window.setTimeout(()=>e(h),1200)}));function _({code:e}){let t=i(e);return t===void 0?(0,f.jsx)(a,{width:180,line:22}):(0,f.jsx)(t,{})}function v(){let t=o(m),[n,i]=(0,d.useState)(g),[a,c]=(0,d.useState)(!1);return(0,f.jsx)(s,{title:t.lazy,props:[`useLazyCode`,`lazyCode`],note:t.lazyNote,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { type LazyCode, lazyCode, useLazyCode } from "./ui/lazy-code";
import { Skeleton } from "./ui/skeleton";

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

const [code, setCode] = useState(slowEditor);
const [open, setOpen] = useState(false);

<div>
  <Card style={{ width: "min(100%, 420px)" }}>
    {open ? <LazyEditor code={code} /> : "編集画面は閉じています。"}
  </Card>
  <Button
    tone="ghost"
    onPointerEnter={() => void code.preload()}
    onClick={() => {
      if (open) setCode(slowEditor);
      setOpen(!open);
    }}
  >
    {open ? "閉じる" : "編集する"}
  </Button>
</div>`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { type LazyCode, lazyCode, useLazyCode } from "./ui/lazy-code";
import { Skeleton } from "./ui/skeleton";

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

const [code, setCode] = useState(slowEditor);
const [open, setOpen] = useState(false);

<div>
  <Card style={{ width: "min(100%, 420px)" }}>
    {open ? <LazyEditor code={code} /> : "编辑界面已关闭。"}
  </Card>
  <Button
    tone="ghost"
    onPointerEnter={() => void code.preload()}
    onClick={() => {
      if (open) setCode(slowEditor);
      setOpen(!open);
    }}
  >
    {open ? "关闭" : "编辑"}
  </Button>
</div>`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { type LazyCode, lazyCode, useLazyCode } from "./ui/lazy-code";
import { Skeleton } from "./ui/skeleton";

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

const [code, setCode] = useState(slowEditor);
const [open, setOpen] = useState(false);

<div>
  <Card style={{ width: "min(100%, 420px)" }}>
    {open ? <LazyEditor code={code} /> : "The editor is closed."}
  </Card>
  <Button
    tone="ghost"
    onPointerEnter={() => void code.preload()}
    onClick={() => {
      if (open) setCode(slowEditor);
      setOpen(!open);
    }}
  >
    {open ? "Close" : "Edit"}
  </Button>
</div>`},children:(0,f.jsxs)(`div`,{className:`pv-desk`,children:[(0,f.jsx)(e,{style:{width:`min(100%, 420px)`},children:a?(0,f.jsx)(_,{code:n}):t.closed}),(0,f.jsx)(r,{tone:`ghost`,onPointerEnter:()=>void n.preload(),onClick:()=>{a&&i(g),c(!a)},children:a?t.close:t.edit})]})})}export{v as default,p as meta};