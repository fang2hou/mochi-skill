import{t as e}from"./minus-CmirkN_3.js";import{t}from"./plus-D5dew3gZ.js";import{Fs as n,Ps as r,Qc as i,Zc as a,ci as o,dr as s,ei as c,fc as l,fr as u,oa as d,ui as f,xs as p}from"./index-ifZtnBK4.js";var m=i(a(),1),h=l(),g={title:{ja:`変わる文字`,zh:`变化的文字`,en:`Changing text`},group:`motion`,order:3},_=o({ja:{figures:`数字`,figuresNote:`同じ文字はそのまま残り、変わった数字だけが入れ替わります。増えると下から、減ると上から現れます。続けて押しても途切れません。`,more:`増やす`,less:`減らす`,going:e=>`${e}人が参加`,price:`合計`,priceOf:e=>`${(e*1280).toLocaleString(`ja`)}円`,words:`言葉`,wordsNote:`長さが変わると、後ろの文字とボタンが滑らかについてきます。`,next:`次へ`,states:[`3月12日までに返信`,`4月5日までに返信`,`返信を受け取りました`,`返信は不要です`],line:`コマンド`,lineNote:`共通する部分は動かないか、新しい位置へ滑ります。`,tool:`ツール`},zh:{figures:`数字`,figuresNote:`相同的字保持不动，只有变化的数字交替。增加时从下方出现，减少时从上方出现。连续点击也不会中断。`,more:`增加`,less:`减少`,going:e=>`${e} 人参加`,price:`合计`,priceOf:e=>`${(e*68).toLocaleString(`zh`)} 元`,words:`文字`,wordsNote:`长度变化时，后面的字和按钮会平滑地跟上。`,next:`下一个`,states:[`请在 3 月 12 日前回复`,`请在 4 月 5 日前回复`,`已收到回复`,`无需回复`],line:`命令`,lineNote:`相同的部分留在原处，或滑到新的位置。`,tool:`工具`},en:{figures:`Figures`,figuresNote:`The letters both have stay, and only the digits that differ pass each other: from below when the figure grows, from above when it falls. Pressed again on the way, it goes on from what is seen.`,more:`More`,less:`Less`,going:e=>`${e} are coming`,price:`Total`,priceOf:e=>`$${(e*24).toLocaleString(`en`)}`,words:`Words`,wordsNote:`When the length changes, the letters after it and the button glide along.`,next:`Next`,states:[`Reply by March 12`,`Reply by April 5`,`Reply received`,`No reply needed`],line:`A command`,lineNote:`What both share stays in place or slides to the new one.`,tool:`Tool`}}),v={color:`var(--color-text-strong)`,fontSize:`var(--text-xl)`,fontWeight:700},y={display:`flex`,alignItems:`center`,gap:`var(--space-6)`};function b(){let r=f(_),[i,a]=(0,m.useState)(12);return(0,h.jsxs)(`div`,{style:{display:`grid`,justifyItems:`center`,gap:`var(--space-8)`},children:[(0,h.jsxs)(`div`,{style:y,children:[(0,h.jsx)(n,{label:r.less,tone:`secondary`,disabled:i===0,onClick:()=>a(i-1),children:(0,h.jsx)(p,{icon:e})}),(0,h.jsx)(n,{label:r.more,tone:`secondary`,onClick:()=>a(i+1),children:(0,h.jsx)(p,{icon:t})}),(0,h.jsx)(c,{style:v,text:r.going(i)})]}),(0,h.jsxs)(`div`,{style:y,children:[(0,h.jsx)(`span`,{children:r.price}),(0,h.jsx)(c,{style:v,text:r.priceOf(i)})]})]})}function x(){let e=f(_),t=e.states,[n,i]=(0,m.useState)(0);return(0,h.jsxs)(`div`,{style:{...y,justifyContent:`space-between`,width:280},children:[(0,h.jsx)(c,{text:t[n%t.length]??``}),(0,h.jsx)(r,{tone:`secondary`,onClick:()=>i(n+1),children:e.next})]})}function S(){let e=f(_),t={bun:`bun add --dev typescript`,pnpm:`pnpm add --save-dev typescript`,npm:`npm install --save-dev typescript`},[n,r]=(0,m.useState)(`bun`);return(0,h.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`minmax(0, 1fr)`,justifyItems:`center`,gap:`var(--space-8)`},children:[(0,h.jsx)(d,{label:e.tool,options:[{value:`bun`,label:`Bun`},{value:`pnpm`,label:`pnpm`},{value:`npm`,label:`npm`}],value:n,onValueChange:r}),(0,h.jsx)(c,{render:(0,h.jsx)(`code`,{}),text:t[n]})]})}function C(){let e=f(_);return(0,h.jsxs)(u,{children:[(0,h.jsx)(s,{id:`figures`,code:{ja:`import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { ChangingText } from "./ui/changing-text";
import { Icon } from "./ui/icon";

const figure = {
  color: "var(--color-text-strong)",
  fontSize: "var(--text-xl)",
  fontWeight: 700,
} as const;

const row = { display: "flex", alignItems: "center", gap: "var(--space-6)" };

export function Figures() {
  const [count, setCount] = useState(12);
  return (
    <div
      style={{ display: "grid", justifyItems: "center", gap: "var(--space-8)" }}
    >
      <div style={row}>
        <IconButton
          label="減らす"
          tone="secondary"
          disabled={count === 0}
          onClick={() => setCount(count - 1)}
        >
          <Icon icon={Minus} />
        </IconButton>
        <IconButton
          label="増やす"
          tone="secondary"
          onClick={() => setCount(count + 1)}
        >
          <Icon icon={Plus} />
        </IconButton>
        <ChangingText style={figure} text={\`\${count}人が参加\`} />
      </div>
      <div style={row}>
        <span>合計</span>
        <ChangingText
          style={figure}
          text={\`\${(count * 1280).toLocaleString("ja")}円\`}
        />
      </div>
    </div>
  );
}`,zh:`import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { ChangingText } from "./ui/changing-text";
import { Icon } from "./ui/icon";

const figure = {
  color: "var(--color-text-strong)",
  fontSize: "var(--text-xl)",
  fontWeight: 700,
} as const;

const row = { display: "flex", alignItems: "center", gap: "var(--space-6)" };

export function Figures() {
  const [count, setCount] = useState(12);
  return (
    <div
      style={{ display: "grid", justifyItems: "center", gap: "var(--space-8)" }}
    >
      <div style={row}>
        <IconButton
          label="减少"
          tone="secondary"
          disabled={count === 0}
          onClick={() => setCount(count - 1)}
        >
          <Icon icon={Minus} />
        </IconButton>
        <IconButton
          label="增加"
          tone="secondary"
          onClick={() => setCount(count + 1)}
        >
          <Icon icon={Plus} />
        </IconButton>
        <ChangingText style={figure} text={\`\${count} 人参加\`} />
      </div>
      <div style={row}>
        <span>合计</span>
        <ChangingText
          style={figure}
          text={\`\${(count * 68).toLocaleString("zh")} 元\`}
        />
      </div>
    </div>
  );
}`,en:`import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { ChangingText } from "./ui/changing-text";
import { Icon } from "./ui/icon";

const figure = {
  color: "var(--color-text-strong)",
  fontSize: "var(--text-xl)",
  fontWeight: 700,
} as const;

const row = { display: "flex", alignItems: "center", gap: "var(--space-6)" };

export function Figures() {
  const [count, setCount] = useState(12);
  return (
    <div
      style={{ display: "grid", justifyItems: "center", gap: "var(--space-8)" }}
    >
      <div style={row}>
        <IconButton
          label="Less"
          tone="secondary"
          disabled={count === 0}
          onClick={() => setCount(count - 1)}
        >
          <Icon icon={Minus} />
        </IconButton>
        <IconButton
          label="More"
          tone="secondary"
          onClick={() => setCount(count + 1)}
        >
          <Icon icon={Plus} />
        </IconButton>
        <ChangingText style={figure} text={\`\${count} are coming\`} />
      </div>
      <div style={row}>
        <span>Total</span>
        <ChangingText
          style={figure}
          text={\`$\${(count * 24).toLocaleString("en")}\`}
        />
      </div>
    </div>
  );
}`},needs:{parts:[`button`,`icon`],packages:[]},title:e.figures,note:e.figuresNote,of:b}),(0,h.jsx)(s,{id:`words`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { ChangingText } from "./ui/changing-text";

const row = { display: "flex", alignItems: "center", gap: "var(--space-6)" };

export function Words() {
  const replies = [
    "3月12日までに返信",
    "4月5日までに返信",
    "返信を受け取りました",
    "返信は不要です",
  ];
  const [reply, setReply] = useState(0);
  return (
    <div style={{ ...row, justifyContent: "space-between", width: 280 }}>
      <ChangingText text={replies[reply % replies.length] ?? ""} />
      <Button tone="secondary" onClick={() => setReply(reply + 1)}>
        次へ
      </Button>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { ChangingText } from "./ui/changing-text";

const row = { display: "flex", alignItems: "center", gap: "var(--space-6)" };

export function Words() {
  const replies = [
    "请在 3 月 12 日前回复",
    "请在 4 月 5 日前回复",
    "已收到回复",
    "无需回复",
  ];
  const [reply, setReply] = useState(0);
  return (
    <div style={{ ...row, justifyContent: "space-between", width: 280 }}>
      <ChangingText text={replies[reply % replies.length] ?? ""} />
      <Button tone="secondary" onClick={() => setReply(reply + 1)}>
        下一个
      </Button>
    </div>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { ChangingText } from "./ui/changing-text";

const row = { display: "flex", alignItems: "center", gap: "var(--space-6)" };

export function Words() {
  const replies = [
    "Reply by March 12",
    "Reply by April 5",
    "Reply received",
    "No reply needed",
  ];
  const [reply, setReply] = useState(0);
  return (
    <div style={{ ...row, justifyContent: "space-between", width: 280 }}>
      <ChangingText text={replies[reply % replies.length] ?? ""} />
      <Button tone="secondary" onClick={() => setReply(reply + 1)}>
        Next
      </Button>
    </div>
  );
}`},needs:{parts:[`button`],packages:[]},title:e.words,note:e.wordsNote,of:x}),(0,h.jsx)(s,{id:`command`,code:{ja:`import { useState } from "react";
import { ChangingText } from "./ui/changing-text";
import { SegmentedControl } from "./ui/segmented-control";

export function Command() {
  const commands = {
    bun: "bun add --dev typescript",
    pnpm: "pnpm add --save-dev typescript",
    npm: "npm install --save-dev typescript",
  };
  const [tool, setTool] = useState<keyof typeof commands>("bun");
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "center",
        gap: "var(--space-8)",
      }}
    >
      <SegmentedControl
        label="ツール"
        options={[
          { value: "bun", label: "Bun" },
          { value: "pnpm", label: "pnpm" },
          { value: "npm", label: "npm" },
        ]}
        value={tool}
        onValueChange={setTool}
      />
      <ChangingText render={<code />} text={commands[tool]} />
    </div>
  );
}`,zh:`import { useState } from "react";
import { ChangingText } from "./ui/changing-text";
import { SegmentedControl } from "./ui/segmented-control";

export function Command() {
  const commands = {
    bun: "bun add --dev typescript",
    pnpm: "pnpm add --save-dev typescript",
    npm: "npm install --save-dev typescript",
  };
  const [tool, setTool] = useState<keyof typeof commands>("bun");
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "center",
        gap: "var(--space-8)",
      }}
    >
      <SegmentedControl
        label="工具"
        options={[
          { value: "bun", label: "Bun" },
          { value: "pnpm", label: "pnpm" },
          { value: "npm", label: "npm" },
        ]}
        value={tool}
        onValueChange={setTool}
      />
      <ChangingText render={<code />} text={commands[tool]} />
    </div>
  );
}`,en:`import { useState } from "react";
import { ChangingText } from "./ui/changing-text";
import { SegmentedControl } from "./ui/segmented-control";

export function Command() {
  const commands = {
    bun: "bun add --dev typescript",
    pnpm: "pnpm add --save-dev typescript",
    npm: "npm install --save-dev typescript",
  };
  const [tool, setTool] = useState<keyof typeof commands>("bun");
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "center",
        gap: "var(--space-8)",
      }}
    >
      <SegmentedControl
        label="Tool"
        options={[
          { value: "bun", label: "Bun" },
          { value: "pnpm", label: "pnpm" },
          { value: "npm", label: "npm" },
        ]}
        value={tool}
        onValueChange={setTool}
      />
      <ChangingText render={<code />} text={commands[tool]} />
    </div>
  );
}`},needs:{parts:[`segmented-control`],packages:[]},title:e.line,note:e.lineNote,of:S})]})}export{C as default,g as meta};