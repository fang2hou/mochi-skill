import{t as e}from"./minus-D7UH2xzC.js";import{t}from"./plus-Db2LYb1X.js";import{Cl as n,Hs as r,Nc as i,Qr as a,Sl as o,ci as s,g as c,h as l,nc as u,oi as d,tc as f,wa as p}from"./index-D_pk6Zef.js";var m=n(o(),1),h=i(),g={title:{ja:`変わる文字`,zh:`变化的文字`,en:`Changing text`},group:`motion`,order:3},_=d({ja:{figures:`数字`,figuresNote:`同じ文字はそのまま残り、変わった数字だけが入れ替わります。増えると下から、減ると上から現れます。続けて押しても途切れません。`,more:`増やす`,less:`減らす`,going:e=>`${e}人が参加`,price:`合計`,priceOf:e=>`${(e*1280).toLocaleString(`ja`)}円`,words:`言葉`,wordsNote:`長さが変わると、後ろの文字とボタンが滑らかについてきます。`,next:`次へ`,states:[`3月12日までに返信`,`4月5日までに返信`,`返信を受け取りました`,`返信は不要です`],line:`コマンド`,lineNote:`共通する部分は動かないか、新しい位置へ滑ります。`,tool:`ツール`},zh:{figures:`数字`,figuresNote:`相同的字保持不动，只有变化的数字交替。增加时从下方出现，减少时从上方出现。连续点击也不会中断。`,more:`增加`,less:`减少`,going:e=>`${e} 人参加`,price:`合计`,priceOf:e=>`${(e*68).toLocaleString(`zh`)} 元`,words:`文字`,wordsNote:`长度变化时，后面的字和按钮会平滑地跟上。`,next:`下一个`,states:[`请在 3 月 12 日前回复`,`请在 4 月 5 日前回复`,`已收到回复`,`无需回复`],line:`命令`,lineNote:`相同的部分留在原处，或滑到新的位置。`,tool:`工具`},en:{figures:`Figures`,figuresNote:`The letters both have stay, and only the digits that differ pass each other: from below when the figure grows, from above when it falls. Pressed again on the way, it goes on from what is seen.`,more:`More`,less:`Less`,going:e=>`${e} are coming`,price:`Total`,priceOf:e=>`$${(e*24).toLocaleString(`en`)}`,words:`Words`,wordsNote:`When the length changes, the letters after it and the button glide along.`,next:`Next`,states:[`Reply by March 12`,`Reply by April 5`,`Reply received`,`No reply needed`],line:`A command`,lineNote:`What both share stays in place or slides to the new one.`,tool:`Tool`}}),v={color:`var(--color-text-strong)`,fontSize:`var(--text-xl)`,fontWeight:700},y={display:`flex`,alignItems:`center`,gap:`var(--space-6)`};function b(){let n=s(_),[i,o]=(0,m.useState)(12);return(0,h.jsxs)(`div`,{style:{display:`grid`,justifyItems:`center`,gap:`var(--space-8)`},children:[(0,h.jsxs)(`div`,{style:y,children:[(0,h.jsx)(u,{label:n.less,tone:`secondary`,disabled:i===0,onClick:()=>o(i-1),children:(0,h.jsx)(r,{icon:e})}),(0,h.jsx)(u,{label:n.more,tone:`secondary`,onClick:()=>o(i+1),children:(0,h.jsx)(r,{icon:t})}),(0,h.jsx)(a,{style:v,text:n.going(i)})]}),(0,h.jsxs)(`div`,{style:y,children:[(0,h.jsx)(`span`,{children:n.price}),(0,h.jsx)(a,{style:v,text:n.priceOf(i)})]})]})}function x(){let e=s(_),t=e.states,[n,r]=(0,m.useState)(0);return(0,h.jsxs)(`div`,{style:{...y,justifyContent:`space-between`,width:280},children:[(0,h.jsx)(a,{text:t[n%t.length]??``}),(0,h.jsx)(f,{tone:`secondary`,onClick:()=>r(n+1),children:e.next})]})}function S(){let e=s(_),t={bun:`bun add --dev typescript`,pnpm:`pnpm add --save-dev typescript`,npm:`npm install --save-dev typescript`},[n,r]=(0,m.useState)(`bun`);return(0,h.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`minmax(0, 1fr)`,justifyItems:`center`,gap:`var(--space-8)`},children:[(0,h.jsx)(p,{label:e.tool,options:[{value:`bun`,label:`Bun`},{value:`pnpm`,label:`pnpm`},{value:`npm`,label:`npm`}],value:n,onValueChange:r}),(0,h.jsx)(a,{render:(0,h.jsx)(`code`,{}),text:t[n]})]})}function C(){let e=s(_);return(0,h.jsxs)(c,{children:[(0,h.jsx)(l,{id:`figures`,code:{ja:`import { Minus, Plus } from "lucide-react";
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
}`},needs:{parts:[`button`,`icon`],packages:[]},title:e.figures,note:e.figuresNote,of:b}),(0,h.jsx)(l,{id:`words`,code:{ja:`import { useState } from "react";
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
}`},needs:{parts:[`button`],packages:[]},title:e.words,note:e.wordsNote,of:x}),(0,h.jsx)(l,{id:`command`,code:{ja:`import { useState } from "react";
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