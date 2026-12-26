import{t as e}from"./context-meter-DN9Fxg81.js";import{ci as t,mr as n,oi as r,pr as i,uc as a}from"./index-DxttYhgb.js";var o=a(),s={title:{ja:`会話の残り容量`,zh:`对话空间`,en:`Context meter`},group:`agents`,order:4},c=r({ja:{states:`残りの量`,statesNote:`重ねるか押すと内訳が開きます。80%で琥珀色、95%で赤に変わります。`,enough:`余裕があるとき`,low:`残りが少ないとき`,full:`ほとんど残っていないとき`,conversation:`これまでの会話`,files:`添付ファイル`,instructions:`あらかじめ決めた指示`,lowNote:`使い終わったファイルを外すと、会話を長く続けられます。`,fullNote:`次の返事から、古いやり取りは要約に置き換わります。大事な内容は新しい会話に移してください。`},zh:{states:`剩余空间`,statesNote:`悬停或点击可以看到明细。用到 80% 变成琥珀色，95% 变成红色。`,enough:`还很充足`,low:`剩余不多`,full:`快用完了`,conversation:`此前的对话`,files:`附件`,instructions:`预设的要求`,lowNote:`移除不再需要的文件，可以聊得更久。`,fullNote:`从下一次回复起，较早的内容会被压缩成摘要。重要的内容请放到新对话里。`},en:{states:`How much is left`,statesNote:`Hover or press to see what takes the room. It turns amber at 80% and red at 95%.`,enough:`Plenty of room`,low:`Not much left`,full:`Almost full`,conversation:`The conversation so far`,files:`Attached files`,instructions:`Standing instructions`,lowNote:`Remove files you no longer need to keep the conversation going longer.`,fullNote:`From the next reply on, older turns are replaced by a summary. Take what matters into a new conversation.`}});function l(){let r=t(c),a=(e,t)=>[[r.conversation,e],[r.files,t],[r.instructions,6e3]];return(0,o.jsxs)(n,{title:r.states,props:[`used`,`limit`,`parts`,`note`],note:r.statesNote,code:{ja:`import { ContextMeter } from "./ui/context-meter";

const partsOf = (conversation: number, files: number) =>
  [
    ["これまでの会話", conversation],
    ["添付ファイル", files],
    ["あらかじめ決めた指示", 6000],
  ] as const;

<ContextMeter
  align="start"
  used={84_000}
  limit={200_000}
  parts={partsOf(46_000, 32_000)}
/>

<ContextMeter
  align="start"
  used={168_000}
  limit={200_000}
  parts={partsOf(71_000, 91_000)}
  note="使い終わったファイルを外すと、会話を長く続けられます。"
/>

<ContextMeter
  align="start"
  used={194_000}
  limit={200_000}
  parts={partsOf(97_000, 91_000)}
  note="次の返事から、古いやり取りは要約に置き換わります。大事な内容は新しい会話に移してください。"
/>`,zh:`import { ContextMeter } from "./ui/context-meter";

const partsOf = (conversation: number, files: number) =>
  [
    ["此前的对话", conversation],
    ["附件", files],
    ["预设的要求", 6000],
  ] as const;

<ContextMeter
  align="start"
  used={84_000}
  limit={200_000}
  parts={partsOf(46_000, 32_000)}
/>

<ContextMeter
  align="start"
  used={168_000}
  limit={200_000}
  parts={partsOf(71_000, 91_000)}
  note="移除不再需要的文件，可以聊得更久。"
/>

<ContextMeter
  align="start"
  used={194_000}
  limit={200_000}
  parts={partsOf(97_000, 91_000)}
  note="从下一次回复起，较早的内容会被压缩成摘要。重要的内容请放到新对话里。"
/>`,en:`import { ContextMeter } from "./ui/context-meter";

const partsOf = (conversation: number, files: number) =>
  [
    ["The conversation so far", conversation],
    ["Attached files", files],
    ["Standing instructions", 6000],
  ] as const;

<ContextMeter
  align="start"
  used={84_000}
  limit={200_000}
  parts={partsOf(46_000, 32_000)}
/>

<ContextMeter
  align="start"
  used={168_000}
  limit={200_000}
  parts={partsOf(71_000, 91_000)}
  note="Remove files you no longer need to keep the conversation going longer."
/>

<ContextMeter
  align="start"
  used={194_000}
  limit={200_000}
  parts={partsOf(97_000, 91_000)}
  note="From the next reply on, older turns are replaced by a summary. Take what matters into a new conversation."
/>`},children:[(0,o.jsx)(i,{label:r.enough,children:(0,o.jsx)(e,{align:`start`,used:84e3,limit:2e5,parts:a(46e3,32e3)})}),(0,o.jsx)(i,{label:r.low,children:(0,o.jsx)(e,{align:`start`,used:168e3,limit:2e5,parts:a(71e3,91e3),note:r.lowNote})}),(0,o.jsx)(i,{label:r.full,children:(0,o.jsx)(e,{align:`start`,used:194e3,limit:2e5,parts:a(97e3,91e3),note:r.fullNote})})]})}export{l as default,s as meta};