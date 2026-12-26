import{Dc as e,Ec as t,Er as n,Fs as r,Oc as i,Ss as a,Tc as o,Tr as s,Xc as c,ci as l,dr as u,fr as d,kc as f,pc as p,pr as m,ui as h,ur as g}from"./index-BarDOCiV.js";var _={name:`bot`,size:24,node:[[`path`,{d:`M12 8V4H8`,key:`hb8ula`}],[`rect`,{width:`16`,height:`12`,x:`4`,y:`8`,rx:`2`,key:`enze0r`}],[`path`,{d:`M2 14h2`,key:`vft8re`}],[`path`,{d:`M20 14h2`,key:`4cs60a`}],[`path`,{d:`M15 13v2`,key:`1xurst`}],[`path`,{d:`M9 13v2`,key:`rq6x2g`}]]};_.node;var v=c(_),y={name:`sparkles`,size:24,node:[[`path`,{d:`M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z`,key:`1s2grr`}],[`path`,{d:`M20 2v4`,key:`1rf3ol`}],[`path`,{d:`M22 4h-4`,key:`gwowj6`}],[`circle`,{cx:`4`,cy:`20`,r:`2`,key:`6kqj1y`}]],aliases:[`stars`]};y.node;var b=c(y),x=p(),S={title:{ja:`エージェントのアイコン`,zh:`智能体图标`,en:`Agent icons`},group:`agents`,order:27},C=l({ja:{basic:`基本`,agent:`エージェント`,subAgent:`サブエージェント`,thinking:`考える`,voice:`音声`,sizes:`サイズ`,other:`ほかのエージェント`,otherNote:`製品のロゴが並ぶ列で、ロゴのないエージェントに使います。`,scene:`依頼のしかたを選ぶ`,write:`文章を整える`,split:`手分けして調べる`,think:`じっくり考える`,talk:`声で話す`,advice:`使い分け`,adviceDo:`AIが書いたものには、いつも同じエージェントの印を付けます。`,adviceDont:`きらめきやロボットを場所ごとに使い分けません。`},zh:{basic:`基本用法`,agent:`智能体`,subAgent:`子智能体`,thinking:`思考`,voice:`语音`,sizes:`尺寸`,other:`其他智能体`,otherNote:`在一排产品标志里，用于没有标志的智能体。`,scene:`选择怎么交办`,write:`润色`,split:`分头查`,think:`深入思考`,talk:`语音对话`,advice:`用法建议`,adviceDo:`AI 写的内容始终用同一个智能体图标。`,adviceDont:`不要这里用星星，那里用机器人。`},en:{basic:`Basic`,agent:`Agent`,subAgent:`Sub-agent`,thinking:`Thinking`,voice:`Voice`,sizes:`Sizes`,other:`Any other agent`,otherNote:`For an agent without a logo of its own, in a row of product logos.`,scene:`Choosing how to ask`,write:`Polish`,split:`Split the search`,think:`Think it over`,talk:`Talk`,advice:`Advice`,adviceDo:`What AI writes always has the same sign, the agent.`,adviceDont:`Not stars in one place and a robot in the next.`}});function w(){let n=h(C),r={display:`flex`,alignItems:`center`,gap:`var(--space-5)`};return(0,x.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-6)`},children:[(0,x.jsxs)(`div`,{style:r,children:[(0,x.jsx)(a,{icon:t,size:20}),(0,x.jsx)(`span`,{children:n.agent})]}),(0,x.jsxs)(`div`,{style:r,children:[(0,x.jsx)(a,{icon:e,size:20}),(0,x.jsx)(`span`,{children:n.subAgent})]}),(0,x.jsxs)(`div`,{style:r,children:[(0,x.jsx)(a,{icon:i,size:20}),(0,x.jsx)(`span`,{children:n.thinking})]}),(0,x.jsxs)(`div`,{style:r,children:[(0,x.jsx)(a,{icon:f,size:20}),(0,x.jsx)(`span`,{children:n.voice})]})]})}function T(){return(0,x.jsxs)(m,{by:`size`,children:[(0,x.jsx)(a,{icon:t,size:12}),(0,x.jsx)(a,{icon:t,size:14}),(0,x.jsx)(a,{icon:t,size:16}),(0,x.jsx)(a,{icon:t,size:20}),(0,x.jsx)(a,{icon:t,size:24})]})}function E(){return(0,x.jsx)(a,{icon:o,size:20})}function D(){let n=h(C);return(0,x.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,justifyContent:`center`,gap:`var(--group-gap)`},children:[(0,x.jsx)(r,{tone:`ai`,leading:(0,x.jsx)(a,{icon:t}),children:n.write}),(0,x.jsx)(r,{tone:`ghost`,leading:(0,x.jsx)(a,{icon:e}),children:n.split}),(0,x.jsx)(r,{tone:`ghost`,leading:(0,x.jsx)(a,{icon:i}),children:n.think}),(0,x.jsx)(r,{tone:`ghost`,leading:(0,x.jsx)(a,{icon:f}),children:n.talk})]})}var O={display:`flex`,gap:`var(--group-gap)`};function k(){let e=h(C);return(0,x.jsxs)(d,{children:[(0,x.jsx)(u,{id:`basic`,code:{ja:`import {
  AgentIcon,
  SubAgentIcon,
  ThinkingIcon,
  VoiceIcon,
} from "./ui/agent-icons";
import { Icon } from "./ui/icon";

export function Basic() {
  const row = {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-5)",
  } as const;
  return (
    <div style={{ display: "grid", gap: "var(--space-6)" }}>
      <div style={row}>
        <Icon icon={AgentIcon} size={20} />
        <span>エージェント</span>
      </div>
      <div style={row}>
        <Icon icon={SubAgentIcon} size={20} />
        <span>サブエージェント</span>
      </div>
      <div style={row}>
        <Icon icon={ThinkingIcon} size={20} />
        <span>考える</span>
      </div>
      <div style={row}>
        <Icon icon={VoiceIcon} size={20} />
        <span>音声</span>
      </div>
    </div>
  );
}`,zh:`import {
  AgentIcon,
  SubAgentIcon,
  ThinkingIcon,
  VoiceIcon,
} from "./ui/agent-icons";
import { Icon } from "./ui/icon";

export function Basic() {
  const row = {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-5)",
  } as const;
  return (
    <div style={{ display: "grid", gap: "var(--space-6)" }}>
      <div style={row}>
        <Icon icon={AgentIcon} size={20} />
        <span>智能体</span>
      </div>
      <div style={row}>
        <Icon icon={SubAgentIcon} size={20} />
        <span>子智能体</span>
      </div>
      <div style={row}>
        <Icon icon={ThinkingIcon} size={20} />
        <span>思考</span>
      </div>
      <div style={row}>
        <Icon icon={VoiceIcon} size={20} />
        <span>语音</span>
      </div>
    </div>
  );
}`,en:`import {
  AgentIcon,
  SubAgentIcon,
  ThinkingIcon,
  VoiceIcon,
} from "./ui/agent-icons";
import { Icon } from "./ui/icon";

export function Basic() {
  const row = {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-5)",
  } as const;
  return (
    <div style={{ display: "grid", gap: "var(--space-6)" }}>
      <div style={row}>
        <Icon icon={AgentIcon} size={20} />
        <span>Agent</span>
      </div>
      <div style={row}>
        <Icon icon={SubAgentIcon} size={20} />
        <span>Sub-agent</span>
      </div>
      <div style={row}>
        <Icon icon={ThinkingIcon} size={20} />
        <span>Thinking</span>
      </div>
      <div style={row}>
        <Icon icon={VoiceIcon} size={20} />
        <span>Voice</span>
      </div>
    </div>
  );
}`},needs:{parts:[`icon`],packages:[]},title:e.basic,of:w}),(0,x.jsx)(u,{id:`sizes`,code:{ja:`import { AgentIcon } from "./ui/agent-icons";
import { Icon } from "./ui/icon";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Icon icon={AgentIcon} size={12} />
      <Icon icon={AgentIcon} size={14} />
      <Icon icon={AgentIcon} size={16} />
      <Icon icon={AgentIcon} size={20} />
      <Icon icon={AgentIcon} size={24} />
    </div>
  );
}`,zh:`import { AgentIcon } from "./ui/agent-icons";
import { Icon } from "./ui/icon";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Icon icon={AgentIcon} size={12} />
      <Icon icon={AgentIcon} size={14} />
      <Icon icon={AgentIcon} size={16} />
      <Icon icon={AgentIcon} size={20} />
      <Icon icon={AgentIcon} size={24} />
    </div>
  );
}`,en:`import { AgentIcon } from "./ui/agent-icons";
import { Icon } from "./ui/icon";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Icon icon={AgentIcon} size={12} />
      <Icon icon={AgentIcon} size={14} />
      <Icon icon={AgentIcon} size={16} />
      <Icon icon={AgentIcon} size={20} />
      <Icon icon={AgentIcon} size={24} />
    </div>
  );
}`},needs:{parts:[`icon`],packages:[]},title:e.sizes,of:T}),(0,x.jsx)(u,{id:`other-agent`,code:{ja:`import { AgentFilledIcon } from "./ui/agent-icons";
import { Icon } from "./ui/icon";

export function OtherAgent() {
  return <Icon icon={AgentFilledIcon} size={20} />;
}`,zh:`import { AgentFilledIcon } from "./ui/agent-icons";
import { Icon } from "./ui/icon";

export function OtherAgent() {
  return <Icon icon={AgentFilledIcon} size={20} />;
}`,en:`import { AgentFilledIcon } from "./ui/agent-icons";
import { Icon } from "./ui/icon";

export function OtherAgent() {
  return <Icon icon={AgentFilledIcon} size={20} />;
}`},needs:{parts:[`icon`],packages:[]},title:e.other,note:e.otherNote,of:E}),(0,x.jsx)(u,{id:`ways-to-ask`,code:{ja:`import {
  AgentIcon,
  SubAgentIcon,
  ThinkingIcon,
  VoiceIcon,
} from "./ui/agent-icons";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";

export function WaysToAsk() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "var(--group-gap)",
      }}
    >
      <Button tone="ai" leading={<Icon icon={AgentIcon} />}>
        文章を整える
      </Button>
      <Button tone="ghost" leading={<Icon icon={SubAgentIcon} />}>
        手分けして調べる
      </Button>
      <Button tone="ghost" leading={<Icon icon={ThinkingIcon} />}>
        じっくり考える
      </Button>
      <Button tone="ghost" leading={<Icon icon={VoiceIcon} />}>
        声で話す
      </Button>
    </div>
  );
}`,zh:`import {
  AgentIcon,
  SubAgentIcon,
  ThinkingIcon,
  VoiceIcon,
} from "./ui/agent-icons";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";

export function WaysToAsk() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "var(--group-gap)",
      }}
    >
      <Button tone="ai" leading={<Icon icon={AgentIcon} />}>
        润色
      </Button>
      <Button tone="ghost" leading={<Icon icon={SubAgentIcon} />}>
        分头查
      </Button>
      <Button tone="ghost" leading={<Icon icon={ThinkingIcon} />}>
        深入思考
      </Button>
      <Button tone="ghost" leading={<Icon icon={VoiceIcon} />}>
        语音对话
      </Button>
    </div>
  );
}`,en:`import {
  AgentIcon,
  SubAgentIcon,
  ThinkingIcon,
  VoiceIcon,
} from "./ui/agent-icons";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";

export function WaysToAsk() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "var(--group-gap)",
      }}
    >
      <Button tone="ai" leading={<Icon icon={AgentIcon} />}>
        Polish
      </Button>
      <Button tone="ghost" leading={<Icon icon={SubAgentIcon} />}>
        Split the search
      </Button>
      <Button tone="ghost" leading={<Icon icon={ThinkingIcon} />}>
        Think it over
      </Button>
      <Button tone="ghost" leading={<Icon icon={VoiceIcon} />}>
        Talk
      </Button>
    </div>
  );
}`},needs:{parts:[`button`,`icon`],packages:[]},title:e.scene,of:D}),(0,x.jsxs)(g,{title:e.advice,children:[(0,x.jsx)(s,{note:e.adviceDo,children:(0,x.jsxs)(`div`,{style:O,children:[(0,x.jsx)(r,{tone:`ai`,leading:(0,x.jsx)(a,{icon:t}),children:e.write}),(0,x.jsx)(r,{tone:`ghost`,leading:(0,x.jsx)(a,{icon:t}),children:e.agent})]})}),(0,x.jsx)(n,{note:e.adviceDont,children:(0,x.jsxs)(`div`,{style:O,children:[(0,x.jsx)(r,{tone:`ai`,leading:(0,x.jsx)(a,{icon:b}),children:e.write}),(0,x.jsx)(r,{tone:`ghost`,leading:(0,x.jsx)(a,{icon:v}),children:e.agent})]})})]})]})}export{k as default,S as meta};