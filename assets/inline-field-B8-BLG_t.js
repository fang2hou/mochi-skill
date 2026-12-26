import{Gc as e,Kc as t,ci as n,mr as r,oi as i,pr as a,uc as o}from"./index-DxttYhgb.js";import{t as s}from"./inline-field-BTpuCs91.js";var c=t(e(),1),l=o(),u={title:{ja:`その場で編集`,zh:`就地编辑`,en:`Inline field`},group:`inputs`,order:4},d=i({ja:{click:`クリックしてそのまま編集`,clickNote:`文字の位置は動きません。Enter か欄外のクリックで保存し、Esc で取り消します。`,title:`タイトル`,wraps:`折り返す文`,name:`会議名`,kickoff:`新サービスの導入に向けた打ち合わせ`,point:`確認事項`,question:`導入の時期と、開発チームとの役割分担を先方に確認する。既存の仕組みとの連携も合わせて聞く。`,selection:`選択範囲`,selectionNote:`選択した文字の背景も角が丸く、部品が自分で描きます。`,agenda:`議題`,plans:`来期の体制と採用計画について話し合う`},zh:{click:`点一下就能改`,clickNote:`文字不移动；按 Enter 或点击别处保存，按 Esc 放弃。`,title:`标题`,wraps:`会换行`,name:`会议名称`,kickoff:`新服务上线准备会`,point:`确认事项`,question:`向对方确认上线时间，以及与开发团队的分工，顺便问清如何与现有系统衔接。`,selection:`选区`,selectionNote:`选中的底色也是圆角，由组件自己绘制。`,agenda:`议题`,plans:`讨论下一季度的分工与招聘计划`},en:{click:`Click and edit`,clickNote:`The text stays where it is. Enter or leaving saves, Esc gives up.`,title:`Title`,wraps:`Wrapping text`,name:`Meeting name`,kickoff:`Planning the launch of the new service`,point:`To confirm`,question:`Ask when they want to go live and how the work is split with the developers, and how it connects to what they already have.`,selection:`Selection`,selectionNote:`The highlight has rounded corners too; the component draws it.`,agenda:`Topic`,plans:`Discuss next quarter’s team and hiring plan`}});function f({name:e,start:t,className:n,singleLine:r,selectAll:i}){let[a,o]=(0,c.useState)(t),[u,d]=(0,c.useState)(!1);return(0,l.jsx)(`div`,{className:`pv-inline ${n??``}`,children:u?(0,l.jsx)(s,{label:e,initial:a,singleLine:r,selectAll:i,onSave:e=>{d(!1),e.trim()!==``&&o(e.trim())},onCancel:()=>d(!1)}):(0,l.jsx)(`button`,{type:`button`,className:`pv-inline__text ui-hover-fade ui-touch`,onClick:()=>d(!0),children:a})})}function p(){let e=n(d);return(0,l.jsxs)(l.Fragment,{children:[(0,l.jsxs)(r,{title:e.click,note:e.clickNote,code:{ja:`import { useState } from "react";
import { InlineField } from "./ui/inline-field";

interface EditableProps {
  readonly name: string;
  readonly start: string;
  readonly className?: string;
  readonly singleLine?: boolean;
  readonly selectAll?: boolean;
}

function Editable({
  name,
  start,
  className,
  singleLine,
  selectAll,
}: EditableProps) {
  const [text, setText] = useState(start);
  const [editing, setEditing] = useState(false);
  return (
    <div className={\`pv-inline \${className ?? ""}\`}>
      {editing ? (
        <InlineField
          label={name}
          initial={text}
          singleLine={singleLine}
          selectAll={selectAll}
          onSave={(next) => {
            setEditing(false);
            if (next.trim() !== "") setText(next.trim());
          }}
          onCancel={() => setEditing(false)}
        />
      ) : (
        <button
          type="button"
          onClick={() => setEditing(true)}
        >
          {text}
        </button>
      )}
    </div>
  );
}

<Editable
  name="会議名"
  start="新サービスの導入に向けた打ち合わせ"
  singleLine
  selectAll
/>

<Editable
  name="確認事項"
  start="導入の時期と、開発チームとの役割分担を先方に確認する。既存の仕組みとの連携も合わせて聞く。"
/>`,zh:`import { useState } from "react";
import { InlineField } from "./ui/inline-field";

interface EditableProps {
  readonly name: string;
  readonly start: string;
  readonly className?: string;
  readonly singleLine?: boolean;
  readonly selectAll?: boolean;
}

function Editable({
  name,
  start,
  className,
  singleLine,
  selectAll,
}: EditableProps) {
  const [text, setText] = useState(start);
  const [editing, setEditing] = useState(false);
  return (
    <div className={\`pv-inline \${className ?? ""}\`}>
      {editing ? (
        <InlineField
          label={name}
          initial={text}
          singleLine={singleLine}
          selectAll={selectAll}
          onSave={(next) => {
            setEditing(false);
            if (next.trim() !== "") setText(next.trim());
          }}
          onCancel={() => setEditing(false)}
        />
      ) : (
        <button
          type="button"
          onClick={() => setEditing(true)}
        >
          {text}
        </button>
      )}
    </div>
  );
}

<Editable
  name="会议名称"
  start="新服务上线准备会"
  singleLine
  selectAll
/>

<Editable
  name="确认事项"
  start="向对方确认上线时间，以及与开发团队的分工，顺便问清如何与现有系统衔接。"
/>`,en:`import { useState } from "react";
import { InlineField } from "./ui/inline-field";

interface EditableProps {
  readonly name: string;
  readonly start: string;
  readonly className?: string;
  readonly singleLine?: boolean;
  readonly selectAll?: boolean;
}

function Editable({
  name,
  start,
  className,
  singleLine,
  selectAll,
}: EditableProps) {
  const [text, setText] = useState(start);
  const [editing, setEditing] = useState(false);
  return (
    <div className={\`pv-inline \${className ?? ""}\`}>
      {editing ? (
        <InlineField
          label={name}
          initial={text}
          singleLine={singleLine}
          selectAll={selectAll}
          onSave={(next) => {
            setEditing(false);
            if (next.trim() !== "") setText(next.trim());
          }}
          onCancel={() => setEditing(false)}
        />
      ) : (
        <button
          type="button"
          onClick={() => setEditing(true)}
        >
          {text}
        </button>
      )}
    </div>
  );
}

<Editable
  name="Meeting name"
  start="Planning the launch of the new service"
  singleLine
  selectAll
/>

<Editable
  name="To confirm"
  start="Ask when they want to go live and how the work is split with the developers, and how it connects to what they already have."
/>`},children:[(0,l.jsx)(a,{label:e.title,children:(0,l.jsx)(f,{name:e.name,start:e.kickoff,className:`pv-inline--title`,singleLine:!0,selectAll:!0})}),(0,l.jsx)(a,{label:e.wraps,children:(0,l.jsx)(f,{name:e.point,start:e.question,className:`pv-inline--item`})})]}),(0,l.jsx)(r,{title:e.selection,note:e.selectionNote,code:{ja:`import { InlineField } from "./ui/inline-field";

<div>
  <InlineField
    label="議題"
    initial="来期の体制と採用計画について話し合う"
    focusOnMount={false}
    saveOnBlur={false}
  />
</div>`,zh:`import { InlineField } from "./ui/inline-field";

<div>
  <InlineField
    label="议题"
    initial="讨论下一季度的分工与招聘计划"
    focusOnMount={false}
    saveOnBlur={false}
  />
</div>`,en:`import { InlineField } from "./ui/inline-field";

<div>
  <InlineField
    label="Topic"
    initial="Discuss next quarter’s team and hiring plan"
    focusOnMount={false}
    saveOnBlur={false}
  />
</div>`},children:(0,l.jsx)(`div`,{className:`pv-inline pv-inline--item`,children:(0,l.jsx)(s,{label:e.agenda,initial:e.plans,focusOnMount:!1,saveOnBlur:!1})})})]})}export{p as default,u as meta};