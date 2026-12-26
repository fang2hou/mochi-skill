import{$s as e,Bt as t,Ft as n,Gt as r,Mc as i,Mi as a,Nc as o,Pi as s,Qs as c,Vt as l,Yr as u,Zr as d,_c as f,cs as p,ec as m,l as h,ls as g,o as _,s as v,xs as y}from"./index-C9-qxVSJ.js";var b=o(i(),1),x=e(),S=1e3;function C({since:e,until:n,locale:r,className:i,...a}){let o=s(r),[c,l]=(0,b.useState)(Date.now);return(0,b.useEffect)(()=>{if(n!==void 0)return;let t=0,r=()=>{let n=Date.now();l(n);let i=((n-e)%S+S)%S;t=window.setTimeout(r,S-i)};return r(),()=>window.clearTimeout(t)},[e,n]),(0,x.jsx)(`span`,{role:`timer`,lang:r,...a,className:m(`ui-tabular`,i),children:t((n??c)-e,o)})}var w=15e3;function T({since:e,locale:t,className:r,...i}){let a=s(t),o=n(w);return(0,x.jsx)(`span`,{lang:t,...i,className:m(`ui-tabular`,r),children:l(o-e,a)})}var E={title:{ja:`経過時間`,zh:`计时`,en:`Elapsed time`},group:`time`,order:2},D=u({ja:{running:`動いている時計`,runningNote:`数字だけが描き直され、秒が進んでも幅は変わりません。`,minutes:`過ぎた分数`,minutesNote:`15 秒ごとに更新します。`,scene:`録音の時間`,sceneNote:`止めるとそこで止まり、再開すると続きから進みます。`,paused:`停止中`,recording:`録音中`,resume:`再開する`,pause:`一時停止`},zh:{running:`正在走的计时`,runningNote:`只有数字自己重绘，宽度不随秒数变化。`,minutes:`过去的分钟`,minutesNote:`每 15 秒更新一次。`,scene:`录音时长`,sceneNote:`暂停时停住，继续后接着数。`,paused:`已暂停`,recording:`录音中`,resume:`继续`,pause:`暂停`},en:{running:`A running clock`,runningNote:`Only the figures are drawn again, and the width holds from second to second.`,minutes:`Minutes gone by`,minutesNote:`Brought up to date every 15 seconds.`,scene:`Time of a recording`,sceneNote:`It stops when you pause and goes on from there.`,paused:`Paused`,recording:`Recording`,resume:`Resume`,pause:`Pause`}}),O=6e4;function k(){let e=d(D),[t]=(0,b.useState)(Date.now),[n,i]=(0,b.useState)(t-18*O),[o,s]=(0,b.useState)(),l=o!==void 0;return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(v,{title:e.running,props:[`ElapsedTime`],note:e.runningNote,code:{ja:`import { useState } from "react";
import { ElapsedTime } from "./ui/elapsed-time";

const minuteMs = 60_000;

const [opened] = useState(Date.now);

<ElapsedTime since={opened} />
<ElapsedTime since={opened - 75 * minuteMs} />`,zh:`import { useState } from "react";
import { ElapsedTime } from "./ui/elapsed-time";

const minuteMs = 60_000;

const [opened] = useState(Date.now);

<ElapsedTime since={opened} />
<ElapsedTime since={opened - 75 * minuteMs} />`,en:`import { useState } from "react";
import { ElapsedTime } from "./ui/elapsed-time";

const minuteMs = 60_000;

const [opened] = useState(Date.now);

<ElapsedTime since={opened} />
<ElapsedTime since={opened - 75 * minuteMs} />`},children:(0,x.jsxs)(_,{children:[(0,x.jsx)(C,{since:t}),(0,x.jsx)(C,{since:t-75*O})]})}),(0,x.jsx)(v,{title:e.minutes,props:[`MinutesSince`],note:e.minutesNote,code:{ja:`import { useState } from "react";
import { MinutesSince } from "./ui/minutes-since";
import { UiTextProvider } from "./ui/ui-text";

const minuteMs = 60_000;

const [opened] = useState(Date.now);

{uiLanguages.map(([language, name]) => (
  <UiTextProvider key={language} language={language}>
    
      <MinutesSince since={opened - 7 * minuteMs} />
      <MinutesSince since={opened - 42 * minuteMs} />
    
  </UiTextProvider>
))}`,zh:`import { useState } from "react";
import { MinutesSince } from "./ui/minutes-since";
import { UiTextProvider } from "./ui/ui-text";

const minuteMs = 60_000;

const [opened] = useState(Date.now);

{uiLanguages.map(([language, name]) => (
  <UiTextProvider key={language} language={language}>
    
      <MinutesSince since={opened - 7 * minuteMs} />
      <MinutesSince since={opened - 42 * minuteMs} />
    
  </UiTextProvider>
))}`,en:`import { useState } from "react";
import { MinutesSince } from "./ui/minutes-since";
import { UiTextProvider } from "./ui/ui-text";

const minuteMs = 60_000;

const [opened] = useState(Date.now);

{uiLanguages.map(([language, name]) => (
  <UiTextProvider key={language} language={language}>
    
      <MinutesSince since={opened - 7 * minuteMs} />
      <MinutesSince since={opened - 42 * minuteMs} />
    
  </UiTextProvider>
))}`},children:h.map(([e,n])=>(0,x.jsx)(a,{language:e,children:(0,x.jsxs)(_,{label:n,lang:e,children:[(0,x.jsx)(T,{since:t-7*O}),(0,x.jsx)(T,{since:t-42*O})]})},e))}),(0,x.jsx)(v,{title:e.scene,note:e.sceneNote,code:{ja:`import { Play } from "lucide-react";
import { useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ElapsedTime } from "./ui/elapsed-time";
import { Icon, PauseGlyph } from "./ui/icon";
import { StableText } from "./ui/stable-text";

const minuteMs = 60_000;

const [opened] = useState(Date.now);
const [since, setSince] = useState(opened - 18 * minuteMs);
const [pausedAt, setPausedAt] = useState<number>();
const paused = pausedAt !== undefined;
const toggle = () => {
  const now = Date.now();
  if (pausedAt === undefined) setPausedAt(now);
  else {
    setSince(since + now - pausedAt);
    setPausedAt(undefined);
  }
};

<Badge tone={paused ? "neutral" : "danger"} size="row">
  {paused ? "停止中" : "録音中"}{" "}
  <ElapsedTime since={since} until={pausedAt} />
</Badge>
<Button
  tone="ghost"
  size="small"
  leading={paused ? <Icon icon={Play} /> : <PauseGlyph size={16} />}
  onClick={toggle}
>
  <StableText
    current={paused ? "再開する" : "一時停止"}
    variants={["再開する", "一時停止"]}
    align="center"
  />
</Button>`,zh:`import { Play } from "lucide-react";
import { useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ElapsedTime } from "./ui/elapsed-time";
import { Icon, PauseGlyph } from "./ui/icon";
import { StableText } from "./ui/stable-text";

const minuteMs = 60_000;

const [opened] = useState(Date.now);
const [since, setSince] = useState(opened - 18 * minuteMs);
const [pausedAt, setPausedAt] = useState<number>();
const paused = pausedAt !== undefined;
const toggle = () => {
  const now = Date.now();
  if (pausedAt === undefined) setPausedAt(now);
  else {
    setSince(since + now - pausedAt);
    setPausedAt(undefined);
  }
};

<Badge tone={paused ? "neutral" : "danger"} size="row">
  {paused ? "已暂停" : "录音中"}{" "}
  <ElapsedTime since={since} until={pausedAt} />
</Badge>
<Button
  tone="ghost"
  size="small"
  leading={paused ? <Icon icon={Play} /> : <PauseGlyph size={16} />}
  onClick={toggle}
>
  <StableText
    current={paused ? "继续" : "暂停"}
    variants={["继续", "暂停"]}
    align="center"
  />
</Button>`,en:`import { Play } from "lucide-react";
import { useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ElapsedTime } from "./ui/elapsed-time";
import { Icon, PauseGlyph } from "./ui/icon";
import { StableText } from "./ui/stable-text";

const minuteMs = 60_000;

const [opened] = useState(Date.now);
const [since, setSince] = useState(opened - 18 * minuteMs);
const [pausedAt, setPausedAt] = useState<number>();
const paused = pausedAt !== undefined;
const toggle = () => {
  const now = Date.now();
  if (pausedAt === undefined) setPausedAt(now);
  else {
    setSince(since + now - pausedAt);
    setPausedAt(undefined);
  }
};

<Badge tone={paused ? "neutral" : "danger"} size="row">
  {paused ? "Paused" : "Recording"}{" "}
  <ElapsedTime since={since} until={pausedAt} />
</Badge>
<Button
  tone="ghost"
  size="small"
  leading={paused ? <Icon icon={Play} /> : <PauseGlyph size={16} />}
  onClick={toggle}
>
  <StableText
    current={paused ? "Resume" : "Pause"}
    variants={["Resume", "Pause"]}
    align="center"
  />
</Button>`},children:(0,x.jsxs)(_,{children:[(0,x.jsxs)(c,{tone:l?`neutral`:`danger`,size:`row`,children:[l?e.paused:e.recording,` `,(0,x.jsx)(C,{since:n,until:o})]}),(0,x.jsx)(y,{tone:`ghost`,size:`small`,leading:l?(0,x.jsx)(p,{icon:f}):(0,x.jsx)(g,{size:16}),onClick:()=>{let e=Date.now();o===void 0?s(e):(i(n+e-o),s(void 0))},children:(0,x.jsx)(r,{current:l?e.resume:e.pause,variants:[e.resume,e.pause],align:`center`})})]})})]})}export{k as default,E as meta};