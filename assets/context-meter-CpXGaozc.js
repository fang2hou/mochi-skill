import{t as e}from"./context-meter-VxgDY1Tw.js";import{ci as t,dr as n,fc as r,fr as i,ui as a}from"./index-BwN-Vteh.js";var o=r(),s={title:{ja:`会話の残り容量`,zh:`对话空间`,en:`Context meter`},group:`agents`,order:4},c=t({ja:{statesNote:`重ねるか押すと内訳が開きます。80%で琥珀色、95%で赤に変わります。`,enough:`余裕があるとき`,low:`残りが少ないとき`,full:`ほとんど残っていないとき`,conversation:`これまでの会話`,files:`添付ファイル`,instructions:`あらかじめ決めた指示`,lowNote:`使い終わったファイルを外すと、会話を長く続けられます。`,fullNote:`次の返事から、古いやり取りは要約に置き換わります。大事な内容は新しい会話に移してください。`},zh:{statesNote:`悬停或点击可以看到明细。用到 80% 变成琥珀色，95% 变成红色。`,enough:`还很充足`,low:`剩余不多`,full:`快用完了`,conversation:`此前的对话`,files:`附件`,instructions:`预设的要求`,lowNote:`移除不再需要的文件，可以聊得更久。`,fullNote:`从下一次回复起，较早的内容会被压缩成摘要。重要的内容请放到新对话里。`},en:{statesNote:`Hover or press to see what takes the room. It turns amber at 80% and red at 95%.`,enough:`Plenty of room`,low:`Not much left`,full:`Almost full`,conversation:`The conversation so far`,files:`Attached files`,instructions:`Standing instructions`,lowNote:`Remove files you no longer need to keep the conversation going longer.`,fullNote:`From the next reply on, older turns are replaced by a summary. Take what matters into a new conversation.`}});function l(){let t=a(c);return(0,o.jsx)(e,{align:`start`,used:84e3,limit:2e5,parts:[[t.conversation,46e3],[t.files,32e3],[t.instructions,6e3]]})}function u(){let t=a(c);return(0,o.jsx)(e,{align:`start`,used:168e3,limit:2e5,parts:[[t.conversation,71e3],[t.files,91e3],[t.instructions,6e3]],note:t.lowNote})}function d(){let t=a(c);return(0,o.jsx)(e,{align:`start`,used:194e3,limit:2e5,parts:[[t.conversation,97e3],[t.files,91e3],[t.instructions,6e3]],note:t.fullNote})}function f(){let e=a(c);return(0,o.jsxs)(i,{children:[(0,o.jsx)(n,{id:`basic`,code:{ja:`import { ContextMeter } from "./ui/context-meter";

export function Basic() {
  return (
    <ContextMeter
      align="start"
      used={84_000}
      limit={200_000}
      parts={[
        ["これまでの会話", 46_000],
        ["添付ファイル", 32_000],
        ["あらかじめ決めた指示", 6000],
      ]}
    />
  );
}`,zh:`import { ContextMeter } from "./ui/context-meter";

export function Basic() {
  return (
    <ContextMeter
      align="start"
      used={84_000}
      limit={200_000}
      parts={[
        ["此前的对话", 46_000],
        ["附件", 32_000],
        ["预设的要求", 6000],
      ]}
    />
  );
}`,en:`import { ContextMeter } from "./ui/context-meter";

export function Basic() {
  return (
    <ContextMeter
      align="start"
      used={84_000}
      limit={200_000}
      parts={[
        ["The conversation so far", 46_000],
        ["Attached files", 32_000],
        ["Standing instructions", 6000],
      ]}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.enough,note:e.statesNote,of:l}),(0,o.jsx)(n,{id:`almost-used`,code:{ja:`import { ContextMeter } from "./ui/context-meter";

export function AlmostUsed() {
  return (
    <ContextMeter
      align="start"
      used={168_000}
      limit={200_000}
      parts={[
        ["これまでの会話", 71_000],
        ["添付ファイル", 91_000],
        ["あらかじめ決めた指示", 6000],
      ]}
      note="使い終わったファイルを外すと、会話を長く続けられます。"
    />
  );
}`,zh:`import { ContextMeter } from "./ui/context-meter";

export function AlmostUsed() {
  return (
    <ContextMeter
      align="start"
      used={168_000}
      limit={200_000}
      parts={[
        ["此前的对话", 71_000],
        ["附件", 91_000],
        ["预设的要求", 6000],
      ]}
      note="移除不再需要的文件，可以聊得更久。"
    />
  );
}`,en:`import { ContextMeter } from "./ui/context-meter";

export function AlmostUsed() {
  return (
    <ContextMeter
      align="start"
      used={168_000}
      limit={200_000}
      parts={[
        ["The conversation so far", 71_000],
        ["Attached files", 91_000],
        ["Standing instructions", 6000],
      ]}
      note="Remove files you no longer need to keep the conversation going longer."
    />
  );
}`},needs:{parts:[],packages:[]},title:e.low,of:u}),(0,o.jsx)(n,{id:`full`,code:{ja:`import { ContextMeter } from "./ui/context-meter";

export function Full() {
  return (
    <ContextMeter
      align="start"
      used={194_000}
      limit={200_000}
      parts={[
        ["これまでの会話", 97_000],
        ["添付ファイル", 91_000],
        ["あらかじめ決めた指示", 6000],
      ]}
      note="次の返事から、古いやり取りは要約に置き換わります。大事な内容は新しい会話に移してください。"
    />
  );
}`,zh:`import { ContextMeter } from "./ui/context-meter";

export function Full() {
  return (
    <ContextMeter
      align="start"
      used={194_000}
      limit={200_000}
      parts={[
        ["此前的对话", 97_000],
        ["附件", 91_000],
        ["预设的要求", 6000],
      ]}
      note="从下一次回复起，较早的内容会被压缩成摘要。重要的内容请放到新对话里。"
    />
  );
}`,en:`import { ContextMeter } from "./ui/context-meter";

export function Full() {
  return (
    <ContextMeter
      align="start"
      used={194_000}
      limit={200_000}
      parts={[
        ["The conversation so far", 97_000],
        ["Attached files", 91_000],
        ["Standing instructions", 6000],
      ]}
      note="From the next reply on, older turns are replaced by a summary. Take what matters into a new conversation."
    />
  );
}`},needs:{parts:[],packages:[]},title:e.full,of:d})]})}export{f as default,s as meta};