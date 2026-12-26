import{t as e}from"./minus-Dvh9OZvg.js";import{t}from"./plus-CyAG_o4K.js";import{Gc as n,Kc as r,Ms as i,Ns as a,Qr as o,ci as s,ia as c,mr as l,oi as u,pr as d,uc as f,ys as p}from"./index-D9v0Er-k.js";var m=r(n(),1),h=f(),g={title:{ja:`変わる文字`,zh:`变化的文字`,en:`Changing text`},group:`motion`,order:3},_=u({ja:{figures:`数字`,figuresNote:`同じ文字はそのまま残り、変わった数字だけが入れ替わります。増えると下から、減ると上から現れます。続けて押しても途切れません。`,more:`増やす`,less:`減らす`,going:e=>`${e}人が参加`,price:`合計`,priceOf:e=>`${(e*1280).toLocaleString(`ja`)}円`,words:`言葉`,wordsNote:`長さが変わると、後ろの文字とボタンが滑らかについてきます。`,next:`次へ`,states:[`3月12日までに返信`,`4月5日までに返信`,`返信を受け取りました`,`返信は不要です`],line:`コマンド`,lineNote:`共通する部分は動かないか、新しい位置へ滑ります。`,tool:`ツール`},zh:{figures:`数字`,figuresNote:`相同的字保持不动，只有变化的数字交替。增加时从下方出现，减少时从上方出现。连续点击也不会中断。`,more:`增加`,less:`减少`,going:e=>`${e} 人参加`,price:`合计`,priceOf:e=>`${(e*68).toLocaleString(`zh`)} 元`,words:`文字`,wordsNote:`长度变化时，后面的字和按钮会平滑地跟上。`,next:`下一个`,states:[`请在 3 月 12 日前回复`,`请在 4 月 5 日前回复`,`已收到回复`,`无需回复`],line:`命令`,lineNote:`相同的部分留在原处，或滑到新的位置。`,tool:`工具`},en:{figures:`Figures`,figuresNote:`The letters both have stay, and only the digits that differ pass each other: from below when the figure grows, from above when it falls. Pressed again on the way, it goes on from what is seen.`,more:`More`,less:`Less`,going:e=>`${e} are coming`,price:`Total`,priceOf:e=>`$${(e*24).toLocaleString(`en`)}`,words:`Words`,wordsNote:`When the length changes, the letters after it and the button glide along.`,next:`Next`,states:[`Reply by March 12`,`Reply by April 5`,`Reply received`,`No reply needed`],line:`A command`,lineNote:`What both share stays in place or slides to the new one.`,tool:`Tool`}}),v={bun:`bun add --dev typescript`,pnpm:`pnpm add --save-dev typescript`,npm:`npm install --save-dev typescript`},y=[{value:`bun`,label:`Bun`},{value:`pnpm`,label:`pnpm`},{value:`npm`,label:`npm`}];function b(){let n=s(_),[r,u]=(0,m.useState)(12),[f,g]=(0,m.useState)(0),[b,x]=(0,m.useState)(`bun`);return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsxs)(l,{title:n.figures,props:[`text`],note:n.figuresNote,code:{ja:`import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { ChangingText } from "./ui/changing-text";
import { Icon } from "./ui/icon";

const [count, setCount] = useState(12);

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
<ChangingText
  text={(count) => \`\${count}\\u4EBA\\u304C\\u53C2\\u52A0\`(count)}
/>

<ChangingText
  text={(count) => \`\${(count * 1280).toLocaleString("ja")}\\u5186\`(count)}
/>`,zh:`import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { ChangingText } from "./ui/changing-text";
import { Icon } from "./ui/icon";

const [count, setCount] = useState(12);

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
<ChangingText
  text={(count) => \`\${count} \\u4EBA\\u53C2\\u52A0\`(count)}
/>

<ChangingText
  text={(count) => \`\${(count * 68).toLocaleString("zh")} \\u5143\`(count)}
/>`,en:`import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { ChangingText } from "./ui/changing-text";
import { Icon } from "./ui/icon";

const [count, setCount] = useState(12);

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
<ChangingText
  text={(count) => \`\${count} are coming\`(count)}
/>

<ChangingText
  text={(count) => \`$\${(count * 24).toLocaleString("en")}\`(count)}
/>`},children:[(0,h.jsxs)(d,{children:[(0,h.jsx)(a,{label:n.less,tone:`secondary`,disabled:r===0,onClick:()=>u(r-1),children:(0,h.jsx)(p,{icon:e})}),(0,h.jsx)(a,{label:n.more,tone:`secondary`,onClick:()=>u(r+1),children:(0,h.jsx)(p,{icon:t})}),(0,h.jsx)(o,{className:`pv-changing-text-figure`,text:n.going(r)})]}),(0,h.jsx)(d,{label:n.price,children:(0,h.jsx)(o,{className:`pv-changing-text-figure`,text:n.priceOf(r)})})]}),(0,h.jsx)(l,{title:n.words,note:n.wordsNote,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { ChangingText } from "./ui/changing-text";

const [state, setState] = useState(0);

<ChangingText text={["3月12日までに返信", "4月5日までに返信", "返信を受け取りました", "返信は不要です"][state % 4] ?? ""} />
<Button tone="secondary" onClick={() => setState(state + 1)}>
  次へ
</Button>`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { ChangingText } from "./ui/changing-text";

const [state, setState] = useState(0);

<ChangingText text={["请在 3 月 12 日前回复", "请在 4 月 5 日前回复", "已收到回复", "无需回复"][state % 4] ?? ""} />
<Button tone="secondary" onClick={() => setState(state + 1)}>
  下一个
</Button>`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { ChangingText } from "./ui/changing-text";

const [state, setState] = useState(0);

          <ChangingText text={[
  "Reply by March 12",
  "Reply by April 5",
  "Reply received",
  "No reply needed",
][state % 4] ?? ""} />
          <Button tone="secondary" onClick={() => setState(state + 1)}>
            Next
          </Button>`},children:(0,h.jsxs)(d,{children:[(0,h.jsx)(o,{text:n.states[f%n.states.length]??``}),(0,h.jsx)(i,{tone:`secondary`,onClick:()=>g(f+1),children:n.next})]})}),(0,h.jsxs)(l,{title:n.line,note:n.lineNote,code:{ja:`import { useState } from "react";
import { ChangingText } from "./ui/changing-text";
import { SegmentedControl } from "./ui/segmented-control";

const commands = {
  bun: "bun add --dev typescript",
  pnpm: "pnpm add --save-dev typescript",
  npm: "npm install --save-dev typescript",
} as const;

type Tool = keyof typeof commands;

const tools = [
  { value: "bun", label: "Bun" },
  { value: "pnpm", label: "pnpm" },
  { value: "npm", label: "npm" },
] as const;

const [tool, setTool] = useState<Tool>("bun");

<SegmentedControl
  label="ツール"
  options={tools}
  value={tool}
  onValueChange={setTool}
/>

<ChangingText render={<code />} text={commands[tool]} />`,zh:`import { useState } from "react";
import { ChangingText } from "./ui/changing-text";
import { SegmentedControl } from "./ui/segmented-control";

const commands = {
  bun: "bun add --dev typescript",
  pnpm: "pnpm add --save-dev typescript",
  npm: "npm install --save-dev typescript",
} as const;

type Tool = keyof typeof commands;

const tools = [
  { value: "bun", label: "Bun" },
  { value: "pnpm", label: "pnpm" },
  { value: "npm", label: "npm" },
] as const;

const [tool, setTool] = useState<Tool>("bun");

<SegmentedControl
  label="工具"
  options={tools}
  value={tool}
  onValueChange={setTool}
/>

<ChangingText render={<code />} text={commands[tool]} />`,en:`import { useState } from "react";
import { ChangingText } from "./ui/changing-text";
import { SegmentedControl } from "./ui/segmented-control";

const commands = {
  bun: "bun add --dev typescript",
  pnpm: "pnpm add --save-dev typescript",
  npm: "npm install --save-dev typescript",
} as const;

type Tool = keyof typeof commands;

const tools = [
  { value: "bun", label: "Bun" },
  { value: "pnpm", label: "pnpm" },
  { value: "npm", label: "npm" },
] as const;

const [tool, setTool] = useState<Tool>("bun");

<SegmentedControl
  label="Tool"
  options={tools}
  value={tool}
  onValueChange={setTool}
/>

<ChangingText render={<code />} text={commands[tool]} />`},children:[(0,h.jsx)(d,{children:(0,h.jsx)(c,{label:n.tool,options:y,value:b,onValueChange:x})}),(0,h.jsx)(d,{children:(0,h.jsx)(o,{render:(0,h.jsx)(`code`,{}),text:v[b]})})]})]})}export{b as default,g as meta};