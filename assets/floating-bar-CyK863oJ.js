import{t as e}from"./arrow-left-CgKwPvDe.js";import{t}from"./folder-input-C4pTPDFc.js";import{Cl as n,Hs as r,Nc as i,Qc as a,Sl as o,Xc as s,ci as c,g as l,h as u,nc as d,oi as f,tc as p}from"./index-D_pk6Zef.js";import{n as m,t as h}from"./floating-bar-DV0fYw3Z.js";var g=n(o(),1),_=i(),v={title:{ja:`フローティングバー`,zh:`悬浮栏`,en:`Floating bar`},group:`layout`,order:15},y=f({ja:{centred:`画面の下、中央に`,centredNote:`framed は部品を一つの面にまとめます。現れるときも消えるときも動きます。`,selection:`選択中の操作`,backButton:`戻るボタン`,three:`3件を選択中`,move:`移動`,remove:`削除`,clear:`選択を解除`,back:`一覧へ戻る`},zh:{centred:`窗口底部居中`,centredNote:`framed 把各部分放在同一个表面上，出现和消失都有过渡。`,selection:`选中后的操作`,backButton:`返回按钮`,three:`已选 3 项`,move:`移动`,remove:`删除`,clear:`取消选择`,back:`返回列表`},en:{centred:`At the foot of the window`,centredNote:`With framed the parts share one surface. It moves both in and out.`,selection:`Actions on a selection`,backButton:`Back button`,three:`3 selected`,move:`Move`,remove:`Delete`,clear:`Clear the selection`,back:`Back to the list`}});function b(){let e=c(y),[n,i]=(0,g.useState)(!0);return(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(p,{tone:`ghost`,onClick:()=>i(!n),children:e.selection}),(0,_.jsxs)(h,{framed:!0,open:n,children:[(0,_.jsx)(m,{children:e.three}),(0,_.jsx)(p,{tone:`quiet`,size:`small`,leading:(0,_.jsx)(r,{icon:t}),children:e.move}),(0,_.jsx)(p,{tone:`danger-tint`,size:`small`,leading:(0,_.jsx)(r,{icon:a}),children:e.remove}),(0,_.jsx)(d,{label:e.clear,tone:`plain`,size:`small`,tooltipSide:`top`,onClick:()=>i(!1),children:(0,_.jsx)(r,{icon:s})})]})]})}function x(){let t=c(y),[n,i]=(0,g.useState)(!1);return(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(p,{tone:`ghost`,onClick:()=>i(!n),children:t.backButton}),(0,_.jsx)(h,{open:n,children:(0,_.jsx)(p,{tone:`ghost`,leading:(0,_.jsx)(r,{icon:e}),onClick:()=>i(!1),children:t.back})})]})}function S(){let e=c(y);return(0,_.jsxs)(l,{children:[(0,_.jsx)(u,{id:`selection`,code:{ja:`import { FolderInput, Trash2, X } from "lucide-react";
import { useState } from "react";
import { Button, IconButton } from "./ui/button";
import { FloatingBar, FloatingBarText } from "./ui/floating-bar";
import { Icon } from "./ui/icon";

export function Selection() {
  const [open, setOpen] = useState(true);
  return (
    <>
      <Button tone="ghost" onClick={() => setOpen(!open)}>
        選択中の操作
      </Button>
      <FloatingBar framed open={open}>
        <FloatingBarText>3件を選択中</FloatingBarText>
        <Button tone="quiet" size="small" leading={<Icon icon={FolderInput} />}>
          移動
        </Button>
        <Button
          tone="danger-tint"
          size="small"
          leading={<Icon icon={Trash2} />}
        >
          削除
        </Button>
        <IconButton
          label="選択を解除"
          tone="plain"
          size="small"
          tooltipSide="top"
          onClick={() => setOpen(false)}
        >
          <Icon icon={X} />
        </IconButton>
      </FloatingBar>
    </>
  );
}`,zh:`import { FolderInput, Trash2, X } from "lucide-react";
import { useState } from "react";
import { Button, IconButton } from "./ui/button";
import { FloatingBar, FloatingBarText } from "./ui/floating-bar";
import { Icon } from "./ui/icon";

export function Selection() {
  const [open, setOpen] = useState(true);
  return (
    <>
      <Button tone="ghost" onClick={() => setOpen(!open)}>
        选中后的操作
      </Button>
      <FloatingBar framed open={open}>
        <FloatingBarText>已选 3 项</FloatingBarText>
        <Button tone="quiet" size="small" leading={<Icon icon={FolderInput} />}>
          移动
        </Button>
        <Button
          tone="danger-tint"
          size="small"
          leading={<Icon icon={Trash2} />}
        >
          删除
        </Button>
        <IconButton
          label="取消选择"
          tone="plain"
          size="small"
          tooltipSide="top"
          onClick={() => setOpen(false)}
        >
          <Icon icon={X} />
        </IconButton>
      </FloatingBar>
    </>
  );
}`,en:`import { FolderInput, Trash2, X } from "lucide-react";
import { useState } from "react";
import { Button, IconButton } from "./ui/button";
import { FloatingBar, FloatingBarText } from "./ui/floating-bar";
import { Icon } from "./ui/icon";

export function Selection() {
  const [open, setOpen] = useState(true);
  return (
    <>
      <Button tone="ghost" onClick={() => setOpen(!open)}>
        Actions on a selection
      </Button>
      <FloatingBar framed open={open}>
        <FloatingBarText>3 selected</FloatingBarText>
        <Button tone="quiet" size="small" leading={<Icon icon={FolderInput} />}>
          Move
        </Button>
        <Button
          tone="danger-tint"
          size="small"
          leading={<Icon icon={Trash2} />}
        >
          Delete
        </Button>
        <IconButton
          label="Clear the selection"
          tone="plain"
          size="small"
          tooltipSide="top"
          onClick={() => setOpen(false)}
        >
          <Icon icon={X} />
        </IconButton>
      </FloatingBar>
    </>
  );
}`},needs:{parts:[`button`,`icon`],packages:[]},title:e.centred,note:e.centredNote,of:b}),(0,_.jsx)(u,{id:`back-button`,code:{ja:`import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { FloatingBar } from "./ui/floating-bar";
import { Icon } from "./ui/icon";

export function BackButton() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button tone="ghost" onClick={() => setOpen(!open)}>
        戻るボタン
      </Button>
      <FloatingBar open={open}>
        <Button
          tone="ghost"
          leading={<Icon icon={ArrowLeft} />}
          onClick={() => setOpen(false)}
        >
          一覧へ戻る
        </Button>
      </FloatingBar>
    </>
  );
}`,zh:`import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { FloatingBar } from "./ui/floating-bar";
import { Icon } from "./ui/icon";

export function BackButton() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button tone="ghost" onClick={() => setOpen(!open)}>
        返回按钮
      </Button>
      <FloatingBar open={open}>
        <Button
          tone="ghost"
          leading={<Icon icon={ArrowLeft} />}
          onClick={() => setOpen(false)}
        >
          返回列表
        </Button>
      </FloatingBar>
    </>
  );
}`,en:`import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { FloatingBar } from "./ui/floating-bar";
import { Icon } from "./ui/icon";

export function BackButton() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button tone="ghost" onClick={() => setOpen(!open)}>
        Back button
      </Button>
      <FloatingBar open={open}>
        <Button
          tone="ghost"
          leading={<Icon icon={ArrowLeft} />}
          onClick={() => setOpen(false)}
        >
          Back to the list
        </Button>
      </FloatingBar>
    </>
  );
}`},needs:{parts:[`button`,`icon`],packages:[]},title:e.backButton,of:x})]})}export{S as default,v as meta};