import{Gi as e,Lt as t,Pc as n,Pr as r,Ps as i,Qc as a,Ss as o,Zc as s,ci as c,dc as l,dr as u,fc as d,fr as f,jt as p,pc as m,pr as h,qi as g,ui as _,xs as v}from"./index-C4WDyg1P.js";import{t as y}from"./elapsed-time-DG8CZt9s.js";var b=a(s(),1),x=d(),S=15e3;function C({since:e,locale:n,className:r,...i}){let a=g(n),o=p(S);return(0,x.jsx)(`span`,{lang:n,...i,className:m(`ui-tabular`,r),children:t(o-e,a)})}var w={title:{ja:`経過時間`,zh:`计时`,en:`Elapsed time`},group:`time`,order:2},T=c({ja:{basic:`動いている時計`,basicNote:`数字だけが描き直され、秒が進んでも幅は変わりません。`,hours:`1時間を超えたとき`,stopped:`止まった時間`,stoppedNote:`until を渡すと、その時刻で止まります。`,minutes:`過ぎた分数`,minutesNote:`15 秒ごとに更新します。`,languages:`ほかの言語`,scene:`録音の時間`,sceneNote:`止めるとそこで止まり、再開すると続きから進みます。`,paused:`停止中`,recording:`録音中`,resume:`再開する`,pause:`一時停止`},zh:{basic:`正在走的计时`,basicNote:`只有数字自己重绘，宽度不随秒数变化。`,hours:`超过一小时`,stopped:`停住的时间`,stoppedNote:`传入 until，就停在那个时刻。`,minutes:`过去的分钟`,minutesNote:`每 15 秒更新一次。`,languages:`其他语言`,scene:`录音时长`,sceneNote:`暂停时停住，继续后接着数。`,paused:`已暂停`,recording:`录音中`,resume:`继续`,pause:`暂停`},en:{basic:`A running clock`,basicNote:`Only the figures are drawn again, and the width holds from second to second.`,hours:`Past an hour`,stopped:`Standing still`,stoppedNote:`Given until, it stops at that moment.`,minutes:`Minutes gone by`,minutesNote:`Brought up to date every 15 seconds.`,languages:`Other languages`,scene:`Time of a recording`,sceneNote:`It stops when you pause and goes on from there.`,paused:`Paused`,recording:`Recording`,resume:`Resume`,pause:`Pause`}});function E(){let[e]=(0,b.useState)(Date.now);return(0,x.jsx)(y,{since:e})}function D(){let[e]=(0,b.useState)(()=>Date.now()-45e5);return(0,x.jsx)(y,{since:e})}function O(){let[e]=(0,b.useState)(()=>Date.now()-154e3),[t]=(0,b.useState)(Date.now);return(0,x.jsx)(y,{since:e,until:t})}function k(){let[e]=(0,b.useState)(()=>Date.now()-42e4);return(0,x.jsx)(C,{since:e})}function A(){let[t]=(0,b.useState)(()=>Date.now()-252e4);return(0,x.jsxs)(h,{by:`language`,children:[(0,x.jsx)(e,{language:`ja`,children:(0,x.jsx)(`span`,{lang:`ja`,children:(0,x.jsx)(C,{since:t})})}),(0,x.jsx)(e,{language:`zh`,children:(0,x.jsx)(`span`,{lang:`zh`,children:(0,x.jsx)(C,{since:t})})}),(0,x.jsx)(e,{language:`ko`,children:(0,x.jsx)(`span`,{lang:`ko`,children:(0,x.jsx)(C,{since:t})})}),(0,x.jsx)(e,{language:`en`,children:(0,x.jsx)(`span`,{lang:`en`,children:(0,x.jsx)(C,{since:t})})})]})}function j(){let e=_(T),[t,a]=(0,b.useState)(()=>Date.now()-108e4),[s,c]=(0,b.useState)(),u=s!==void 0;return(0,x.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`var(--space-5)`},children:[(0,x.jsxs)(l,{tone:u?`neutral`:`danger`,size:`row`,children:[(0,x.jsx)(r,{current:u?e.paused:e.recording,variants:[e.paused,e.recording]}),` `,(0,x.jsx)(y,{since:t,until:s})]}),(0,x.jsx)(i,{tone:`ghost`,size:`small`,leading:u?(0,x.jsx)(v,{icon:n}):(0,x.jsx)(o,{size:16}),onClick:()=>{s===void 0?c(Date.now()):(a(t+Date.now()-s),c(void 0))},children:(0,x.jsx)(r,{current:u?e.resume:e.pause,variants:[e.resume,e.pause],align:`center`})})]})}function M(){let e=_(T);return(0,x.jsxs)(f,{children:[(0,x.jsx)(u,{id:`basic`,code:{ja:`import { useState } from "react";
import { ElapsedTime } from "./ui/elapsed-time";

export function Basic() {
  const [since] = useState(Date.now);
  return <ElapsedTime since={since} />;
}`,zh:`import { useState } from "react";
import { ElapsedTime } from "./ui/elapsed-time";

export function Basic() {
  const [since] = useState(Date.now);
  return <ElapsedTime since={since} />;
}`,en:`import { useState } from "react";
import { ElapsedTime } from "./ui/elapsed-time";

export function Basic() {
  const [since] = useState(Date.now);
  return <ElapsedTime since={since} />;
}`},needs:{parts:[],packages:[]},title:e.basic,note:e.basicNote,of:E}),(0,x.jsx)(u,{id:`hours`,code:{ja:`import { useState } from "react";
import { ElapsedTime } from "./ui/elapsed-time";

export function Hours() {
  const [since] = useState(() => Date.now() - 75 * 60_000);
  return <ElapsedTime since={since} />;
}`,zh:`import { useState } from "react";
import { ElapsedTime } from "./ui/elapsed-time";

export function Hours() {
  const [since] = useState(() => Date.now() - 75 * 60_000);
  return <ElapsedTime since={since} />;
}`,en:`import { useState } from "react";
import { ElapsedTime } from "./ui/elapsed-time";

export function Hours() {
  const [since] = useState(() => Date.now() - 75 * 60_000);
  return <ElapsedTime since={since} />;
}`},needs:{parts:[],packages:[]},title:e.hours,of:D}),(0,x.jsx)(u,{id:`stopped`,code:{ja:`import { useState } from "react";
import { ElapsedTime } from "./ui/elapsed-time";

export function Stopped() {
  const [since] = useState(() => Date.now() - 154_000);
  const [until] = useState(Date.now);
  return <ElapsedTime since={since} until={until} />;
}`,zh:`import { useState } from "react";
import { ElapsedTime } from "./ui/elapsed-time";

export function Stopped() {
  const [since] = useState(() => Date.now() - 154_000);
  const [until] = useState(Date.now);
  return <ElapsedTime since={since} until={until} />;
}`,en:`import { useState } from "react";
import { ElapsedTime } from "./ui/elapsed-time";

export function Stopped() {
  const [since] = useState(() => Date.now() - 154_000);
  const [until] = useState(Date.now);
  return <ElapsedTime since={since} until={until} />;
}`},needs:{parts:[],packages:[]},title:e.stopped,note:e.stoppedNote,of:O}),(0,x.jsx)(u,{id:`minutes`,code:{ja:`import { useState } from "react";
import { MinutesSince } from "./ui/minutes-since";

export function Minutes() {
  const [since] = useState(() => Date.now() - 7 * 60_000);
  return <MinutesSince since={since} />;
}`,zh:`import { useState } from "react";
import { MinutesSince } from "./ui/minutes-since";

export function Minutes() {
  const [since] = useState(() => Date.now() - 7 * 60_000);
  return <MinutesSince since={since} />;
}`,en:`import { useState } from "react";
import { MinutesSince } from "./ui/minutes-since";

export function Minutes() {
  const [since] = useState(() => Date.now() - 7 * 60_000);
  return <MinutesSince since={since} />;
}`},needs:{parts:[`minutes-since`],packages:[]},title:e.minutes,note:e.minutesNote,of:k}),(0,x.jsx)(u,{id:`other-languages`,code:{ja:`import { useState } from "react";
import { MinutesSince } from "./ui/minutes-since";
import { UiTextProvider } from "./ui/ui-text";

export function OtherLanguages() {
  const [since] = useState(() => Date.now() - 42 * 60_000);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <UiTextProvider language="ja">
        <span lang="ja">
          <MinutesSince since={since} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="zh">
        <span lang="zh">
          <MinutesSince since={since} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="ko">
        <span lang="ko">
          <MinutesSince since={since} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="en">
        <span lang="en">
          <MinutesSince since={since} />
        </span>
      </UiTextProvider>
    </div>
  );
}`,zh:`import { useState } from "react";
import { MinutesSince } from "./ui/minutes-since";
import { UiTextProvider } from "./ui/ui-text";

export function OtherLanguages() {
  const [since] = useState(() => Date.now() - 42 * 60_000);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <UiTextProvider language="ja">
        <span lang="ja">
          <MinutesSince since={since} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="zh">
        <span lang="zh">
          <MinutesSince since={since} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="ko">
        <span lang="ko">
          <MinutesSince since={since} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="en">
        <span lang="en">
          <MinutesSince since={since} />
        </span>
      </UiTextProvider>
    </div>
  );
}`,en:`import { useState } from "react";
import { MinutesSince } from "./ui/minutes-since";
import { UiTextProvider } from "./ui/ui-text";

export function OtherLanguages() {
  const [since] = useState(() => Date.now() - 42 * 60_000);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <UiTextProvider language="ja">
        <span lang="ja">
          <MinutesSince since={since} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="zh">
        <span lang="zh">
          <MinutesSince since={since} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="ko">
        <span lang="ko">
          <MinutesSince since={since} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="en">
        <span lang="en">
          <MinutesSince since={since} />
        </span>
      </UiTextProvider>
    </div>
  );
}`},needs:{parts:[`minutes-since`],packages:[]},title:e.languages,of:A}),(0,x.jsx)(u,{id:`recording`,code:{ja:`import { Play } from "lucide-react";
import { useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ElapsedTime } from "./ui/elapsed-time";
import { Icon, PauseGlyph } from "./ui/icon";
import { StableText } from "./ui/stable-text";

export function Recording() {
  const [since, setSince] = useState(() => Date.now() - 18 * 60_000);
  const [pausedAt, setPausedAt] = useState<number>();
  const paused = pausedAt !== undefined;
  const toggle = () => {
    if (pausedAt === undefined) {
      setPausedAt(Date.now());
      return;
    }
    setSince(since + Date.now() - pausedAt);
    setPausedAt(undefined);
  };
  return (
    <div
      style={{ display: "flex", alignItems: "center", gap: "var(--space-5)" }}
    >
      <Badge tone={paused ? "neutral" : "danger"} size="row">
        <StableText
          current={paused ? "停止中" : "録音中"}
          variants={["停止中", "録音中"]}
        />{" "}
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
      </Button>
    </div>
  );
}`,zh:`import { Play } from "lucide-react";
import { useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ElapsedTime } from "./ui/elapsed-time";
import { Icon, PauseGlyph } from "./ui/icon";
import { StableText } from "./ui/stable-text";

export function Recording() {
  const [since, setSince] = useState(() => Date.now() - 18 * 60_000);
  const [pausedAt, setPausedAt] = useState<number>();
  const paused = pausedAt !== undefined;
  const toggle = () => {
    if (pausedAt === undefined) {
      setPausedAt(Date.now());
      return;
    }
    setSince(since + Date.now() - pausedAt);
    setPausedAt(undefined);
  };
  return (
    <div
      style={{ display: "flex", alignItems: "center", gap: "var(--space-5)" }}
    >
      <Badge tone={paused ? "neutral" : "danger"} size="row">
        <StableText
          current={paused ? "已暂停" : "录音中"}
          variants={["已暂停", "录音中"]}
        />{" "}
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
      </Button>
    </div>
  );
}`,en:`import { Play } from "lucide-react";
import { useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ElapsedTime } from "./ui/elapsed-time";
import { Icon, PauseGlyph } from "./ui/icon";
import { StableText } from "./ui/stable-text";

export function Recording() {
  const [since, setSince] = useState(() => Date.now() - 18 * 60_000);
  const [pausedAt, setPausedAt] = useState<number>();
  const paused = pausedAt !== undefined;
  const toggle = () => {
    if (pausedAt === undefined) {
      setPausedAt(Date.now());
      return;
    }
    setSince(since + Date.now() - pausedAt);
    setPausedAt(undefined);
  };
  return (
    <div
      style={{ display: "flex", alignItems: "center", gap: "var(--space-5)" }}
    >
      <Badge tone={paused ? "neutral" : "danger"} size="row">
        <StableText
          current={paused ? "Paused" : "Recording"}
          variants={["Paused", "Recording"]}
        />{" "}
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
      </Button>
    </div>
  );
}`},needs:{parts:[`badge`,`button`,`icon`,`stable-text`],packages:[]},title:e.scene,note:e.sceneNote,of:j})]})}export{M as default,w as meta};