import{Gc as e,Kc as t,Ms as n,Nr as r,Oc as i,bs as a,ci as o,dr as s,fr as c,oi as l,uc as u,ys as d}from"./index-B9DE45x2.js";var f=t(e(),1),p=u(),m={title:{ja:`幅の変わらない文字`,zh:`定宽文字`,en:`Stable text`},group:`display`,order:3},h=l({ja:{align:`そろえ方`,alignNote:`幅はいつもいちばん長い文字に合わせてあります。押すと切り替わります。`,body:`本文`,heading:`見出し`,numbered:`番号付きリスト`,quote:`引用`,scene:`録音の操作`,sceneNote:`文字が変わっても、隣のボタンは動きません。`,pause:`一時停止`,resume:`録音を再開する`,end:`会議を終了`},zh:{align:`对齐`,alignNote:`宽度始终等于最长的那一项。点击切换。`,body:`正文`,heading:`标题`,numbered:`编号列表`,quote:`引用`,scene:`录音操作`,sceneNote:`文字变化时，旁边的按钮不移动。`,pause:`暂停`,resume:`继续录音`,end:`结束会议`},en:{align:`Alignment`,alignNote:`The width is always that of the longest text. Press to change it.`,body:`Body`,heading:`Heading`,numbered:`Numbered list`,quote:`Quote`,scene:`Recording controls`,sceneNote:`When the text changes, the button beside it stays put.`,pause:`Pause`,resume:`Resume recording`,end:`End meeting`}});function g(){let e=o(h),t=[e.body,e.heading,e.numbered,e.quote],[l,u]=(0,f.useState)(0),[m,g]=(0,f.useState)(!1),_=t[l%t.length]??t[0];return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(c,{title:e.align,props:[`align`],note:e.alignNote,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { StableText } from "./ui/stable-text";

const views = ["本文", "見出し", "番号付きリスト", "引用"] as const;
const [view, setView] = useState(0);
const current = views[view % views.length] ?? views[0];

{(["start", "center", "end"] as const).map((align) => (
  <div key={align}>
    <Button tone="ghost" onClick={() => setView(view + 1)}>
      <StableText current={current} variants={views} align={align} />
    </Button>
  </div>
))}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { StableText } from "./ui/stable-text";

const views = ["正文", "标题", "编号列表", "引用"] as const;
const [view, setView] = useState(0);
const current = views[view % views.length] ?? views[0];

{(["start", "center", "end"] as const).map((align) => (
  <div key={align}>
    <Button tone="ghost" onClick={() => setView(view + 1)}>
      <StableText current={current} variants={views} align={align} />
    </Button>
  </div>
))}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { StableText } from "./ui/stable-text";

const views = ["Body", "Heading", "Numbered list", "Quote"] as const;
const [view, setView] = useState(0);
const current = views[view % views.length] ?? views[0];

{(["start", "center", "end"] as const).map((align) => (
  <div key={align}>
    <Button tone="ghost" onClick={() => setView(view + 1)}>
      <StableText current={current} variants={views} align={align} />
    </Button>
  </div>
))}`},children:[`start`,`center`,`end`].map(e=>(0,p.jsx)(s,{name:e,children:(0,p.jsx)(n,{tone:`ghost`,onClick:()=>u(l+1),children:(0,p.jsx)(r,{current:_,variants:t,align:e})})},e))}),(0,p.jsx)(c,{title:e.scene,note:e.sceneNote,code:{ja:`import { Play } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Icon, PauseGlyph } from "./ui/icon";
import { StableText } from "./ui/stable-text";

const [running, setRunning] = useState(false);

<Button
  tone="primary"
  leading={running ? <PauseGlyph size={16} /> : <Icon icon={Play} />}
  onClick={() => setRunning(!running)}
>
  <StableText
    current={running ? "一時停止" : "録音を再開する"}
    variants={["一時停止", "録音を再開する"]}
    align="center"
  />
</Button>
<Button tone="ghost">会議を終了</Button>`,zh:`import { Play } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Icon, PauseGlyph } from "./ui/icon";
import { StableText } from "./ui/stable-text";

const [running, setRunning] = useState(false);

<Button
  tone="primary"
  leading={running ? <PauseGlyph size={16} /> : <Icon icon={Play} />}
  onClick={() => setRunning(!running)}
>
  <StableText
    current={running ? "暂停" : "继续录音"}
    variants={["暂停", "继续录音"]}
    align="center"
  />
</Button>
<Button tone="ghost">结束会议</Button>`,en:`import { Play } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Icon, PauseGlyph } from "./ui/icon";
import { StableText } from "./ui/stable-text";

const [running, setRunning] = useState(false);

<Button
  tone="primary"
  leading={running ? <PauseGlyph size={16} /> : <Icon icon={Play} />}
  onClick={() => setRunning(!running)}
>
  <StableText
    current={running ? "Pause" : "Resume recording"}
    variants={["Pause", "Resume recording"]}
    align="center"
  />
</Button>
<Button tone="ghost">End meeting</Button>`},children:(0,p.jsxs)(s,{children:[(0,p.jsx)(n,{tone:`primary`,leading:m?(0,p.jsx)(a,{size:16}):(0,p.jsx)(d,{icon:i}),onClick:()=>g(!m),children:(0,p.jsx)(r,{current:m?e.pause:e.resume,variants:[e.pause,e.resume],align:`center`})}),(0,p.jsx)(n,{tone:`ghost`,children:e.end})]})})]})}export{g as default,m as meta};