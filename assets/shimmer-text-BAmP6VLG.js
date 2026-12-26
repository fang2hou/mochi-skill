import{Kc as e,Nr as t,Ns as n,Rr as r,Wc as i,bs as a,dc as o,di as s,dr as c,fr as l,kc as u,li as d,qc as f,si as p,ur as m,zc as h,zr as g}from"./index-B9ZI2_P0.js";var _={name:`square`,size:24,node:[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,key:`afitv7`}]]};_.node;var v=i(_),y=f(e(),1),b=o(),x={title:{ja:`光る文字`,zh:`流光文字`,en:`Shimmer text`},group:`motion`,order:4},S=p({ja:{basic:`基本`,basicNote:`文字の上を、白い光がゆっくり通り過ぎます。`,grounds:`どの面の上でも`,groundsNote:`濃い文字は光の中で明るくなり、淡い文字は少し落ち着いた色から白く輝きます。`,quiet:`淡い文字`,dark:`濃い地の上`,thinking:`考えています`,reading:`資料を読んでいます`,writing:`返信を書いています`,checking:`数字を確認しています`,lines:`数行にわたる文`,linesNote:`一つの光が、すべての行を一緒に通ります。`,paragraph:`先週の会議の議事録と、営業部から届いた三つの見積書を読み比べています。金額の違いが大きい項目を先にまとめ、残りは一覧にします。`,large:`大きな見出し`,heading:`来期の予算案を準備しています`,slow:`速さを変える`,wide:`光の幅を変える`,colour:`光の色を変える`,cssNote:`CSS の変数は、文字そのものか、それを囲む要素に指定します。`,end:`光の消えかた`,endNote:`作業が終わると光はその場で薄れ、動きを減らす設定でははじめから動きません。`,comparing:`見積書を比べています`,compared:`見積書を比べました`,start:`もう一度`,stop:`止める`},zh:{basic:`基本用法`,basicNote:`一道白光缓缓掠过文字。`,grounds:`在任何底色上`,groundsNote:`深色的字在光中变亮，浅色的字平时稍暗，光到之处变为纯白。`,quiet:`浅色文字`,dark:`深色底色上`,thinking:`正在思考`,reading:`正在阅读资料`,writing:`正在撰写回复`,checking:`正在核对数字`,lines:`多行文字`,linesNote:`同一道光一起经过每一行。`,paragraph:`正在对照上周的会议纪要和销售部发来的三份报价单。先整理出金额相差较大的项目，其余的列成清单，方便之后逐项确认。`,large:`大标题`,heading:`正在准备下一季度的预算方案`,slow:`调整速度`,wide:`调整光的宽度`,colour:`调整光的颜色`,cssNote:`CSS 变量写在文字本身或外层元素上即可。`,end:`光如何结束`,endNote:`工作完成后光在原处淡去，系统设为减少动态效果时文字始终静止。`,comparing:`正在比较报价单`,compared:`报价单已比较完`,start:`再来一次`,stop:`停止`},en:{basic:`Basic`,basicNote:`White light passes slowly over the words.`,grounds:`On every ground`,groundsNote:`Dark letters brighten in the light; light ones rest a little dimmer and turn fully white.`,quiet:`Quiet words`,dark:`On a dark ground`,thinking:`Thinking`,reading:`Reading the files`,writing:`Writing the reply`,checking:`Checking the figures`,lines:`Several lines`,linesNote:`One light passes over all the lines together.`,paragraph:`Comparing the minutes of last week’s meeting with the three quotes from the sales team. The items that differ most come first; the rest will follow as a list.`,large:`A large heading`,heading:`Preparing next quarter’s budget`,slow:`Another speed`,wide:`A wider light`,colour:`Another colour`,cssNote:`Set the CSS variable on the words or on anything around them.`,end:`How the light ends`,endNote:`Once the work is done the light fades where it is; with reduced motion it never moves.`,comparing:`Comparing the quotes`,compared:`Compared the quotes`,start:`Again`,stop:`Stop`}});function C(){let e=d(S);return(0,b.jsx)(g,{children:e.thinking})}var w={display:`grid`,placeItems:`center`,width:180,minHeight:72,padding:`var(--space-6)`,fontWeight:700};function T(){let e=d(S);return(0,b.jsxs)(l,{by:`tone`,wide:!0,children:[(0,b.jsx)(s,{tone:`surface`,radius:`control`,outlined:!0,style:w,children:(0,b.jsx)(g,{children:e.thinking})}),(0,b.jsx)(s,{tone:`subtle`,radius:`control`,style:w,children:(0,b.jsx)(g,{children:e.reading})}),(0,b.jsx)(s,{tone:`sunken`,radius:`control`,style:w,children:(0,b.jsx)(g,{children:e.checking})}),(0,b.jsx)(s,{tone:`accent`,radius:`control`,style:w,children:(0,b.jsx)(g,{children:e.writing})}),(0,b.jsx)(s,{tone:`ai`,radius:`control`,style:{...w,color:`var(--color-ai)`},children:(0,b.jsx)(g,{children:e.thinking})}),(0,b.jsx)(s,{tone:`success`,radius:`control`,style:{...w,color:`var(--color-success)`},children:(0,b.jsx)(g,{children:e.checking})}),(0,b.jsx)(s,{tone:`danger`,radius:`control`,style:{...w,color:`var(--color-danger)`},children:(0,b.jsx)(g,{children:e.reading})})]})}function E(){let e=d(S);return(0,b.jsx)(`span`,{style:{color:`var(--color-text-3)`},children:(0,b.jsx)(g,{children:e.reading})})}function D(){let e=d(S);return(0,b.jsx)(`div`,{style:{padding:`var(--space-8) var(--space-12)`,borderRadius:`var(--surface-radius-control)`,background:`var(--color-accent)`,color:`var(--color-on-solid)`,fontWeight:700},children:(0,b.jsx)(g,{children:e.writing})})}function O(){let e=d(S);return(0,b.jsx)(`p`,{style:{width:460,margin:0,color:`var(--color-text-2)`,lineHeight:`24px`},children:(0,b.jsx)(g,{children:e.paragraph})})}function k(){let e=d(S);return(0,b.jsx)(`span`,{style:{fontSize:`var(--text-4xl)`,fontWeight:700,lineHeight:`32px`},children:(0,b.jsx)(g,{children:e.heading})})}function A(){let e=d(S);return(0,b.jsx)(g,{style:{"--shimmer-duration":`5s`},children:e.checking})}function j(){let e=d(S);return(0,b.jsx)(g,{style:{"--shimmer-spread":`120px`},children:e.checking})}function M(){let e=d(S);return(0,b.jsx)(g,{style:{"--shimmer-color":`var(--color-ai-strong)`},children:e.checking})}function N(){let e=d(S),[i,o]=(0,y.useState)(!0);return(0,y.useEffect)(()=>{if(!i)return;let e=window.setTimeout(()=>o(!1),5200);return()=>window.clearTimeout(e)},[i]),(0,b.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,gap:`var(--space-8)`,width:420},children:[(0,b.jsxs)(`span`,{role:`status`,style:{display:`inline-flex`,alignItems:`center`,gap:`var(--space-4)`,color:`var(--color-text-2)`},children:[i?(0,b.jsx)(r,{}):(0,b.jsx)(a,{icon:h}),(0,b.jsx)(g,{active:i,children:i?e.comparing:e.compared})]}),(0,b.jsx)(n,{tone:`ghost`,size:`small`,leading:(0,b.jsx)(a,{icon:i?v:u,size:14}),onClick:()=>o(!i),children:(0,b.jsx)(t,{current:i?e.stop:e.start,variants:[e.stop,e.start],align:`center`})})]})}function P(){let e=d(S);return(0,b.jsxs)(c,{children:[(0,b.jsx)(m,{id:`basic`,code:{ja:`import { ShimmerText } from "./ui/shimmer-text";

export function Basic() {
  return <ShimmerText>考えています</ShimmerText>;
}`,zh:`import { ShimmerText } from "./ui/shimmer-text";

export function Basic() {
  return <ShimmerText>正在思考</ShimmerText>;
}`,en:`import { ShimmerText } from "./ui/shimmer-text";

export function Basic() {
  return <ShimmerText>Thinking</ShimmerText>;
}`},needs:[],title:e.basic,note:e.basicNote,of:C}),(0,b.jsx)(m,{id:`grounds`,code:{ja:`import { ShimmerText } from "./ui/shimmer-text";
import { Surface } from "./ui/surface";

const tile = {
  display: "grid",
  placeItems: "center",
  width: 180,
  minHeight: 72,
  padding: "var(--space-6)",
  fontWeight: 700,
} as const;

export function Grounds() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Surface tone="surface" radius="control" outlined style={tile}>
        <ShimmerText>考えています</ShimmerText>
      </Surface>
      <Surface tone="subtle" radius="control" style={tile}>
        <ShimmerText>資料を読んでいます</ShimmerText>
      </Surface>
      <Surface tone="sunken" radius="control" style={tile}>
        <ShimmerText>数字を確認しています</ShimmerText>
      </Surface>
      <Surface tone="accent" radius="control" style={tile}>
        <ShimmerText>返信を書いています</ShimmerText>
      </Surface>
      <Surface
        tone="ai"
        radius="control"
        style={{ ...tile, color: "var(--color-ai)" }}
      >
        <ShimmerText>考えています</ShimmerText>
      </Surface>
      <Surface
        tone="success"
        radius="control"
        style={{ ...tile, color: "var(--color-success)" }}
      >
        <ShimmerText>数字を確認しています</ShimmerText>
      </Surface>
      <Surface
        tone="danger"
        radius="control"
        style={{ ...tile, color: "var(--color-danger)" }}
      >
        <ShimmerText>資料を読んでいます</ShimmerText>
      </Surface>
    </div>
  );
}`,zh:`import { ShimmerText } from "./ui/shimmer-text";
import { Surface } from "./ui/surface";

const tile = {
  display: "grid",
  placeItems: "center",
  width: 180,
  minHeight: 72,
  padding: "var(--space-6)",
  fontWeight: 700,
} as const;

export function Grounds() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Surface tone="surface" radius="control" outlined style={tile}>
        <ShimmerText>正在思考</ShimmerText>
      </Surface>
      <Surface tone="subtle" radius="control" style={tile}>
        <ShimmerText>正在阅读资料</ShimmerText>
      </Surface>
      <Surface tone="sunken" radius="control" style={tile}>
        <ShimmerText>正在核对数字</ShimmerText>
      </Surface>
      <Surface tone="accent" radius="control" style={tile}>
        <ShimmerText>正在撰写回复</ShimmerText>
      </Surface>
      <Surface
        tone="ai"
        radius="control"
        style={{ ...tile, color: "var(--color-ai)" }}
      >
        <ShimmerText>正在思考</ShimmerText>
      </Surface>
      <Surface
        tone="success"
        radius="control"
        style={{ ...tile, color: "var(--color-success)" }}
      >
        <ShimmerText>正在核对数字</ShimmerText>
      </Surface>
      <Surface
        tone="danger"
        radius="control"
        style={{ ...tile, color: "var(--color-danger)" }}
      >
        <ShimmerText>正在阅读资料</ShimmerText>
      </Surface>
    </div>
  );
}`,en:`import { ShimmerText } from "./ui/shimmer-text";
import { Surface } from "./ui/surface";

const tile = {
  display: "grid",
  placeItems: "center",
  width: 180,
  minHeight: 72,
  padding: "var(--space-6)",
  fontWeight: 700,
} as const;

export function Grounds() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Surface tone="surface" radius="control" outlined style={tile}>
        <ShimmerText>Thinking</ShimmerText>
      </Surface>
      <Surface tone="subtle" radius="control" style={tile}>
        <ShimmerText>Reading the files</ShimmerText>
      </Surface>
      <Surface tone="sunken" radius="control" style={tile}>
        <ShimmerText>Checking the figures</ShimmerText>
      </Surface>
      <Surface tone="accent" radius="control" style={tile}>
        <ShimmerText>Writing the reply</ShimmerText>
      </Surface>
      <Surface
        tone="ai"
        radius="control"
        style={{ ...tile, color: "var(--color-ai)" }}
      >
        <ShimmerText>Thinking</ShimmerText>
      </Surface>
      <Surface
        tone="success"
        radius="control"
        style={{ ...tile, color: "var(--color-success)" }}
      >
        <ShimmerText>Checking the figures</ShimmerText>
      </Surface>
      <Surface
        tone="danger"
        radius="control"
        style={{ ...tile, color: "var(--color-danger)" }}
      >
        <ShimmerText>Reading the files</ShimmerText>
      </Surface>
    </div>
  );
}`},needs:[`surface`],title:e.grounds,note:e.groundsNote,of:T}),(0,b.jsx)(m,{id:`quiet`,code:{ja:`import { ShimmerText } from "./ui/shimmer-text";

export function Quiet() {
  return (
    <span style={{ color: "var(--color-text-3)" }}>
      <ShimmerText>資料を読んでいます</ShimmerText>
    </span>
  );
}`,zh:`import { ShimmerText } from "./ui/shimmer-text";

export function Quiet() {
  return (
    <span style={{ color: "var(--color-text-3)" }}>
      <ShimmerText>正在阅读资料</ShimmerText>
    </span>
  );
}`,en:`import { ShimmerText } from "./ui/shimmer-text";

export function Quiet() {
  return (
    <span style={{ color: "var(--color-text-3)" }}>
      <ShimmerText>Reading the files</ShimmerText>
    </span>
  );
}`},needs:[],title:e.quiet,of:E}),(0,b.jsx)(m,{id:`on-dark`,code:{ja:`import { ShimmerText } from "./ui/shimmer-text";

export function OnDark() {
  return (
    <div
      style={{
        padding: "var(--space-8) var(--space-12)",
        borderRadius: "var(--surface-radius-control)",
        background: "var(--color-accent)",
        color: "var(--color-on-solid)",
        fontWeight: 700,
      }}
    >
      <ShimmerText>返信を書いています</ShimmerText>
    </div>
  );
}`,zh:`import { ShimmerText } from "./ui/shimmer-text";

export function OnDark() {
  return (
    <div
      style={{
        padding: "var(--space-8) var(--space-12)",
        borderRadius: "var(--surface-radius-control)",
        background: "var(--color-accent)",
        color: "var(--color-on-solid)",
        fontWeight: 700,
      }}
    >
      <ShimmerText>正在撰写回复</ShimmerText>
    </div>
  );
}`,en:`import { ShimmerText } from "./ui/shimmer-text";

export function OnDark() {
  return (
    <div
      style={{
        padding: "var(--space-8) var(--space-12)",
        borderRadius: "var(--surface-radius-control)",
        background: "var(--color-accent)",
        color: "var(--color-on-solid)",
        fontWeight: 700,
      }}
    >
      <ShimmerText>Writing the reply</ShimmerText>
    </div>
  );
}`},needs:[],title:e.dark,of:D}),(0,b.jsx)(m,{id:`several-lines`,code:{ja:`import { ShimmerText } from "./ui/shimmer-text";

export function SeveralLines() {
  return (
    <p
      style={{
        width: 460,
        margin: 0,
        color: "var(--color-text-2)",
        lineHeight: "24px",
      }}
    >
      <ShimmerText>
        先週の会議の議事録と、営業部から届いた三つの見積書を読み比べています。金額の違いが大きい項目を先にまとめ、残りは一覧にします。
      </ShimmerText>
    </p>
  );
}`,zh:`import { ShimmerText } from "./ui/shimmer-text";

export function SeveralLines() {
  return (
    <p
      style={{
        width: 460,
        margin: 0,
        color: "var(--color-text-2)",
        lineHeight: "24px",
      }}
    >
      <ShimmerText>
        正在对照上周的会议纪要和销售部发来的三份报价单。先整理出金额相差较大的项目，其余的列成清单，方便之后逐项确认。
      </ShimmerText>
    </p>
  );
}`,en:`import { ShimmerText } from "./ui/shimmer-text";

export function SeveralLines() {
  return (
    <p
      style={{
        width: 460,
        margin: 0,
        color: "var(--color-text-2)",
        lineHeight: "24px",
      }}
    >
      <ShimmerText>
        Comparing the minutes of last week’s meeting with the three quotes from
        the sales team. The items that differ most come first; the rest will
        follow as a list.
      </ShimmerText>
    </p>
  );
}`},needs:[],title:e.lines,note:e.linesNote,of:O}),(0,b.jsx)(m,{id:`large`,code:{ja:`import { ShimmerText } from "./ui/shimmer-text";

export function Large() {
  return (
    <span
      style={{
        fontSize: "var(--text-4xl)",
        fontWeight: 700,
        lineHeight: "32px",
      }}
    >
      <ShimmerText>来期の予算案を準備しています</ShimmerText>
    </span>
  );
}`,zh:`import { ShimmerText } from "./ui/shimmer-text";

export function Large() {
  return (
    <span
      style={{
        fontSize: "var(--text-4xl)",
        fontWeight: 700,
        lineHeight: "32px",
      }}
    >
      <ShimmerText>正在准备下一季度的预算方案</ShimmerText>
    </span>
  );
}`,en:`import { ShimmerText } from "./ui/shimmer-text";

export function Large() {
  return (
    <span
      style={{
        fontSize: "var(--text-4xl)",
        fontWeight: 700,
        lineHeight: "32px",
      }}
    >
      <ShimmerText>Preparing next quarter’s budget</ShimmerText>
    </span>
  );
}`},needs:[],title:e.large,of:k}),(0,b.jsx)(m,{id:`slower`,code:{ja:`import { type CSSProperties } from "react";
import { ShimmerText } from "./ui/shimmer-text";

export function Slower() {
  return (
    <ShimmerText style={{ "--shimmer-duration": "5s" } as CSSProperties}>
      数字を確認しています
    </ShimmerText>
  );
}`,zh:`import { type CSSProperties } from "react";
import { ShimmerText } from "./ui/shimmer-text";

export function Slower() {
  return (
    <ShimmerText style={{ "--shimmer-duration": "5s" } as CSSProperties}>
      正在核对数字
    </ShimmerText>
  );
}`,en:`import { type CSSProperties } from "react";
import { ShimmerText } from "./ui/shimmer-text";

export function Slower() {
  return (
    <ShimmerText style={{ "--shimmer-duration": "5s" } as CSSProperties}>
      Checking the figures
    </ShimmerText>
  );
}`},needs:[],title:e.slow,note:e.cssNote,of:A}),(0,b.jsx)(m,{id:`wider`,code:{ja:`import { type CSSProperties } from "react";
import { ShimmerText } from "./ui/shimmer-text";

export function Wider() {
  return (
    <ShimmerText style={{ "--shimmer-spread": "120px" } as CSSProperties}>
      数字を確認しています
    </ShimmerText>
  );
}`,zh:`import { type CSSProperties } from "react";
import { ShimmerText } from "./ui/shimmer-text";

export function Wider() {
  return (
    <ShimmerText style={{ "--shimmer-spread": "120px" } as CSSProperties}>
      正在核对数字
    </ShimmerText>
  );
}`,en:`import { type CSSProperties } from "react";
import { ShimmerText } from "./ui/shimmer-text";

export function Wider() {
  return (
    <ShimmerText style={{ "--shimmer-spread": "120px" } as CSSProperties}>
      Checking the figures
    </ShimmerText>
  );
}`},needs:[],title:e.wide,of:j}),(0,b.jsx)(m,{id:`coloured`,code:{ja:`import { type CSSProperties } from "react";
import { ShimmerText } from "./ui/shimmer-text";

export function Coloured() {
  return (
    <ShimmerText
      style={{ "--shimmer-color": "var(--color-ai-strong)" } as CSSProperties}
    >
      数字を確認しています
    </ShimmerText>
  );
}`,zh:`import { type CSSProperties } from "react";
import { ShimmerText } from "./ui/shimmer-text";

export function Coloured() {
  return (
    <ShimmerText
      style={{ "--shimmer-color": "var(--color-ai-strong)" } as CSSProperties}
    >
      正在核对数字
    </ShimmerText>
  );
}`,en:`import { type CSSProperties } from "react";
import { ShimmerText } from "./ui/shimmer-text";

export function Coloured() {
  return (
    <ShimmerText
      style={{ "--shimmer-color": "var(--color-ai-strong)" } as CSSProperties}
    >
      Checking the figures
    </ShimmerText>
  );
}`},needs:[],title:e.colour,of:M}),(0,b.jsx)(m,{id:`ending`,code:{ja:`import { Check, Play, Square } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { ShimmerText } from "./ui/shimmer-text";
import { Spinner } from "./ui/spinner";
import { StableText } from "./ui/stable-text";

export function Ending() {
  const [working, setWorking] = useState(true);
  useEffect(() => {
    if (!working) return undefined;
    const timer = window.setTimeout(() => setWorking(false), 5200);
    return () => window.clearTimeout(timer);
  }, [working]);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "var(--space-8)",
        width: 420,
      }}
    >
      <span
        role="status"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "var(--space-4)",
          color: "var(--color-text-2)",
        }}
      >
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
}`,zh:`import { Check, Play, Square } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { ShimmerText } from "./ui/shimmer-text";
import { Spinner } from "./ui/spinner";
import { StableText } from "./ui/stable-text";

export function Ending() {
  const [working, setWorking] = useState(true);
  useEffect(() => {
    if (!working) return undefined;
    const timer = window.setTimeout(() => setWorking(false), 5200);
    return () => window.clearTimeout(timer);
  }, [working]);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "var(--space-8)",
        width: 420,
      }}
    >
      <span
        role="status"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "var(--space-4)",
          color: "var(--color-text-2)",
        }}
      >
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
}`,en:`import { Check, Play, Square } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { ShimmerText } from "./ui/shimmer-text";
import { Spinner } from "./ui/spinner";
import { StableText } from "./ui/stable-text";

export function Ending() {
  const [working, setWorking] = useState(true);
  useEffect(() => {
    if (!working) return undefined;
    const timer = window.setTimeout(() => setWorking(false), 5200);
    return () => window.clearTimeout(timer);
  }, [working]);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "var(--space-8)",
        width: 420,
      }}
    >
      <span
        role="status"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "var(--space-4)",
          color: "var(--color-text-2)",
        }}
      >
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
}`},needs:[`button`,`icon`,`spinner`,`stable-text`],title:e.end,note:e.endNote,of:N})]})}export{P as default,x as meta};