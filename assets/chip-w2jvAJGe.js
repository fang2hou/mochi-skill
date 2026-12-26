import{Ar as e,Hc as t,Mr as n,Pc as r,Vc as i,cc as a,hs as o,ii as s,ni as c,o as l,oc as u,s as d,sc as f,vc as p,zc as m}from"./index-DhEqkKWZ.js";var h={name:`building-complex`,size:24,node:[[`path`,{d:`M10 12h4`,key:`a56b0p`}],[`path`,{d:`M10 8h4`,key:`1sr2af`}],[`path`,{d:`M14 21v-3a2 2 0 0 0-4 0v3`,key:`1rgiei`}],[`path`,{d:`M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2`,key:`secmi2`}],[`path`,{d:`M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16`,key:`16ra0t`}]],aliases:[`building-2`]};h.node;var g=m(h),_=t(i(),1),v=u();function y({tone:e=`neutral`,leading:t,trailing:n,children:r,...i}){let o={...i,children:(0,v.jsxs)(v.Fragment,{children:[t,(0,v.jsx)(`span`,{className:`ui-tabular`,children:r}),n]})};return a(`span`,f(`ui-chip`,`ui-chip--${e}`),o)}var b={title:{ja:`チップ`,zh:`标签`,en:`Chip`},group:`display`,order:2},x=c({ja:{tones:`色調`,tonesNote:`バッジより軽く、見出しの横や絞り込みの結果に使います。`,before:`会議前`,guests:`参加者`,client:`取引先`,logged:`記録済み`,unsaved:`未保存`,three:`3件`,ai:`AI提案`,deeper:`濃い地の上`,around:`前後に置くもの`,loggedAt:`14:32に記録済み`,name:`佐藤 美咲`,scene:`保存の状態`,sceneNote:`見出しを押すたびに、横の状態が切り替わります。`,title:`第4四半期の振り返り`,state:{editing:`編集中`,saving:`保存中`,saved:`自動保存済み`}},zh:{tones:`色调`,tonesNote:`比徽标更轻，用在标题旁和筛选结果里。`,before:`会议前`,guests:`参会人`,client:`客户`,logged:`已记录`,unsaved:`未保存`,three:`3 项`,ai:`AI 建议`,deeper:`深一层底色`,around:`前后内容`,loggedAt:`14:32 已记录`,name:`林 晓雯`,scene:`保存状态`,sceneNote:`每次点击标题，旁边的状态就会切换。`,title:`第四季度回顾`,state:{editing:`编辑中`,saving:`正在保存`,saved:`已自动保存`}},en:{tones:`Tones`,tonesNote:`Lighter than a badge, for the side of a title or the result of a filter.`,before:`Before the meeting`,guests:`Guests`,client:`Client`,logged:`Recorded`,unsaved:`Unsaved`,three:`3 items`,ai:`AI suggestion`,deeper:`On a darker ground`,around:`Before and after`,loggedAt:`Recorded at 14:32`,name:`Maya Reed`,scene:`State of saving`,sceneNote:`Press the title to go through the states beside it.`,title:`Fourth quarter review`,state:{editing:`Editing`,saving:`Saving`,saved:`Saved`}}}),S=[`editing`,`saving`,`saved`];function C(){let t=s(x),i=[[`neutral`,t.before],[`quiet`,t.guests],[`accent`,t.client],[`success`,t.logged],[`warning`,t.unsaved],[`danger`,t.three],[`ai`,t.ai]],[a,c]=(0,_.useState)(0),u=S[a%S.length]??`editing`;return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsxs)(d,{title:t.tones,props:[`tone`],note:t.tonesNote,code:{ja:`import { Chip, type ChipTone } from "./ui/chip";

const tones: readonly (readonly [ChipTone, string])[] = [
  ["neutral", "会議前"],
  ["quiet", "参加者"],
  ["accent", "取引先"],
  ["success", "記録済み"],
  ["warning", "未保存"],
  ["danger", "3件"],
  ["ai", "AI提案"],
];

{tones.map(([tone, label]) => (
  <Chip key={tone} tone={tone}>
    {label}
  </Chip>
))}

<span>
  <Chip tone="white">14:30</Chip>
</span>`,zh:`import { Chip, type ChipTone } from "./ui/chip";

const tones: readonly (readonly [ChipTone, string])[] = [
  ["neutral", "会议前"],
  ["quiet", "参会人"],
  ["accent", "客户"],
  ["success", "已记录"],
  ["warning", "未保存"],
  ["danger", "3 项"],
  ["ai", "AI 建议"],
];

{tones.map(([tone, label]) => (
  <Chip key={tone} tone={tone}>
    {label}
  </Chip>
))}

<span>
  <Chip tone="white">14:30</Chip>
</span>`,en:`import { Chip, type ChipTone } from "./ui/chip";

const tones: readonly (readonly [ChipTone, string])[] = [
  ["neutral", "Before the meeting"],
  ["quiet", "Guests"],
  ["accent", "Client"],
  ["success", "Recorded"],
  ["warning", "Unsaved"],
  ["danger", "3 items"],
  ["ai", "AI suggestion"],
];

{tones.map(([tone, label]) => (
  <Chip key={tone} tone={tone}>
    {label}
  </Chip>
))}

<span>
  <Chip tone="white">14:30</Chip>
</span>`},children:[(0,v.jsx)(l,{children:i.map(([e,t])=>(0,v.jsx)(y,{tone:e,children:t},e))}),(0,v.jsx)(l,{label:t.deeper,children:(0,v.jsx)(`span`,{className:`pv-chip-sunken`,children:(0,v.jsx)(y,{tone:`white`,children:`14:30`})})})]}),(0,v.jsx)(d,{title:t.around,props:[`leading`,`trailing`],code:{ja:`import { Building2, Check, X } from "lucide-react";
import { Chip } from "./ui/chip";
import { Icon } from "./ui/icon";

<Chip tone="accent" leading={<Icon icon={Building2} size={14} />}>
  取引先
</Chip>
<Chip tone="success" leading={<Icon icon={Check} size={14} />}>
  14:32に記録済み
</Chip>
<Chip tone="neutral" trailing={<Icon icon={X} size={14} />}>
  佐藤 美咲
</Chip>`,zh:`import { Building2, Check, X } from "lucide-react";
import { Chip } from "./ui/chip";
import { Icon } from "./ui/icon";

<Chip tone="accent" leading={<Icon icon={Building2} size={14} />}>
  客户
</Chip>
<Chip tone="success" leading={<Icon icon={Check} size={14} />}>
  14:32 已记录
</Chip>
<Chip tone="neutral" trailing={<Icon icon={X} size={14} />}>
  林 晓雯
</Chip>`,en:`import { Building2, Check, X } from "lucide-react";
import { Chip } from "./ui/chip";
import { Icon } from "./ui/icon";

<Chip tone="accent" leading={<Icon icon={Building2} size={14} />}>
  Client
</Chip>
<Chip tone="success" leading={<Icon icon={Check} size={14} />}>
  Recorded at 14:32
</Chip>
<Chip tone="neutral" trailing={<Icon icon={X} size={14} />}>
  Maya Reed
</Chip>`},children:(0,v.jsxs)(l,{children:[(0,v.jsx)(y,{tone:`accent`,leading:(0,v.jsx)(o,{icon:g,size:14}),children:t.client}),(0,v.jsx)(y,{tone:`success`,leading:(0,v.jsx)(o,{icon:r,size:14}),children:t.loggedAt}),(0,v.jsx)(y,{tone:`neutral`,trailing:(0,v.jsx)(o,{icon:p,size:14}),children:t.name})]})}),(0,v.jsx)(d,{title:t.scene,note:t.sceneNote,code:{ja:`import { useState } from "react";
import { Chip } from "./ui/chip";
import { DrawnCheck, Thinking } from "./ui/feedback";

const states = ["editing", "saving", "saved"] as const;

const [step, setStep] = useState(0);
const state = states[step % states.length] ?? "editing";

<button
  type="button"
  onClick={() => setStep(step + 1)}
>
  <strong>第4四半期の振り返り</strong>
  <Chip
    tone={state === "saved" ? "success" : "quiet"}
    leading={state === "saved" ? <DrawnCheck size={16} /> : undefined}
  >
    {state === "saving" ? (
      <Thinking label="保存中" />
    ) : (
      { editing: "編集中", saving: "保存中", saved: "自動保存済み" }[state]
    )}
  </Chip>
</button>`,zh:`import { useState } from "react";
import { Chip } from "./ui/chip";
import { DrawnCheck, Thinking } from "./ui/feedback";

const states = ["editing", "saving", "saved"] as const;

const [step, setStep] = useState(0);
const state = states[step % states.length] ?? "editing";

<button
  type="button"
  onClick={() => setStep(step + 1)}
>
  <strong>第四季度回顾</strong>
  <Chip
    tone={state === "saved" ? "success" : "quiet"}
    leading={state === "saved" ? <DrawnCheck size={16} /> : undefined}
  >
    {state === "saving" ? (
      <Thinking label="正在保存" />
    ) : (
      { editing: "编辑中", saving: "正在保存", saved: "已自动保存" }[state]
    )}
  </Chip>
</button>`,en:`import { useState } from "react";
import { Chip } from "./ui/chip";
import { DrawnCheck, Thinking } from "./ui/feedback";

const states = ["editing", "saving", "saved"] as const;

const [step, setStep] = useState(0);
const state = states[step % states.length] ?? "editing";

<button
  type="button"
  onClick={() => setStep(step + 1)}
>
  <strong>Fourth quarter review</strong>
  <Chip
    tone={state === "saved" ? "success" : "quiet"}
    leading={state === "saved" ? <DrawnCheck size={16} /> : undefined}
  >
    {state === "saving" ? (
      <Thinking label="Saving" />
    ) : (
      { editing: "Editing", saving: "Saving", saved: "Saved" }[state]
    )}
  </Chip>
</button>`},children:(0,v.jsxs)(`button`,{type:`button`,className:`pv-chip-title ui-touch`,onClick:()=>c(a+1),children:[(0,v.jsx)(`strong`,{children:t.title}),(0,v.jsx)(y,{tone:u===`saved`?`success`:`quiet`,leading:u===`saved`?(0,v.jsx)(e,{size:16}):void 0,children:u===`saving`?(0,v.jsx)(n,{label:t.state.saving}):t.state[u]})]})})]})}export{C as default,b as meta};