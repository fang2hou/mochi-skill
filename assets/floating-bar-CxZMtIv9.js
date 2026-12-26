import{t as e}from"./arrow-left-CDTjCz_h.js";import{t}from"./folder-input-SEzHeKDn.js";import{t as n}from"./trash-Wz27dcSB.js";import{Gc as r,Kc as i,Ms as a,Ns as o,Sc as s,ci as c,dc as l,mr as u,oi as d,pr as f,uc as p,ys as m}from"./index-xfvUetMA.js";var h=i(r(),1),g=p();function _({open:e=!0,framed:t=!1,className:n,...r}){return(0,g.jsx)(`div`,{className:l(`ui-floating-bar`,n),"data-open":e||void 0,"data-framed":t||void 0,inert:!e,...r})}function v({className:e,...t}){return(0,g.jsx)(`span`,{className:l(`ui-floating-bar__text`,e),...t})}var y={title:{ja:`フローティングバー`,zh:`悬浮栏`,en:`Floating bar`},group:`layout`,order:15},b=d({ja:{centred:`画面の下、中央に`,centredNote:`framed は部品を一つの面にまとめます。現れるときも消えるときも動きます。`,selection:`選択中の操作`,backButton:`戻るボタン`,three:`3件を選択中`,move:`移動`,remove:`削除`,clear:`選択を解除`,back:`一覧へ戻る`},zh:{centred:`窗口底部居中`,centredNote:`framed 把各部分放在同一个表面上，出现和消失都有过渡。`,selection:`选中后的操作`,backButton:`返回按钮`,three:`已选 3 项`,move:`移动`,remove:`删除`,clear:`取消选择`,back:`返回列表`},en:{centred:`At the foot of the window`,centredNote:`With framed the parts share one surface. It moves both in and out.`,selection:`Actions on a selection`,backButton:`Back button`,three:`3 selected`,move:`Move`,remove:`Delete`,clear:`Clear the selection`,back:`Back to the list`}});function x(){let r=c(b),[i,l]=(0,h.useState)(`selection`),d=e=>l(t=>t===e?void 0:e);return(0,g.jsxs)(u,{title:r.centred,props:[`framed`,`open`],note:r.centredNote,code:{ja:`import { ArrowLeft, FolderInput, Trash2, X } from "lucide-react";
import { useState } from "react";
import { Button, IconButton } from "./ui/button";
import { FloatingBar, FloatingBarText } from "./ui/floating-bar";
import { Icon } from "./ui/icon";

const [shown, setShown] = useState<"selection" | "back" | undefined>(
  "selection",
);
const show = (next: "selection" | "back") =>
  setShown((now) => (now === next ? undefined : next));

  <Button tone="ghost" onClick={() => show("selection")}>
    選択中の操作
  </Button>
  <Button tone="ghost" onClick={() => show("back")}>
    戻るボタン
  </Button>

<FloatingBar framed open={shown === "selection"}>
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
    onClick={() => setShown(undefined)}
  >
    <Icon icon={X} />
  </IconButton>
</FloatingBar>
<FloatingBar open={shown === "back"}>
  <Button
    tone="ghost"
    leading={<Icon icon={ArrowLeft} />}
    onClick={() => setShown(undefined)}
  >
    一覧へ戻る
  </Button>
</FloatingBar>`,zh:`import { ArrowLeft, FolderInput, Trash2, X } from "lucide-react";
import { useState } from "react";
import { Button, IconButton } from "./ui/button";
import { FloatingBar, FloatingBarText } from "./ui/floating-bar";
import { Icon } from "./ui/icon";

const [shown, setShown] = useState<"selection" | "back" | undefined>(
  "selection",
);
const show = (next: "selection" | "back") =>
  setShown((now) => (now === next ? undefined : next));

  <Button tone="ghost" onClick={() => show("selection")}>
    选中后的操作
  </Button>
  <Button tone="ghost" onClick={() => show("back")}>
    返回按钮
  </Button>

<FloatingBar framed open={shown === "selection"}>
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
    onClick={() => setShown(undefined)}
  >
    <Icon icon={X} />
  </IconButton>
</FloatingBar>
<FloatingBar open={shown === "back"}>
  <Button
    tone="ghost"
    leading={<Icon icon={ArrowLeft} />}
    onClick={() => setShown(undefined)}
  >
    返回列表
  </Button>
</FloatingBar>`,en:`import { ArrowLeft, FolderInput, Trash2, X } from "lucide-react";
import { useState } from "react";
import { Button, IconButton } from "./ui/button";
import { FloatingBar, FloatingBarText } from "./ui/floating-bar";
import { Icon } from "./ui/icon";

const [shown, setShown] = useState<"selection" | "back" | undefined>(
  "selection",
);
const show = (next: "selection" | "back") =>
  setShown((now) => (now === next ? undefined : next));

  <Button tone="ghost" onClick={() => show("selection")}>
    Actions on a selection
  </Button>
  <Button tone="ghost" onClick={() => show("back")}>
    Back button
  </Button>

<FloatingBar framed open={shown === "selection"}>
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
    onClick={() => setShown(undefined)}
  >
    <Icon icon={X} />
  </IconButton>
</FloatingBar>
<FloatingBar open={shown === "back"}>
  <Button
    tone="ghost"
    leading={<Icon icon={ArrowLeft} />}
    onClick={() => setShown(undefined)}
  >
    Back to the list
  </Button>
</FloatingBar>`},children:[(0,g.jsxs)(f,{children:[(0,g.jsx)(a,{tone:`ghost`,onClick:()=>d(`selection`),children:r.selection}),(0,g.jsx)(a,{tone:`ghost`,onClick:()=>d(`back`),children:r.backButton})]}),(0,g.jsxs)(_,{framed:!0,open:i===`selection`,children:[(0,g.jsx)(v,{children:r.three}),(0,g.jsx)(a,{tone:`quiet`,size:`small`,leading:(0,g.jsx)(m,{icon:t}),children:r.move}),(0,g.jsx)(a,{tone:`danger-tint`,size:`small`,leading:(0,g.jsx)(m,{icon:n}),children:r.remove}),(0,g.jsx)(o,{label:r.clear,tone:`plain`,size:`small`,tooltipSide:`top`,onClick:()=>l(void 0),children:(0,g.jsx)(m,{icon:s})})]}),(0,g.jsx)(_,{open:i===`back`,children:(0,g.jsx)(a,{tone:`ghost`,leading:(0,g.jsx)(m,{icon:e}),onClick:()=>l(void 0),children:r.back})})]})}export{x as default,y as meta};