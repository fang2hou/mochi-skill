import{Gi as e,Qc as t,Zc as n,ci as r,dr as i,fc as a,fr as o,ui as s}from"./index-Bz7w2ZOD.js";import{t as c}from"./date-picker-BeEmjY4W.js";var l=t(n(),1),u=a(),d={title:{ja:`日付の選択`,zh:`日期选择`,en:`Date picker`},group:`time`,order:4},f=r({ja:{basic:`基本`,empty:`未入力`,kept:`消せない日付`,bounds:`選べる範囲`,keptNote:`clearable を外すと、日付を消すボタンがなくなります。`,boundsNote:`12月7日から25日までの日だけ選べます。`,langs:`言語`,langsNote:`書式も曜日もボタンの文字も、画面の言語に従います。`,disabled:`無効`,due:`期限`,scene:`期間を決める`,sceneNote:`終了日を開始日より前にはできません。`,start:`開始日`,end:`終了日`,open:`未定`},zh:{basic:`基本用法`,empty:`未填写`,kept:`不可清除`,bounds:`可选范围`,keptNote:`关掉 clearable 后，就没有清除日期的按钮。`,boundsNote:`只能选 12 月 7 日到 25 日。`,langs:`语言`,langsNote:`格式、星期和按钮文字都跟随界面语言。`,disabled:`禁用`,due:`截止日期`,scene:`选定一段日期`,sceneNote:`结束日不会早于开始日。`,start:`开始日期`,end:`结束日期`,open:`待定`},en:{basic:`Basic`,empty:`Empty`,kept:`Cannot be cleared`,bounds:`Within bounds`,keptNote:`Without clearable there is no button to take the date away.`,boundsNote:`Only 7 to 25 December can be chosen.`,langs:`Languages`,langsNote:`The format, the weekdays and the buttons follow the language of the page.`,disabled:`Disabled`,due:`Due date`,scene:`Setting a period`,sceneNote:`The end cannot come before the start.`,start:`Start date`,end:`End date`,open:`Not set`}});function p(){let e=s(f),[t,n]=(0,l.useState)(`2026-12-17`);return(0,u.jsx)(c,{label:e.due,value:t,onChange:n,style:{width:200}})}function m(){let e=s(f),[t,n]=(0,l.useState)(``);return(0,u.jsx)(c,{label:e.due,value:t,onChange:n,style:{width:200}})}function h(){let e=s(f),[t,n]=(0,l.useState)(`2026-12-17`);return(0,u.jsx)(c,{label:e.due,value:t,onChange:n,clearable:!1,style:{width:200}})}function g(){let e=s(f),[t,n]=(0,l.useState)(`2026-12-17`);return(0,u.jsx)(c,{label:e.due,value:t,onChange:n,min:`2026-12-07`,max:`2026-12-25`,style:{width:200}})}function _(){let e=s(f),[t,n]=(0,l.useState)(`2026-12-17`);return(0,u.jsx)(c,{label:e.due,value:t,onChange:n,disabled:!0,style:{width:200}})}var v={display:`flex`,flexWrap:`wrap`,gap:`var(--space-6)`},y={width:200};function b(){let[t,n]=(0,l.useState)(`2026-12-17`),[r,i]=(0,l.useState)(``);return(0,u.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-6)`},children:[(0,u.jsx)(e,{language:`ja`,children:(0,u.jsxs)(`div`,{lang:`ja`,style:v,children:[(0,u.jsx)(c,{label:`期限`,value:t,onChange:n,style:y}),(0,u.jsx)(c,{label:`期限`,value:r,onChange:i,style:y})]})}),(0,u.jsx)(e,{language:`zh`,children:(0,u.jsxs)(`div`,{lang:`zh`,style:v,children:[(0,u.jsx)(c,{label:`截止日期`,value:t,onChange:n,style:y}),(0,u.jsx)(c,{label:`截止日期`,value:r,onChange:i,style:y})]})}),(0,u.jsx)(e,{language:`ko`,children:(0,u.jsxs)(`div`,{lang:`ko`,style:v,children:[(0,u.jsx)(c,{label:`마감일`,value:t,onChange:n,style:y}),(0,u.jsx)(c,{label:`마감일`,value:r,onChange:i,style:y})]})}),(0,u.jsx)(e,{language:`en`,children:(0,u.jsxs)(`div`,{lang:`en`,style:v,children:[(0,u.jsx)(c,{label:`Due date`,value:t,onChange:n,style:y}),(0,u.jsx)(c,{label:`Due date`,value:r,onChange:i,style:y})]})})]})}var x={display:`flex`,flexDirection:`column`,gap:`var(--space-3)`,width:188};function S(){let e=s(f),[t,n]=(0,l.useState)(`2026-12-07`),[r,i]=(0,l.useState)(`2026-12-25`);return(0,u.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`var(--space-6)`},children:[(0,u.jsxs)(`div`,{style:x,children:[(0,u.jsx)(`span`,{className:`ui-label`,children:e.start}),(0,u.jsx)(c,{label:e.start,value:t,clearable:!1,onChange:e=>{n(e),r!==``&&e>r&&i(e)}})]}),(0,u.jsxs)(`div`,{style:x,children:[(0,u.jsx)(`span`,{className:`ui-label`,children:e.end}),(0,u.jsx)(c,{label:e.end,value:r,onChange:i,min:t,placeholder:e.open})]})]})}function C(){let e=s(f);return(0,u.jsxs)(o,{children:[(0,u.jsx)(i,{id:`basic`,code:{ja:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

export function Basic() {
  const [date, setDate] = useState("2026-12-17");
  return (
    <DatePicker
      label="期限"
      value={date}
      onChange={setDate}
      style={{ width: 200 }}
    />
  );
}`,zh:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

export function Basic() {
  const [date, setDate] = useState("2026-12-17");
  return (
    <DatePicker
      label="截止日期"
      value={date}
      onChange={setDate}
      style={{ width: 200 }}
    />
  );
}`,en:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

export function Basic() {
  const [date, setDate] = useState("2026-12-17");
  return (
    <DatePicker
      label="Due date"
      value={date}
      onChange={setDate}
      style={{ width: 200 }}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.basic,of:p}),(0,u.jsx)(i,{id:`empty`,code:{ja:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

export function Empty() {
  const [date, setDate] = useState("");
  return (
    <DatePicker
      label="期限"
      value={date}
      onChange={setDate}
      style={{ width: 200 }}
    />
  );
}`,zh:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

export function Empty() {
  const [date, setDate] = useState("");
  return (
    <DatePicker
      label="截止日期"
      value={date}
      onChange={setDate}
      style={{ width: 200 }}
    />
  );
}`,en:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

export function Empty() {
  const [date, setDate] = useState("");
  return (
    <DatePicker
      label="Due date"
      value={date}
      onChange={setDate}
      style={{ width: 200 }}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.empty,of:m}),(0,u.jsx)(i,{id:`kept`,code:{ja:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

export function Kept() {
  const [date, setDate] = useState("2026-12-17");
  return (
    <DatePicker
      label="期限"
      value={date}
      onChange={setDate}
      clearable={false}
      style={{ width: 200 }}
    />
  );
}`,zh:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

export function Kept() {
  const [date, setDate] = useState("2026-12-17");
  return (
    <DatePicker
      label="截止日期"
      value={date}
      onChange={setDate}
      clearable={false}
      style={{ width: 200 }}
    />
  );
}`,en:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

export function Kept() {
  const [date, setDate] = useState("2026-12-17");
  return (
    <DatePicker
      label="Due date"
      value={date}
      onChange={setDate}
      clearable={false}
      style={{ width: 200 }}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.kept,note:e.keptNote,of:h}),(0,u.jsx)(i,{id:`bounds`,code:{ja:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

export function Bounds() {
  const [date, setDate] = useState("2026-12-17");
  return (
    <DatePicker
      label="期限"
      value={date}
      onChange={setDate}
      min="2026-12-07"
      max="2026-12-25"
      style={{ width: 200 }}
    />
  );
}`,zh:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

export function Bounds() {
  const [date, setDate] = useState("2026-12-17");
  return (
    <DatePicker
      label="截止日期"
      value={date}
      onChange={setDate}
      min="2026-12-07"
      max="2026-12-25"
      style={{ width: 200 }}
    />
  );
}`,en:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

export function Bounds() {
  const [date, setDate] = useState("2026-12-17");
  return (
    <DatePicker
      label="Due date"
      value={date}
      onChange={setDate}
      min="2026-12-07"
      max="2026-12-25"
      style={{ width: 200 }}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.bounds,note:e.boundsNote,of:g}),(0,u.jsx)(i,{id:`disabled`,code:{ja:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

export function Disabled() {
  const [date, setDate] = useState("2026-12-17");
  return (
    <DatePicker
      label="期限"
      value={date}
      onChange={setDate}
      disabled
      style={{ width: 200 }}
    />
  );
}`,zh:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

export function Disabled() {
  const [date, setDate] = useState("2026-12-17");
  return (
    <DatePicker
      label="截止日期"
      value={date}
      onChange={setDate}
      disabled
      style={{ width: 200 }}
    />
  );
}`,en:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

export function Disabled() {
  const [date, setDate] = useState("2026-12-17");
  return (
    <DatePicker
      label="Due date"
      value={date}
      onChange={setDate}
      disabled
      style={{ width: 200 }}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.disabled,of:_}),(0,u.jsx)(i,{id:`languages`,code:{ja:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";
import { UiTextProvider } from "./ui/ui-text";

const row = {
  display: "flex",
  flexWrap: "wrap",
  gap: "var(--space-6)",
} as const;

const field = { width: 200 };

export function Languages() {
  const [date, setDate] = useState("2026-12-17");
  const [empty, setEmpty] = useState("");
  return (
    <div style={{ display: "grid", gap: "var(--space-6)" }}>
      <UiTextProvider language="ja">
        <div lang="ja" style={row}>
          <DatePicker
            label="期限"
            value={date}
            onChange={setDate}
            style={field}
          />
          <DatePicker
            label="期限"
            value={empty}
            onChange={setEmpty}
            style={field}
          />
        </div>
      </UiTextProvider>
      <UiTextProvider language="zh">
        <div lang="zh" style={row}>
          <DatePicker
            label="截止日期"
            value={date}
            onChange={setDate}
            style={field}
          />
          <DatePicker
            label="截止日期"
            value={empty}
            onChange={setEmpty}
            style={field}
          />
        </div>
      </UiTextProvider>
      <UiTextProvider language="ko">
        <div lang="ko" style={row}>
          <DatePicker
            label="마감일"
            value={date}
            onChange={setDate}
            style={field}
          />
          <DatePicker
            label="마감일"
            value={empty}
            onChange={setEmpty}
            style={field}
          />
        </div>
      </UiTextProvider>
      <UiTextProvider language="en">
        <div lang="en" style={row}>
          <DatePicker
            label="Due date"
            value={date}
            onChange={setDate}
            style={field}
          />
          <DatePicker
            label="Due date"
            value={empty}
            onChange={setEmpty}
            style={field}
          />
        </div>
      </UiTextProvider>
    </div>
  );
}`,zh:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";
import { UiTextProvider } from "./ui/ui-text";

const row = {
  display: "flex",
  flexWrap: "wrap",
  gap: "var(--space-6)",
} as const;

const field = { width: 200 };

export function Languages() {
  const [date, setDate] = useState("2026-12-17");
  const [empty, setEmpty] = useState("");
  return (
    <div style={{ display: "grid", gap: "var(--space-6)" }}>
      <UiTextProvider language="ja">
        <div lang="ja" style={row}>
          <DatePicker
            label="期限"
            value={date}
            onChange={setDate}
            style={field}
          />
          <DatePicker
            label="期限"
            value={empty}
            onChange={setEmpty}
            style={field}
          />
        </div>
      </UiTextProvider>
      <UiTextProvider language="zh">
        <div lang="zh" style={row}>
          <DatePicker
            label="截止日期"
            value={date}
            onChange={setDate}
            style={field}
          />
          <DatePicker
            label="截止日期"
            value={empty}
            onChange={setEmpty}
            style={field}
          />
        </div>
      </UiTextProvider>
      <UiTextProvider language="ko">
        <div lang="ko" style={row}>
          <DatePicker
            label="마감일"
            value={date}
            onChange={setDate}
            style={field}
          />
          <DatePicker
            label="마감일"
            value={empty}
            onChange={setEmpty}
            style={field}
          />
        </div>
      </UiTextProvider>
      <UiTextProvider language="en">
        <div lang="en" style={row}>
          <DatePicker
            label="Due date"
            value={date}
            onChange={setDate}
            style={field}
          />
          <DatePicker
            label="Due date"
            value={empty}
            onChange={setEmpty}
            style={field}
          />
        </div>
      </UiTextProvider>
    </div>
  );
}`,en:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";
import { UiTextProvider } from "./ui/ui-text";

const row = {
  display: "flex",
  flexWrap: "wrap",
  gap: "var(--space-6)",
} as const;

const field = { width: 200 };

export function Languages() {
  const [date, setDate] = useState("2026-12-17");
  const [empty, setEmpty] = useState("");
  return (
    <div style={{ display: "grid", gap: "var(--space-6)" }}>
      <UiTextProvider language="ja">
        <div lang="ja" style={row}>
          <DatePicker
            label="期限"
            value={date}
            onChange={setDate}
            style={field}
          />
          <DatePicker
            label="期限"
            value={empty}
            onChange={setEmpty}
            style={field}
          />
        </div>
      </UiTextProvider>
      <UiTextProvider language="zh">
        <div lang="zh" style={row}>
          <DatePicker
            label="截止日期"
            value={date}
            onChange={setDate}
            style={field}
          />
          <DatePicker
            label="截止日期"
            value={empty}
            onChange={setEmpty}
            style={field}
          />
        </div>
      </UiTextProvider>
      <UiTextProvider language="ko">
        <div lang="ko" style={row}>
          <DatePicker
            label="마감일"
            value={date}
            onChange={setDate}
            style={field}
          />
          <DatePicker
            label="마감일"
            value={empty}
            onChange={setEmpty}
            style={field}
          />
        </div>
      </UiTextProvider>
      <UiTextProvider language="en">
        <div lang="en" style={row}>
          <DatePicker
            label="Due date"
            value={date}
            onChange={setDate}
            style={field}
          />
          <DatePicker
            label="Due date"
            value={empty}
            onChange={setEmpty}
            style={field}
          />
        </div>
      </UiTextProvider>
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.langs,note:e.langsNote,of:b}),(0,u.jsx)(i,{id:`period`,code:{ja:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-3)",
  width: 188,
} as const;

export function Period() {
  const [start, setStart] = useState("2026-12-07");
  const [end, setEnd] = useState("2026-12-25");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-6)" }}>
      <div style={column}>
        <span className="ui-label">開始日</span>
        <DatePicker
          label="開始日"
          value={start}
          clearable={false}
          onChange={(next) => {
            setStart(next);
            if (end !== "" && next > end) setEnd(next);
          }}
        />
      </div>
      <div style={column}>
        <span className="ui-label">終了日</span>
        <DatePicker
          label="終了日"
          value={end}
          onChange={setEnd}
          min={start}
          placeholder="未定"
        />
      </div>
    </div>
  );
}`,zh:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-3)",
  width: 188,
} as const;

export function Period() {
  const [start, setStart] = useState("2026-12-07");
  const [end, setEnd] = useState("2026-12-25");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-6)" }}>
      <div style={column}>
        <span className="ui-label">开始日期</span>
        <DatePicker
          label="开始日期"
          value={start}
          clearable={false}
          onChange={(next) => {
            setStart(next);
            if (end !== "" && next > end) setEnd(next);
          }}
        />
      </div>
      <div style={column}>
        <span className="ui-label">结束日期</span>
        <DatePicker
          label="结束日期"
          value={end}
          onChange={setEnd}
          min={start}
          placeholder="待定"
        />
      </div>
    </div>
  );
}`,en:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-3)",
  width: 188,
} as const;

export function Period() {
  const [start, setStart] = useState("2026-12-07");
  const [end, setEnd] = useState("2026-12-25");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-6)" }}>
      <div style={column}>
        <span className="ui-label">Start date</span>
        <DatePicker
          label="Start date"
          value={start}
          clearable={false}
          onChange={(next) => {
            setStart(next);
            if (end !== "" && next > end) setEnd(next);
          }}
        />
      </div>
      <div style={column}>
        <span className="ui-label">End date</span>
        <DatePicker
          label="End date"
          value={end}
          onChange={setEnd}
          min={start}
          placeholder="Not set"
        />
      </div>
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.scene,note:e.sceneNote,of:S})]})}export{C as default,d as meta};