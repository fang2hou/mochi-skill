import{$r as e,$s as t,Ac as n,Dc as r,Gt as i,Mc as a,Nc as o,Or as s,Yr as c,Zr as l,_c as u,cs as d,kr as f,o as p,s as m,xs as h}from"./index-a251xKnj.js";var g={name:`square`,size:24,node:[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,key:`afitv7`}]]};g.node;var _=n(g),v=o(a(),1),y=t(),b={title:{ja:`光る文字`,zh:`流光文字`,en:`Shimmer text`},group:`motion`,order:4},x=c({ja:{grounds:`どの面の上でも`,groundsNote:`文字の上を、白い光がゆっくり通り過ぎます。濃い文字は光の中で明るくなり、淡い文字は少し落ち着いた色から白く輝きます。`,thinking:`考えています`,reading:`資料を読んでいます`,writing:`返信を書いています`,checking:`数字を確認しています`,lines:`数行にわたる文`,linesNote:`一つの光が、すべての行を一緒に通ります。`,paragraph:`先週の会議の議事録と、営業部から届いた三つの見積書を読み比べています。金額の違いが大きい項目を先にまとめ、残りは一覧にします。`,heading:`来期の予算案を準備しています`,tuning:`速さと色`,tuningNote:`この三つは、文字そのものか、それを囲む要素に CSS で指定します。`,end:`光の消えかた`,endNote:`作業が終わると光はその場で薄れ、文字だけが残ります。動きを減らす設定では、文字ははじめから動きません。`,comparing:`見積書を比べています`,compared:`見積書を比べました`,start:`もう一度`,stop:`止める`},zh:{grounds:`在任何底色上`,groundsNote:`一道白光缓缓掠过文字。深色的字在光中变亮，浅色的字平时稍暗，光到之处变为纯白。`,thinking:`正在思考`,reading:`正在阅读资料`,writing:`正在撰写回复`,checking:`正在核对数字`,lines:`多行文字`,linesNote:`同一道光一起经过每一行。`,paragraph:`正在对照上周的会议纪要和销售部发来的三份报价单。先整理出金额相差较大的项目，其余的列成清单，方便之后逐项确认。`,heading:`正在准备下一季度的预算方案`,tuning:`速度与颜色`,tuningNote:`这三项用 CSS 写在文字本身或外层元素上即可。`,end:`光如何结束`,endNote:`工作完成后，光在原处渐渐淡去，只留下文字。系统设为减少动态效果时，文字始终静止。`,comparing:`正在比较报价单`,compared:`报价单已比较完`,start:`再来一次`,stop:`停止`},en:{grounds:`On every ground`,groundsNote:`White light passes slowly over the words. Dark letters brighten in it; light ones rest a little dimmer and turn fully white.`,thinking:`Thinking`,reading:`Reading the files`,writing:`Writing the reply`,checking:`Checking the figures`,lines:`Several lines`,linesNote:`One light passes over all the lines together.`,paragraph:`Comparing the minutes of last week’s meeting with the three quotes from the sales team. The items that differ most come first; the rest will follow as a list.`,heading:`Preparing next quarter’s budget`,tuning:`Speed and colour`,tuningNote:`All three are set in CSS, on the words or on anything around them.`,end:`How the light ends`,endNote:`Once the work is done the light fades where it is and the words remain. With reduced motion they never move.`,comparing:`Comparing the quotes`,compared:`Compared the quotes`,start:`Again`,stop:`Stop`}}),S=5200;function C(){let t=l(x),n=[[`surface`,t.thinking],[`subtle`,t.reading],[`sunken`,t.checking],[`accent`,t.writing],[`ai`,t.thinking],[`success`,t.checking],[`danger`,t.reading]];return(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(m,{title:t.grounds,note:t.groundsNote,code:{ja:`import { ShimmerText } from "./ui/shimmer-text";
import { Surface, type SurfaceTone } from "./ui/surface";

const grounds: readonly (readonly [SurfaceTone, string])[] = [
  ["surface", "考えています"],
  ["subtle", "資料を読んでいます"],
  ["sunken", "数字を確認しています"],
  ["accent", "返信を書いています"],
  ["ai", "考えています"],
  ["success", "数字を確認しています"],
  ["danger", "資料を読んでいます"],
];

<div>
  {grounds.map(([tone, words]) => (
    <Surface
      key={tone}
      tone={tone}
      radius="control"
      outlined={tone === "surface"}
    >
      <ShimmerText>{words}</ShimmerText>
    </Surface>
  ))}
  <Surface
    radius="control"
    outlined
  >
    <ShimmerText>資料を読んでいます</ShimmerText>
  </Surface>
  <div>
    <ShimmerText>返信を書いています</ShimmerText>
  </div>
</div>`,zh:`import { ShimmerText } from "./ui/shimmer-text";
import { Surface, type SurfaceTone } from "./ui/surface";

const grounds: readonly (readonly [SurfaceTone, string])[] = [
  ["surface", "正在思考"],
  ["subtle", "正在阅读资料"],
  ["sunken", "正在核对数字"],
  ["accent", "正在撰写回复"],
  ["ai", "正在思考"],
  ["success", "正在核对数字"],
  ["danger", "正在阅读资料"],
];

<div>
  {grounds.map(([tone, words]) => (
    <Surface
      key={tone}
      tone={tone}
      radius="control"
      outlined={tone === "surface"}
    >
      <ShimmerText>{words}</ShimmerText>
    </Surface>
  ))}
  <Surface
    radius="control"
    outlined
  >
    <ShimmerText>正在阅读资料</ShimmerText>
  </Surface>
  <div>
    <ShimmerText>正在撰写回复</ShimmerText>
  </div>
</div>`,en:`import { ShimmerText } from "./ui/shimmer-text";
import { Surface, type SurfaceTone } from "./ui/surface";

const grounds: readonly (readonly [SurfaceTone, string])[] = [
  ["surface", "Thinking"],
  ["subtle", "Reading the files"],
  ["sunken", "Checking the figures"],
  ["accent", "Writing the reply"],
  ["ai", "Thinking"],
  ["success", "Checking the figures"],
  ["danger", "Reading the files"],
];

<div>
  {grounds.map(([tone, words]) => (
    <Surface
      key={tone}
      tone={tone}
      radius="control"
      outlined={tone === "surface"}
    >
      <ShimmerText>{words}</ShimmerText>
    </Surface>
  ))}
  <Surface
    radius="control"
    outlined
  >
    <ShimmerText>Reading the files</ShimmerText>
  </Surface>
  <div>
    <ShimmerText>Writing the reply</ShimmerText>
  </div>
</div>`},children:(0,y.jsxs)(`div`,{className:`pv-shimmer-text-grounds`,children:[n.map(([t,n])=>(0,y.jsx)(e,{tone:t,radius:`control`,outlined:t===`surface`,className:`pv-shimmer-text-ground`,children:(0,y.jsx)(f,{children:n})},t)),(0,y.jsx)(e,{radius:`control`,outlined:!0,className:`pv-shimmer-text-ground pv-shimmer-text-ground--quiet`,children:(0,y.jsx)(f,{children:t.reading})}),(0,y.jsx)(`div`,{className:`pv-shimmer-text-ground pv-shimmer-text-ground--dark`,children:(0,y.jsx)(f,{children:t.writing})})]})}),(0,y.jsxs)(m,{title:t.lines,note:t.linesNote,code:{ja:`import { ShimmerText } from "./ui/shimmer-text";

<p>
  <ShimmerText>先週の会議の議事録と、営業部から届いた三つの見積書を読み比べています。金額の違いが大きい項目を先にまとめ、残りは一覧にします。</ShimmerText>
</p>

<ShimmerText>
  来期の予算案を準備しています
</ShimmerText>`,zh:`import { ShimmerText } from "./ui/shimmer-text";

<p>
  <ShimmerText>正在对照上周的会议纪要和销售部发来的三份报价单。先整理出金额相差较大的项目，其余的列成清单，方便之后逐项确认。</ShimmerText>
</p>

<ShimmerText>
  正在准备下一季度的预算方案
</ShimmerText>`,en:`import { ShimmerText } from "./ui/shimmer-text";

<p>
  <ShimmerText>Comparing the minutes of last week’s meeting with the three quotes from the sales team. The items that differ most come first; the rest will follow as a list.</ShimmerText>
</p>

<ShimmerText>
  Preparing next quarter’s budget
</ShimmerText>`},children:[(0,y.jsx)(p,{children:(0,y.jsx)(`p`,{className:`pv-shimmer-text-lines`,children:(0,y.jsx)(f,{children:t.paragraph})})}),(0,y.jsx)(p,{children:(0,y.jsx)(f,{className:`pv-shimmer-text-large`,children:t.heading})})]}),(0,y.jsxs)(m,{title:t.tuning,note:t.tuningNote,code:{ja:`import { ShimmerText } from "./ui/shimmer-text";

<span>
  <ShimmerText>数字を確認しています</ShimmerText>
</span>

<span>
  <ShimmerText>数字を確認しています</ShimmerText>
</span>

<span>
  <ShimmerText>数字を確認しています</ShimmerText>
</span>`,zh:`import { ShimmerText } from "./ui/shimmer-text";

<span>
  <ShimmerText>正在核对数字</ShimmerText>
</span>

<span>
  <ShimmerText>正在核对数字</ShimmerText>
</span>

<span>
  <ShimmerText>正在核对数字</ShimmerText>
</span>`,en:`import { ShimmerText } from "./ui/shimmer-text";

<span>
  <ShimmerText>Checking the figures</ShimmerText>
</span>

<span>
  <ShimmerText>Checking the figures</ShimmerText>
</span>

<span>
  <ShimmerText>Checking the figures</ShimmerText>
</span>`},children:[(0,y.jsx)(p,{name:`--shimmer-duration`,measure:`5s`,children:(0,y.jsx)(`span`,{className:`pv-shimmer-text-slow`,children:(0,y.jsx)(f,{children:t.checking})})}),(0,y.jsx)(p,{name:`--shimmer-spread`,measure:`120px`,children:(0,y.jsx)(`span`,{className:`pv-shimmer-text-wide`,children:(0,y.jsx)(f,{children:t.checking})})}),(0,y.jsx)(p,{name:`--shimmer-color`,measure:`--color-ai-strong`,children:(0,y.jsx)(`span`,{className:`pv-shimmer-text-violet`,children:(0,y.jsx)(f,{children:t.checking})})})]}),(0,y.jsx)(m,{title:t.end,props:[`active`],note:t.endNote,code:{ja:`import { Check, Play, Square } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { ShimmerText } from "./ui/shimmer-text";
import { Spinner } from "./ui/spinner";
import { StableText } from "./ui/stable-text";

const workMs = 5200;

function Work() {
  const [working, setWorking] = useState(true);
  useEffect(() => {
    if (!working) return undefined;
    const timer = window.setTimeout(() => setWorking(false), workMs);
    return () => window.clearTimeout(timer);
  }, [working]);
  return (
    <div>
      <span role="status">
        {working ? <Spinner /> : <Icon icon={Check} />}
        <ShimmerText active={working}>
          {working ? "見積書を比べています" : "見積書を比べました"}
        </ShimmerText>
      </span>
      <Button
        tone="ghost"
        size="small"
        leading={<Icon icon={working ? Square : Play} size={14} />}
        onClick={() => setWorking(!working)}
      >
        <StableText
          current={working ? "止める" : "もう一度"}
          variants={["止める", "もう一度"]}
          align="center"
        />
      </Button>
    </div>
  );
}

<Work />`,zh:`import { Check, Play, Square } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { ShimmerText } from "./ui/shimmer-text";
import { Spinner } from "./ui/spinner";
import { StableText } from "./ui/stable-text";

const workMs = 5200;

function Work() {
  const [working, setWorking] = useState(true);
  useEffect(() => {
    if (!working) return undefined;
    const timer = window.setTimeout(() => setWorking(false), workMs);
    return () => window.clearTimeout(timer);
  }, [working]);
  return (
    <div>
      <span role="status">
        {working ? <Spinner /> : <Icon icon={Check} />}
        <ShimmerText active={working}>
          {working ? "正在比较报价单" : "报价单已比较完"}
        </ShimmerText>
      </span>
      <Button
        tone="ghost"
        size="small"
        leading={<Icon icon={working ? Square : Play} size={14} />}
        onClick={() => setWorking(!working)}
      >
        <StableText
          current={working ? "停止" : "再来一次"}
          variants={["停止", "再来一次"]}
          align="center"
        />
      </Button>
    </div>
  );
}

<Work />`,en:`import { Check, Play, Square } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { ShimmerText } from "./ui/shimmer-text";
import { Spinner } from "./ui/spinner";
import { StableText } from "./ui/stable-text";

const workMs = 5200;

function Work() {
  const [working, setWorking] = useState(true);
  useEffect(() => {
    if (!working) return undefined;
    const timer = window.setTimeout(() => setWorking(false), workMs);
    return () => window.clearTimeout(timer);
  }, [working]);
  return (
    <div>
      <span role="status">
        {working ? <Spinner /> : <Icon icon={Check} />}
        <ShimmerText active={working}>
          {working ? "Comparing the quotes" : "Compared the quotes"}
        </ShimmerText>
      </span>
      <Button
        tone="ghost"
        size="small"
        leading={<Icon icon={working ? Square : Play} size={14} />}
        onClick={() => setWorking(!working)}
      >
        <StableText
          current={working ? "Stop" : "Again"}
          variants={["Stop", "Again"]}
          align="center"
        />
      </Button>
    </div>
  );
}

<Work />`},children:(0,y.jsx)(w,{})})]})}function w(){let e=l(x),[t,n]=(0,v.useState)(!0);return(0,v.useEffect)(()=>{if(!t)return;let e=window.setTimeout(()=>n(!1),S);return()=>window.clearTimeout(e)},[t]),(0,y.jsxs)(`div`,{className:`pv-shimmer-text-scene`,children:[(0,y.jsxs)(`span`,{className:`pv-shimmer-text-status`,role:`status`,children:[t?(0,y.jsx)(s,{}):(0,y.jsx)(d,{icon:r}),(0,y.jsx)(f,{active:t,children:t?e.comparing:e.compared})]}),(0,y.jsx)(h,{tone:`ghost`,size:`small`,leading:(0,y.jsx)(d,{icon:t?_:u,size:14}),onClick:()=>n(!t),children:(0,y.jsx)(i,{current:t?e.stop:e.start,variants:[e.stop,e.start],align:`center`})})]})}export{C as default,b as meta};