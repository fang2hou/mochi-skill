import{$s as e,Dc as t,Qs as n,Yr as r,Zr as i,cs as a,fc as o,o as s,s as c}from"./index-C9-qxVSJ.js";import{t as l}from"./mic-Q0YiJzn3.js";var u=e(),d={title:{ja:`バッジ`,zh:`徽标`,en:`Badge`},group:`display`,order:1},f=r({ja:{tones:`色調`,tonesNote:`状態を示すラベルです。押せないので、枠線のない塗りにします。`,draft:`下書き`,selected:`選択中`,done:`完了`,check:`要確認`,expired:`期限切れ`,failed:`失敗`,ai:`AI提案`,withIcon:`アイコン付き`,withIconNote:`アイコンの側の余白を狭め、左右が同じに見えるようにしています。`,saved:`保存済み`,left3:`残り3件`,recording:`録音中`,scene:`宿題の一覧`,sceneNote:`状態は行の終わりにそろえます。`,task1:`見積書の金額を再確認する`,task2:`次回の打ち合わせ日を決める`,task3:`導入スケジュールを共有する`,overdue:`2日超過`},zh:{tones:`色调`,tonesNote:`表示状态的标签。不能点击，所以是没有描边的色块。`,draft:`草稿`,selected:`已选`,done:`完成`,check:`待确认`,expired:`已过期`,failed:`失败`,ai:`AI 建议`,withIcon:`带图标`,withIconNote:`图标一侧的内边距收窄，看起来左右相等。`,saved:`已保存`,left3:`剩余 3 项`,recording:`录音中`,scene:`待办列表`,sceneNote:`状态对齐在行尾。`,task1:`再次核对报价金额`,task2:`确定下次开会的日期`,task3:`共享上线日程`,overdue:`逾期 2 天`},en:{tones:`Tones`,tonesNote:`A label for a state. It cannot be pressed, so it is filled and has no outline.`,draft:`Draft`,selected:`Selected`,done:`Done`,check:`To check`,expired:`Expired`,failed:`Failed`,ai:`AI suggestion`,withIcon:`With an icon`,withIconNote:`The side with the icon gets less padding, so both sides look equal.`,saved:`Saved`,left3:`3 left`,recording:`Recording`,scene:`List of follow-ups`,sceneNote:`The state goes at the end of the row.`,task1:`Check the figures in the quote`,task2:`Set the date of the next meeting`,task3:`Share the launch schedule`,overdue:`2 days late`}});function p(){let e=i(f),r=[[`neutral`,e.draft],[`accent`,e.selected],[`success`,e.done],[`warning`,e.check],[`danger`,e.expired],[`danger-strong`,e.failed],[`ai`,e.ai]],d=[[e.task1,`warning`,e.check],[e.task2,`success`,e.done],[e.task3,`danger`,e.overdue]];return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(c,{title:e.tones,props:[`tone`,`size`],note:e.tonesNote,code:{ja:`import { Badge, type BadgeTone } from "./ui/badge";

const tones: readonly (readonly [BadgeTone, string])[] = [
  ["neutral", "下書き"],
  ["accent", "選択中"],
  ["success", "完了"],
  ["warning", "要確認"],
  ["danger", "期限切れ"],
  ["danger-strong", "失敗"],
  ["ai", "AI提案"],
];
const tasks: readonly (readonly [string, BadgeTone, string])[] = [
  ["見積書の金額を再確認する", "warning", "要確認"],
  ["次回の打ち合わせ日を決める", "success", "完了"],
  ["導入スケジュールを共有する", "danger", "2日超過"],
];

{(["regular", "row"] as const).map((size) => (
  <div key={size}>
    {tones.map(([tone, label]) => (
      <Badge key={tone} tone={tone} size={size}>
        {label}
      </Badge>
    ))}
  </div>
))}`,zh:`import { Badge, type BadgeTone } from "./ui/badge";

const tones: readonly (readonly [BadgeTone, string])[] = [
  ["neutral", "草稿"],
  ["accent", "已选"],
  ["success", "完成"],
  ["warning", "待确认"],
  ["danger", "已过期"],
  ["danger-strong", "失败"],
  ["ai", "AI 建议"],
];
const tasks: readonly (readonly [string, BadgeTone, string])[] = [
  ["再次核对报价金额", "warning", "待确认"],
  ["确定下次开会的日期", "success", "完成"],
  ["共享上线日程", "danger", "逾期 2 天"],
];

{(["regular", "row"] as const).map((size) => (
  <div key={size}>
    {tones.map(([tone, label]) => (
      <Badge key={tone} tone={tone} size={size}>
        {label}
      </Badge>
    ))}
  </div>
))}`,en:`import { Badge, type BadgeTone } from "./ui/badge";

const tones: readonly (readonly [BadgeTone, string])[] = [
  ["neutral", "Draft"],
  ["accent", "Selected"],
  ["success", "Done"],
  ["warning", "To check"],
  ["danger", "Expired"],
  ["danger-strong", "Failed"],
  ["ai", "AI suggestion"],
];
const tasks: readonly (readonly [string, BadgeTone, string])[] = [
  ["Check the figures in the quote", "warning", "To check"],
  ["Set the date of the next meeting", "success", "Done"],
  ["Share the launch schedule", "danger", "2 days late"],
];

{(["regular", "row"] as const).map((size) => (
  <div key={size}>
    {tones.map(([tone, label]) => (
      <Badge key={tone} tone={tone} size={size}>
        {label}
      </Badge>
    ))}
  </div>
))}`},children:[`regular`,`row`].map(e=>(0,u.jsx)(s,{name:e,measure:e===`row`?`24px`:`20px`,children:r.map(([t,r])=>(0,u.jsx)(n,{tone:t,size:e,children:r},t))},e))}),(0,u.jsx)(c,{title:e.withIcon,note:e.withIconNote,code:{ja:`import { Check, Mic, TriangleAlert } from "lucide-react";
import { Badge } from "./ui/badge";
import { Icon } from "./ui/icon";

<Badge
  tone="success"
  size="row"
  leading={<Icon icon={Check} size={14} />}
>
  保存済み
</Badge>
<Badge
  tone="warning"
  size="row"
  leading={<Icon icon={TriangleAlert} size={14} />}
>
  残り3件
</Badge>
<Badge
  tone="danger"
  size="row"
  leading={<Icon icon={Mic} size={14} />}
>
  録音中
</Badge>`,zh:`import { Check, Mic, TriangleAlert } from "lucide-react";
import { Badge } from "./ui/badge";
import { Icon } from "./ui/icon";

<Badge
  tone="success"
  size="row"
  leading={<Icon icon={Check} size={14} />}
>
  已保存
</Badge>
<Badge
  tone="warning"
  size="row"
  leading={<Icon icon={TriangleAlert} size={14} />}
>
  剩余 3 项
</Badge>
<Badge
  tone="danger"
  size="row"
  leading={<Icon icon={Mic} size={14} />}
>
  录音中
</Badge>`,en:`import { Check, Mic, TriangleAlert } from "lucide-react";
import { Badge } from "./ui/badge";
import { Icon } from "./ui/icon";

<Badge
  tone="success"
  size="row"
  leading={<Icon icon={Check} size={14} />}
>
  Saved
</Badge>
<Badge
  tone="warning"
  size="row"
  leading={<Icon icon={TriangleAlert} size={14} />}
>
  3 left
</Badge>
<Badge
  tone="danger"
  size="row"
  leading={<Icon icon={Mic} size={14} />}
>
  Recording
</Badge>`},children:(0,u.jsxs)(s,{children:[(0,u.jsx)(n,{tone:`success`,size:`row`,leading:(0,u.jsx)(a,{icon:t,size:14}),children:e.saved}),(0,u.jsx)(n,{tone:`warning`,size:`row`,leading:(0,u.jsx)(a,{icon:o,size:14}),children:e.left3}),(0,u.jsx)(n,{tone:`danger`,size:`row`,leading:(0,u.jsx)(a,{icon:l,size:14}),children:e.recording})]})}),(0,u.jsx)(c,{title:e.scene,note:e.sceneNote,code:{ja:`import { Badge, type BadgeTone } from "./ui/badge";

const tones: readonly (readonly [BadgeTone, string])[] = [
  ["neutral", "下書き"],
  ["accent", "選択中"],
  ["success", "完了"],
  ["warning", "要確認"],
  ["danger", "期限切れ"],
  ["danger-strong", "失敗"],
  ["ai", "AI提案"],
];
const tasks: readonly (readonly [string, BadgeTone, string])[] = [
  ["見積書の金額を再確認する", "warning", "要確認"],
  ["次回の打ち合わせ日を決める", "success", "完了"],
  ["導入スケジュールを共有する", "danger", "2日超過"],
];

<ul>
  {tasks.map(([title, tone, label]) => (
    <li key={title}>
      <span>{title}</span>
      <Badge tone={tone}>{label}</Badge>
    </li>
  ))}
</ul>`,zh:`import { Badge, type BadgeTone } from "./ui/badge";

const tones: readonly (readonly [BadgeTone, string])[] = [
  ["neutral", "草稿"],
  ["accent", "已选"],
  ["success", "完成"],
  ["warning", "待确认"],
  ["danger", "已过期"],
  ["danger-strong", "失败"],
  ["ai", "AI 建议"],
];
const tasks: readonly (readonly [string, BadgeTone, string])[] = [
  ["再次核对报价金额", "warning", "待确认"],
  ["确定下次开会的日期", "success", "完成"],
  ["共享上线日程", "danger", "逾期 2 天"],
];

<ul>
  {tasks.map(([title, tone, label]) => (
    <li key={title}>
      <span>{title}</span>
      <Badge tone={tone}>{label}</Badge>
    </li>
  ))}
</ul>`,en:`import { Badge, type BadgeTone } from "./ui/badge";

const tones: readonly (readonly [BadgeTone, string])[] = [
  ["neutral", "Draft"],
  ["accent", "Selected"],
  ["success", "Done"],
  ["warning", "To check"],
  ["danger", "Expired"],
  ["danger-strong", "Failed"],
  ["ai", "AI suggestion"],
];
const tasks: readonly (readonly [string, BadgeTone, string])[] = [
  ["Check the figures in the quote", "warning", "To check"],
  ["Set the date of the next meeting", "success", "Done"],
  ["Share the launch schedule", "danger", "2 days late"],
];

<ul>
  {tasks.map(([title, tone, label]) => (
    <li key={title}>
      <span>{title}</span>
      <Badge tone={tone}>{label}</Badge>
    </li>
  ))}
</ul>`},children:(0,u.jsx)(`ul`,{className:`pv-badge-list`,children:d.map(([e,t,r])=>(0,u.jsxs)(`li`,{children:[(0,u.jsx)(`span`,{children:e}),(0,u.jsx)(n,{tone:t,children:r})]},e))})})]})}export{p as default,d as meta};