import{Ac as e,Gc as t,ci as n,dc as r,dr as i,fc as a,fr as o,pr as s,ui as c,xs as l}from"./index-ifZtnBK4.js";import{t as u}from"./mic-Dsaw0kg-.js";var d=a(),f={title:{ja:`バッジ`,zh:`徽标`,en:`Badge`},group:`display`,order:1},p=n({ja:{basic:`基本`,sizes:`サイズ`,tones:`色調`,tonesNote:`状態を示すラベルです。押せないので、枠線のない塗りにします。`,draft:`下書き`,selected:`選択中`,done:`完了`,check:`要確認`,expired:`期限切れ`,failed:`失敗`,ai:`AI提案`,withIcon:`アイコン付き`,withIconNote:`アイコンの側の余白を狭め、左右が同じに見えるようにしています。`,saved:`保存済み`,left3:`残り3件`,recording:`録音中`,scene:`宿題の一覧`,sceneNote:`状態は行の終わりにそろえます。`,task1:`見積書の金額を再確認する`,task2:`次回の打ち合わせ日を決める`,task3:`導入スケジュールを共有する`,overdue:`2日超過`},zh:{basic:`基本用法`,sizes:`尺寸`,tones:`色调`,tonesNote:`表示状态的标签。不能点击，所以是没有描边的色块。`,draft:`草稿`,selected:`已选`,done:`完成`,check:`待确认`,expired:`已过期`,failed:`失败`,ai:`AI 建议`,withIcon:`带图标`,withIconNote:`图标一侧的内边距收窄，看起来左右相等。`,saved:`已保存`,left3:`剩余 3 项`,recording:`录音中`,scene:`待办列表`,sceneNote:`状态对齐在行尾。`,task1:`再次核对报价金额`,task2:`确定下次开会的日期`,task3:`共享上线日程`,overdue:`逾期 2 天`},en:{basic:`Basic`,sizes:`Sizes`,tones:`Tones`,tonesNote:`A label for a state. It cannot be pressed, so it is filled and has no outline.`,draft:`Draft`,selected:`Selected`,done:`Done`,check:`To check`,expired:`Expired`,failed:`Failed`,ai:`AI suggestion`,withIcon:`With an icon`,withIconNote:`The side with the icon gets less padding, so both sides look equal.`,saved:`Saved`,left3:`3 left`,recording:`Recording`,scene:`List of follow-ups`,sceneNote:`The state goes at the end of the row.`,task1:`Check the figures in the quote`,task2:`Set the date of the next meeting`,task3:`Share the launch schedule`,overdue:`2 days late`}});function m(){let e=c(p);return(0,d.jsx)(r,{tone:`success`,children:e.done})}function h(){let e=c(p);return(0,d.jsxs)(s,{by:`tone`,children:[(0,d.jsx)(r,{tone:`neutral`,children:e.draft}),(0,d.jsx)(r,{tone:`accent`,children:e.selected}),(0,d.jsx)(r,{tone:`success`,children:e.done}),(0,d.jsx)(r,{tone:`warning`,children:e.check}),(0,d.jsx)(r,{tone:`danger`,children:e.expired}),(0,d.jsx)(r,{tone:`danger-strong`,children:e.failed}),(0,d.jsx)(r,{tone:`ai`,children:e.ai})]})}function g(){let e=c(p);return(0,d.jsxs)(s,{by:`size`,children:[(0,d.jsx)(r,{size:`regular`,children:e.draft}),(0,d.jsx)(r,{size:`row`,children:e.draft})]})}function _(){let n=c(p);return(0,d.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`var(--group-gap)`},children:[(0,d.jsx)(r,{tone:`success`,size:`row`,leading:(0,d.jsx)(l,{icon:t,size:14}),children:n.saved}),(0,d.jsx)(r,{tone:`warning`,size:`row`,leading:(0,d.jsx)(l,{icon:e,size:14}),children:n.left3}),(0,d.jsx)(r,{tone:`danger`,size:`row`,leading:(0,d.jsx)(l,{icon:u,size:14}),children:n.recording})]})}function v(){let e=c(p),t=[{title:e.task1,tone:`warning`,state:e.check},{title:e.task2,tone:`success`,state:e.done},{title:e.task3,tone:`danger`,state:e.overdue}];return(0,d.jsx)(`ul`,{style:{width:420,margin:0,padding:0,listStyle:`none`},children:t.map(({title:e,tone:t,state:n},i)=>(0,d.jsxs)(`li`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,gap:`var(--space-6)`,paddingBlock:`var(--space-5)`,borderTop:i>0?`1px solid var(--color-border)`:void 0},children:[(0,d.jsx)(`span`,{children:e}),(0,d.jsx)(r,{tone:t,children:n})]},e))})}function y(){let e=c(p);return(0,d.jsxs)(o,{children:[(0,d.jsx)(i,{id:`basic`,code:{ja:`import { Badge } from "./ui/badge";

export function Basic() {
  return <Badge tone="success">完了</Badge>;
}`,zh:`import { Badge } from "./ui/badge";

export function Basic() {
  return <Badge tone="success">完成</Badge>;
}`,en:`import { Badge } from "./ui/badge";

export function Basic() {
  return <Badge tone="success">Done</Badge>;
}`},needs:{parts:[],packages:[]},title:e.basic,of:m}),(0,d.jsx)(i,{id:`tones`,code:{ja:`import { Badge } from "./ui/badge";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Badge tone="neutral">下書き</Badge>
      <Badge tone="accent">選択中</Badge>
      <Badge tone="success">完了</Badge>
      <Badge tone="warning">要確認</Badge>
      <Badge tone="danger">期限切れ</Badge>
      <Badge tone="danger-strong">失敗</Badge>
      <Badge tone="ai">AI提案</Badge>
    </div>
  );
}`,zh:`import { Badge } from "./ui/badge";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Badge tone="neutral">草稿</Badge>
      <Badge tone="accent">已选</Badge>
      <Badge tone="success">完成</Badge>
      <Badge tone="warning">待确认</Badge>
      <Badge tone="danger">已过期</Badge>
      <Badge tone="danger-strong">失败</Badge>
      <Badge tone="ai">AI 建议</Badge>
    </div>
  );
}`,en:`import { Badge } from "./ui/badge";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Badge tone="neutral">Draft</Badge>
      <Badge tone="accent">Selected</Badge>
      <Badge tone="success">Done</Badge>
      <Badge tone="warning">To check</Badge>
      <Badge tone="danger">Expired</Badge>
      <Badge tone="danger-strong">Failed</Badge>
      <Badge tone="ai">AI suggestion</Badge>
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.tones,note:e.tonesNote,of:h}),(0,d.jsx)(i,{id:`sizes`,code:{ja:`import { Badge } from "./ui/badge";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Badge size="regular">下書き</Badge>
      <Badge size="row">下書き</Badge>
    </div>
  );
}`,zh:`import { Badge } from "./ui/badge";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Badge size="regular">草稿</Badge>
      <Badge size="row">草稿</Badge>
    </div>
  );
}`,en:`import { Badge } from "./ui/badge";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Badge size="regular">Draft</Badge>
      <Badge size="row">Draft</Badge>
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.sizes,of:g}),(0,d.jsx)(i,{id:`with-icon`,code:{ja:`import { Check, Mic, TriangleAlert } from "lucide-react";
import { Badge } from "./ui/badge";
import { Icon } from "./ui/icon";

export function WithIcon() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--group-gap)" }}>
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
      <Badge tone="danger" size="row" leading={<Icon icon={Mic} size={14} />}>
        録音中
      </Badge>
    </div>
  );
}`,zh:`import { Check, Mic, TriangleAlert } from "lucide-react";
import { Badge } from "./ui/badge";
import { Icon } from "./ui/icon";

export function WithIcon() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--group-gap)" }}>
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
      <Badge tone="danger" size="row" leading={<Icon icon={Mic} size={14} />}>
        录音中
      </Badge>
    </div>
  );
}`,en:`import { Check, Mic, TriangleAlert } from "lucide-react";
import { Badge } from "./ui/badge";
import { Icon } from "./ui/icon";

export function WithIcon() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--group-gap)" }}>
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
      <Badge tone="danger" size="row" leading={<Icon icon={Mic} size={14} />}>
        Recording
      </Badge>
    </div>
  );
}`},needs:{parts:[`icon`],packages:[]},title:e.withIcon,note:e.withIconNote,of:_}),(0,d.jsx)(i,{id:`in-a-list`,code:{ja:`import { Badge } from "./ui/badge";

export function InAList() {
  const tasks = [
    { title: "見積書の金額を再確認する", tone: "warning", state: "要確認" },
    { title: "次回の打ち合わせ日を決める", tone: "success", state: "完了" },
    { title: "導入スケジュールを共有する", tone: "danger", state: "2日超過" },
  ] as const;
  return (
    <ul style={{ width: 420, margin: 0, padding: 0, listStyle: "none" }}>
      {tasks.map(({ title, tone, state }, index) => (
        <li
          key={title}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "var(--space-6)",
            paddingBlock: "var(--space-5)",
            borderTop: index > 0 ? "1px solid var(--color-border)" : undefined,
          }}
        >
          <span>{title}</span>
          <Badge tone={tone}>{state}</Badge>
        </li>
      ))}
    </ul>
  );
}`,zh:`import { Badge } from "./ui/badge";

export function InAList() {
  const tasks = [
    { title: "再次核对报价金额", tone: "warning", state: "待确认" },
    { title: "确定下次开会的日期", tone: "success", state: "完成" },
    { title: "共享上线日程", tone: "danger", state: "逾期 2 天" },
  ] as const;
  return (
    <ul style={{ width: 420, margin: 0, padding: 0, listStyle: "none" }}>
      {tasks.map(({ title, tone, state }, index) => (
        <li
          key={title}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "var(--space-6)",
            paddingBlock: "var(--space-5)",
            borderTop: index > 0 ? "1px solid var(--color-border)" : undefined,
          }}
        >
          <span>{title}</span>
          <Badge tone={tone}>{state}</Badge>
        </li>
      ))}
    </ul>
  );
}`,en:`import { Badge } from "./ui/badge";

export function InAList() {
  const tasks = [
    {
      title: "Check the figures in the quote",
      tone: "warning",
      state: "To check",
    },
    {
      title: "Set the date of the next meeting",
      tone: "success",
      state: "Done",
    },
    {
      title: "Share the launch schedule",
      tone: "danger",
      state: "2 days late",
    },
  ] as const;
  return (
    <ul style={{ width: 420, margin: 0, padding: 0, listStyle: "none" }}>
      {tasks.map(({ title, tone, state }, index) => (
        <li
          key={title}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "var(--space-6)",
            paddingBlock: "var(--space-5)",
            borderTop: index > 0 ? "1px solid var(--color-border)" : undefined,
          }}
        >
          <span>{title}</span>
          <Badge tone={tone}>{state}</Badge>
        </li>
      ))}
    </ul>
  );
}`},needs:{parts:[],packages:[]},title:e.scene,note:e.sceneNote,of:v})]})}export{y as default,f as meta};