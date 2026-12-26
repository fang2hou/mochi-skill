import{t as e}from"./arrow-left-wZKIuptD.js";import{t}from"./folder-input-DNQ8Enpz.js";import{t as n}from"./trash-BxwXeKmb.js";import{Fs as r,Ps as i,Qc as a,Zc as o,ci as s,dr as c,fc as l,fr as u,kc as d,pc as f,ui as p,xs as m}from"./index-Bz7w2ZOD.js";var h=a(o(),1),g=l();function _({open:e=!0,framed:t=!1,className:n,...r}){return(0,g.jsx)(`div`,{className:f(`ui-floating-bar`,t&&`ui-holder`,n),"data-open":e||void 0,"data-framed":t||void 0,inert:!e,...r})}function v({className:e,...t}){return(0,g.jsx)(`span`,{className:f(`ui-floating-bar__text ui-chrome`,e),...t})}var y={title:{ja:`フローティングバー`,zh:`悬浮栏`,en:`Floating bar`},group:`layout`,order:15},b=s({ja:{centred:`画面の下、中央に`,centredNote:`framed は部品を一つの面にまとめます。現れるときも消えるときも動きます。`,selection:`選択中の操作`,backButton:`戻るボタン`,three:`3件を選択中`,move:`移動`,remove:`削除`,clear:`選択を解除`,back:`一覧へ戻る`},zh:{centred:`窗口底部居中`,centredNote:`framed 把各部分放在同一个表面上，出现和消失都有过渡。`,selection:`选中后的操作`,backButton:`返回按钮`,three:`已选 3 项`,move:`移动`,remove:`删除`,clear:`取消选择`,back:`返回列表`},en:{centred:`At the foot of the window`,centredNote:`With framed the parts share one surface. It moves both in and out.`,selection:`Actions on a selection`,backButton:`Back button`,three:`3 selected`,move:`Move`,remove:`Delete`,clear:`Clear the selection`,back:`Back to the list`}});function x(){let e=p(b),[a,o]=(0,h.useState)(!0);return(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(i,{tone:`ghost`,onClick:()=>o(!a),children:e.selection}),(0,g.jsxs)(_,{framed:!0,open:a,children:[(0,g.jsx)(v,{children:e.three}),(0,g.jsx)(i,{tone:`quiet`,size:`small`,leading:(0,g.jsx)(m,{icon:t}),children:e.move}),(0,g.jsx)(i,{tone:`danger-tint`,size:`small`,leading:(0,g.jsx)(m,{icon:n}),children:e.remove}),(0,g.jsx)(r,{label:e.clear,tone:`plain`,size:`small`,tooltipSide:`top`,onClick:()=>o(!1),children:(0,g.jsx)(m,{icon:d})})]})]})}function S(){let t=p(b),[n,r]=(0,h.useState)(!1);return(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(i,{tone:`ghost`,onClick:()=>r(!n),children:t.backButton}),(0,g.jsx)(_,{open:n,children:(0,g.jsx)(i,{tone:`ghost`,leading:(0,g.jsx)(m,{icon:e}),onClick:()=>r(!1),children:t.back})})]})}function C(){let e=p(b);return(0,g.jsxs)(u,{children:[(0,g.jsx)(c,{id:`selection`,code:{ja:`import { FolderInput, Trash2, X } from "lucide-react";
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
}`},needs:{parts:[`button`,`icon`],packages:[]},title:e.centred,note:e.centredNote,of:x}),(0,g.jsx)(c,{id:`back-button`,code:{ja:`import { ArrowLeft } from "lucide-react";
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
}`},needs:{parts:[`button`,`icon`],packages:[]},title:e.backButton,of:S})]})}export{C as default,y as meta};