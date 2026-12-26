import{Gt as e,Hc as t,Os as n,Vc as r,Vi as i,ac as a,gs as o,hs as s,ii as c,kr as l,l as u,ni as d,o as f,oc as p,s as m,sc as h,wc as g,zi as _,zt as v}from"./index-DhEqkKWZ.js";import{t as y}from"./elapsed-time-BhCuW2SJ.js";var b=t(r(),1),x=p(),S=15e3;function C({since:t,locale:n,className:r,...a}){let o=i(n),s=v(S);return(0,x.jsx)(`span`,{lang:n,...a,className:h(`ui-tabular`,r),children:e(s-t,o)})}var w={title:{ja:`経過時間`,zh:`计时`,en:`Elapsed time`},group:`time`,order:2},T=d({ja:{running:`動いている時計`,runningNote:`数字だけが描き直され、秒が進んでも幅は変わりません。`,minutes:`過ぎた分数`,minutesNote:`15 秒ごとに更新します。`,scene:`録音の時間`,sceneNote:`止めるとそこで止まり、再開すると続きから進みます。`,paused:`停止中`,recording:`録音中`,resume:`再開する`,pause:`一時停止`},zh:{running:`正在走的计时`,runningNote:`只有数字自己重绘，宽度不随秒数变化。`,minutes:`过去的分钟`,minutesNote:`每 15 秒更新一次。`,scene:`录音时长`,sceneNote:`暂停时停住，继续后接着数。`,paused:`已暂停`,recording:`录音中`,resume:`继续`,pause:`暂停`},en:{running:`A running clock`,runningNote:`Only the figures are drawn again, and the width holds from second to second.`,minutes:`Minutes gone by`,minutesNote:`Brought up to date every 15 seconds.`,scene:`Time of a recording`,sceneNote:`It stops when you pause and goes on from there.`,paused:`Paused`,recording:`Recording`,resume:`Resume`,pause:`Pause`}}),E=6e4;function D(){let e=c(T),[t]=(0,b.useState)(Date.now),[r,i]=(0,b.useState)(t-18*E),[d,p]=(0,b.useState)(),h=d!==void 0;return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(m,{title:e.running,props:[`ElapsedTime`],note:e.runningNote,code:{ja:`import { useState } from "react";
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
<ElapsedTime since={opened - 75 * minuteMs} />`},children:(0,x.jsxs)(f,{children:[(0,x.jsx)(y,{since:t}),(0,x.jsx)(y,{since:t-75*E})]})}),(0,x.jsx)(m,{title:e.minutes,props:[`MinutesSince`],note:e.minutesNote,code:{ja:`import { useState } from "react";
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
))}`},children:u.map(([e,n])=>(0,x.jsx)(_,{language:e,children:(0,x.jsxs)(f,{label:n,lang:e,children:[(0,x.jsx)(C,{since:t-7*E}),(0,x.jsx)(C,{since:t-42*E})]})},e))}),(0,x.jsx)(m,{title:e.scene,note:e.sceneNote,code:{ja:`import { Play } from "lucide-react";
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
</Button>`},children:(0,x.jsxs)(f,{children:[(0,x.jsxs)(a,{tone:h?`neutral`:`danger`,size:`row`,children:[h?e.paused:e.recording,` `,(0,x.jsx)(y,{since:r,until:d})]}),(0,x.jsx)(n,{tone:`ghost`,size:`small`,leading:h?(0,x.jsx)(s,{icon:g}):(0,x.jsx)(o,{size:16}),onClick:()=>{let e=Date.now();d===void 0?p(e):(i(r+e-d),p(void 0))},children:(0,x.jsx)(l,{current:h?e.resume:e.pause,variants:[e.resume,e.pause],align:`center`})})]})})]})}export{D as default,w as meta};