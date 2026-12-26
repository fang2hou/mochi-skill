import{$c as e,Qc as t,ci as n,dr as r,fr as i,pc as a,ui as o}from"./index-BarDOCiV.js";import{t as s}from"./inline-field-B_M0GMvJ.js";var c=e(t(),1),l=a(),u={title:{ja:`その場で編集`,zh:`就地编辑`,en:`Inline field`},group:`inputs`,order:4},d=n({ja:{emptyTitle:`空の欄`,hint:`会議名を入力`,click:`クリックしてそのまま編集`,clickNote:`文字の位置は動きません。Enter か欄外のクリックで保存し、Esc で取り消します。`,title:`タイトル`,wraps:`折り返す文`,name:`会議名`,kickoff:`新サービスの導入に向けた打ち合わせ`,point:`確認事項`,question:`導入の時期と、開発チームとの役割分担を先方に確認する。既存の仕組みとの連携も合わせて聞く。`,selection:`選択範囲`,selectionNote:`選択した文字の背景も角が丸く、部品が自分で描きます。`,agenda:`議題`,plans:`来期の体制と採用計画について話し合う`},zh:{emptyTitle:`空白时`,hint:`输入会议名称`,click:`点一下就能改`,clickNote:`文字不移动；按 Enter 或点击别处保存，按 Esc 放弃。`,title:`标题`,wraps:`会换行`,name:`会议名称`,kickoff:`新服务上线准备会`,point:`确认事项`,question:`向对方确认上线时间，以及与开发团队的分工，顺便问清如何与现有系统衔接。`,selection:`选区`,selectionNote:`选中的底色也是圆角，由组件自己绘制。`,agenda:`议题`,plans:`讨论下一季度的分工与招聘计划`},en:{emptyTitle:`Empty`,hint:`Name the meeting`,click:`Click and edit`,clickNote:`The text stays where it is. Enter or leaving saves, Esc gives up.`,title:`Title`,wraps:`Wrapping text`,name:`Meeting name`,kickoff:`Planning the launch of the new service`,point:`To confirm`,question:`Ask when they want to go live and how the work is split with the developers, and how it connects to what they already have.`,selection:`Selection`,selectionNote:`The highlight has rounded corners too; the component draws it.`,agenda:`Topic`,plans:`Discuss next quarter’s team and hiring plan`}}),f={flex:1,margin:0,padding:0,border:0,background:`none`,font:`inherit`,textAlign:`start`,overflowWrap:`anywhere`,cursor:`text`};function p(){let e=o(d),[t,n]=(0,c.useState)(e.kickoff),[r,i]=(0,c.useState)(!1);return(0,l.jsx)(`div`,{style:{display:`flex`,width:420,fontSize:`var(--text-2xl)`,lineHeight:`28px`,fontWeight:700},children:r?(0,l.jsx)(s,{label:e.name,initial:t,singleLine:!0,selectAll:!0,onSave:e=>{i(!1),e.trim()!==``&&n(e.trim())},onCancel:()=>i(!1)}):(0,l.jsx)(`button`,{type:`button`,className:`ui-touch`,style:f,onClick:()=>i(!0),children:t})})}function m(){let e=o(d),[t,n]=(0,c.useState)(e.question),[r,i]=(0,c.useState)(!1);return(0,l.jsx)(`div`,{style:{display:`flex`,width:420,lineHeight:`24px`},children:r?(0,l.jsx)(s,{label:e.point,initial:t,onSave:e=>{i(!1),e.trim()!==``&&n(e.trim())},onCancel:()=>i(!1)}):(0,l.jsx)(`button`,{type:`button`,className:`ui-touch`,style:f,onClick:()=>i(!0),children:t})})}function h(){let e=o(d);return(0,l.jsx)(`div`,{style:{display:`flex`,width:420,lineHeight:`24px`},children:(0,l.jsx)(s,{label:e.name,initial:``,placeholder:e.hint,focusOnMount:!1,saveOnBlur:!1})})}function g(){let e=o(d);return(0,l.jsx)(`div`,{style:{display:`flex`,width:420,lineHeight:`24px`},children:(0,l.jsx)(s,{label:e.agenda,initial:e.plans,focusOnMount:!1,saveOnBlur:!1})})}function _(){let e=o(d);return(0,l.jsxs)(i,{children:[(0,l.jsx)(r,{id:`title`,code:{ja:`import { useState } from "react";
import { InlineField } from "./ui/inline-field";

const plain = {
  flex: 1,
  margin: 0,
  padding: 0,
  border: 0,
  background: "none",
  font: "inherit",
  textAlign: "start",
  overflowWrap: "anywhere",
  cursor: "text",
} as const;

export function Title() {
  const [text, setText] = useState("新サービスの導入に向けた打ち合わせ");
  const [editing, setEditing] = useState(false);
  return (
    <div
      style={{
        display: "flex",
        width: 420,
        fontSize: "var(--text-2xl)",
        lineHeight: "28px",
        fontWeight: 700,
      }}
    >
      {editing ? (
        <InlineField
          label="会議名"
          initial={text}
          singleLine
          selectAll
          onSave={(next) => {
            setEditing(false);
            if (next.trim() !== "") setText(next.trim());
          }}
          onCancel={() => setEditing(false)}
        />
      ) : (
        <button
          type="button"
          className="ui-touch"
          style={plain}
          onClick={() => setEditing(true)}
        >
          {text}
        </button>
      )}
    </div>
  );
}`,zh:`import { useState } from "react";
import { InlineField } from "./ui/inline-field";

const plain = {
  flex: 1,
  margin: 0,
  padding: 0,
  border: 0,
  background: "none",
  font: "inherit",
  textAlign: "start",
  overflowWrap: "anywhere",
  cursor: "text",
} as const;

export function Title() {
  const [text, setText] = useState("新服务上线准备会");
  const [editing, setEditing] = useState(false);
  return (
    <div
      style={{
        display: "flex",
        width: 420,
        fontSize: "var(--text-2xl)",
        lineHeight: "28px",
        fontWeight: 700,
      }}
    >
      {editing ? (
        <InlineField
          label="会议名称"
          initial={text}
          singleLine
          selectAll
          onSave={(next) => {
            setEditing(false);
            if (next.trim() !== "") setText(next.trim());
          }}
          onCancel={() => setEditing(false)}
        />
      ) : (
        <button
          type="button"
          className="ui-touch"
          style={plain}
          onClick={() => setEditing(true)}
        >
          {text}
        </button>
      )}
    </div>
  );
}`,en:`import { useState } from "react";
import { InlineField } from "./ui/inline-field";

const plain = {
  flex: 1,
  margin: 0,
  padding: 0,
  border: 0,
  background: "none",
  font: "inherit",
  textAlign: "start",
  overflowWrap: "anywhere",
  cursor: "text",
} as const;

export function Title() {
  const [text, setText] = useState("Planning the launch of the new service");
  const [editing, setEditing] = useState(false);
  return (
    <div
      style={{
        display: "flex",
        width: 420,
        fontSize: "var(--text-2xl)",
        lineHeight: "28px",
        fontWeight: 700,
      }}
    >
      {editing ? (
        <InlineField
          label="Meeting name"
          initial={text}
          singleLine
          selectAll
          onSave={(next) => {
            setEditing(false);
            if (next.trim() !== "") setText(next.trim());
          }}
          onCancel={() => setEditing(false)}
        />
      ) : (
        <button
          type="button"
          className="ui-touch"
          style={plain}
          onClick={() => setEditing(true)}
        >
          {text}
        </button>
      )}
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.click,note:e.clickNote,of:p}),(0,l.jsx)(r,{id:`wrapping`,code:{ja:`import { useState } from "react";
import { InlineField } from "./ui/inline-field";

const plain = {
  flex: 1,
  margin: 0,
  padding: 0,
  border: 0,
  background: "none",
  font: "inherit",
  textAlign: "start",
  overflowWrap: "anywhere",
  cursor: "text",
} as const;

export function Wrapping() {
  const [text, setText] = useState(
    "導入の時期と、開発チームとの役割分担を先方に確認する。既存の仕組みとの連携も合わせて聞く。",
  );
  const [editing, setEditing] = useState(false);
  return (
    <div style={{ display: "flex", width: 420, lineHeight: "24px" }}>
      {editing ? (
        <InlineField
          label="確認事項"
          initial={text}
          onSave={(next) => {
            setEditing(false);
            if (next.trim() !== "") setText(next.trim());
          }}
          onCancel={() => setEditing(false)}
        />
      ) : (
        <button
          type="button"
          className="ui-touch"
          style={plain}
          onClick={() => setEditing(true)}
        >
          {text}
        </button>
      )}
    </div>
  );
}`,zh:`import { useState } from "react";
import { InlineField } from "./ui/inline-field";

const plain = {
  flex: 1,
  margin: 0,
  padding: 0,
  border: 0,
  background: "none",
  font: "inherit",
  textAlign: "start",
  overflowWrap: "anywhere",
  cursor: "text",
} as const;

export function Wrapping() {
  const [text, setText] = useState(
    "向对方确认上线时间，以及与开发团队的分工，顺便问清如何与现有系统衔接。",
  );
  const [editing, setEditing] = useState(false);
  return (
    <div style={{ display: "flex", width: 420, lineHeight: "24px" }}>
      {editing ? (
        <InlineField
          label="确认事项"
          initial={text}
          onSave={(next) => {
            setEditing(false);
            if (next.trim() !== "") setText(next.trim());
          }}
          onCancel={() => setEditing(false)}
        />
      ) : (
        <button
          type="button"
          className="ui-touch"
          style={plain}
          onClick={() => setEditing(true)}
        >
          {text}
        </button>
      )}
    </div>
  );
}`,en:`import { useState } from "react";
import { InlineField } from "./ui/inline-field";

const plain = {
  flex: 1,
  margin: 0,
  padding: 0,
  border: 0,
  background: "none",
  font: "inherit",
  textAlign: "start",
  overflowWrap: "anywhere",
  cursor: "text",
} as const;

export function Wrapping() {
  const [text, setText] = useState(
    "Ask when they want to go live and how the work is split with the developers, and how it connects to what they already have.",
  );
  const [editing, setEditing] = useState(false);
  return (
    <div style={{ display: "flex", width: 420, lineHeight: "24px" }}>
      {editing ? (
        <InlineField
          label="To confirm"
          initial={text}
          onSave={(next) => {
            setEditing(false);
            if (next.trim() !== "") setText(next.trim());
          }}
          onCancel={() => setEditing(false)}
        />
      ) : (
        <button
          type="button"
          className="ui-touch"
          style={plain}
          onClick={() => setEditing(true)}
        >
          {text}
        </button>
      )}
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.wraps,of:m}),(0,l.jsx)(r,{id:`empty`,code:{ja:`import { InlineField } from "./ui/inline-field";

export function Empty() {
  return (
    <div style={{ display: "flex", width: 420, lineHeight: "24px" }}>
      <InlineField
        label="会議名"
        initial=""
        placeholder="会議名を入力"
        focusOnMount={false}
        saveOnBlur={false}
      />
    </div>
  );
}`,zh:`import { InlineField } from "./ui/inline-field";

export function Empty() {
  return (
    <div style={{ display: "flex", width: 420, lineHeight: "24px" }}>
      <InlineField
        label="会议名称"
        initial=""
        placeholder="输入会议名称"
        focusOnMount={false}
        saveOnBlur={false}
      />
    </div>
  );
}`,en:`import { InlineField } from "./ui/inline-field";

export function Empty() {
  return (
    <div style={{ display: "flex", width: 420, lineHeight: "24px" }}>
      <InlineField
        label="Meeting name"
        initial=""
        placeholder="Name the meeting"
        focusOnMount={false}
        saveOnBlur={false}
      />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.emptyTitle,of:h}),(0,l.jsx)(r,{id:`selection`,code:{ja:`import { InlineField } from "./ui/inline-field";

export function Selection() {
  return (
    <div style={{ display: "flex", width: 420, lineHeight: "24px" }}>
      <InlineField
        label="議題"
        initial="来期の体制と採用計画について話し合う"
        focusOnMount={false}
        saveOnBlur={false}
      />
    </div>
  );
}`,zh:`import { InlineField } from "./ui/inline-field";

export function Selection() {
  return (
    <div style={{ display: "flex", width: 420, lineHeight: "24px" }}>
      <InlineField
        label="议题"
        initial="讨论下一季度的分工与招聘计划"
        focusOnMount={false}
        saveOnBlur={false}
      />
    </div>
  );
}`,en:`import { InlineField } from "./ui/inline-field";

export function Selection() {
  return (
    <div style={{ display: "flex", width: 420, lineHeight: "24px" }}>
      <InlineField
        label="Topic"
        initial="Discuss next quarter’s team and hiring plan"
        focusOnMount={false}
        saveOnBlur={false}
      />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.selection,note:e.selectionNote,of:g})]})}export{_ as default,u as meta};