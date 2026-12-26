import{Ft as e,Gi as t,Ji as n,Mt as r,O as i,P as a,Pi as o,Qc as s,T as c,Yi as l,Zc as u,ci as d,dr as f,fc as p,fr as m,j as h,pc as g,qi as _,ui as v,zt as y}from"./index-C4WDyg1P.js";import{t as b}from"./calendar-DbK3TRUM.js";var x=s(u(),1),S=1440,C=720;function w(e){let t=new Date(e);return new Date(t.getFullYear(),t.getMonth(),t.getDate())}function T(e,t){return new Date(e.getFullYear(),e.getMonth(),e.getDate(),0,t).getTime()}function E(e){let t=new Date(e);return t.getHours()*60+t.getMinutes()}function D(e,t){return e.includes(t)?e:[...e,t].toSorted((e,t)=>e-t)}function O(e){let t=w(e);return D(Array.from({length:S/15},(e,n)=>T(t,n*15)),e)}function k(e){let t=w(e.start),n=Math.floor(E(e.start)/15+1)*15,r=E(e.start)+C,i=[];for(let e=n;e<=r;e+=15)i.push(T(t,e));return D(i.filter(t=>t>e.start),e.end)}function A(e,t){return{start:t,end:t+(e.end-e.start)}}function j(e,t){return t>e.start?{start:e.start,end:t}:void 0}var M=4;function N(e,t,n){let r=n-1;switch(e){case`ArrowDown`:return Math.min(r,t+1);case`ArrowUp`:return Math.max(0,t-1);case`PageDown`:return Math.min(r,t+M);case`PageUp`:return Math.max(0,t-M);case`Home`:return 0;case`End`:return r;default:return}}var P=p();function F({range:t,unset:i=!1,onChange:a,startLabel:o,endLabel:s,locale:c,className:u,...d}){let f=_(c),p=n({ja:{start:`開始`,end:`終了`,startTime:`開始時刻`,endTime:`終了時刻`,comma:`、`},zh:{start:`开始`,end:`结束`,startTime:`开始时间`,endTime:`结束时间`,comma:`，`},"zh-Hant":{start:`開始`,end:`結束`,startTime:`開始時間`,endTime:`結束時間`,comma:`，`},ko:{start:`시작`,end:`종료`,startTime:`시작 시간`,endTime:`종료 시간`,comma:`, `},en:{start:`Start`,end:`End`,startTime:`Start time`,endTime:`End time`,comma:`, `}},{start:o,end:s,startTime:o,endTime:s},f),m=O(t.start).map(e=>({value:e,label:r(e,f),spoken:y(e,f)})),h=k(t).map(n=>{let i=e(n-t.start,f);return{value:n,label:r(n,f),detail:i,spoken:`${y(n,f)}${p.comma}${i}`}});return(0,P.jsxs)(`div`,{lang:c,...d,className:g(`ui-time-range ui-chrome`,u),"data-long-units":!l(f)||void 0,children:[(0,P.jsx)(I,{name:p.start,label:p.startTime,className:`ui-time-column--start`,slots:m,selected:i?void 0:t.start,anchor:t.start,onSelect:e=>a(A(t,e))}),(0,P.jsx)(I,{name:p.end,label:p.endTime,className:`ui-time-column--end`,slots:h,selected:i?void 0:t.end,anchor:t.end,onSelect:e=>{let n=j(t,e);n!==void 0&&a(n)}})]})}function I({name:e,label:t,className:n,slots:r,selected:i,anchor:a,onSelect:s}){let c=(0,x.useRef)(null),l=(0,x.useRef)(!1),u=Math.max(0,r.findIndex(e=>e.value===a)),[d,f]=(0,x.useState)(u),[p,m]=(0,x.useState)(a);a!==p&&(m(a),f(u));let h=Math.min(d,r.length-1);return(0,x.useLayoutEffect)(()=>{let e=c.current,t=L(e,u);e!==null&&t!==null&&(R(e,t,l.current?`nearest`:`center`),l.current=!0)},[u]),(0,P.jsxs)(`div`,{className:g(`ui-time-column`,n),children:[(0,P.jsx)(`span`,{className:`ui-time-column__name`,"aria-hidden":!0,children:e}),(0,P.jsx)(o,{className:`ui-time-column__scroll`,viewportRef:c,viewportClassName:`ui-time-column__list`,viewportProps:{role:`listbox`,"aria-label":t,onKeyDown:e=>{let t=r[h];if((e.key===`Enter`||e.key===` `)&&t!==void 0){e.preventDefault(),s(t.value);return}let n=N(e.key,h,r.length);if(n===void 0)return;e.preventDefault(),f(n);let i=c.current,a=L(i,n);i!==null&&a!==null&&(a.focus({preventScroll:!0}),R(i,a,`nearest`))}},children:r.map((e,t)=>(0,P.jsxs)(`div`,{role:`option`,"data-index":t,"aria-label":e.spoken,"aria-selected":e.value===i,tabIndex:t===h?0:-1,className:`ui-time-column__slot ui-hover-fade ui-tabular ui-touch`,onClick:()=>{f(t),s(e.value)},onFocus:()=>f(t),children:[(0,P.jsx)(`span`,{children:e.label}),e.detail!==void 0&&(0,P.jsx)(`span`,{className:`ui-time-column__detail`,children:e.detail})]},e.value))})]})}function L(e,t){return e?.querySelector(`[data-index="${t}"]`)??null}function R(e,t,n){let r=t.offsetTop,i=r+t.offsetHeight;n===`center`?e.scrollTop=r-(e.clientHeight-t.offsetHeight)/2:r<e.scrollTop?e.scrollTop=r:i>e.scrollTop+e.clientHeight&&(e.scrollTop=i-e.clientHeight)}var z={title:{ja:`時間帯の選択`,zh:`时间段选择`,en:`Time range picker`},group:`time`,order:5},B=d({ja:{basic:`基本`,lang:`ja`,langs:`言語`,langsNote:`開始を変えると、終了も同じ長さのまま動きます。PageUp と PageDown で一時間ずつ進みます。`,unset:`まだ決まっていない`,unsetNote:`開く位置だけが決まり、何も選ばれていません。`,scene:`会議の日時`,sceneNote:`日付と時間帯を一つの面で決めます。`},zh:{basic:`基本用法`,lang:`zh`,langs:`语言`,langsNote:`改变开始时间，结束时间会跟着移动。PageUp 与 PageDown 一次移动一小时。`,unset:`未设定`,unsetNote:`只决定打开的位置，不选中任何一项。`,scene:`会议的日期与时间`,sceneNote:`在同一个面板里选定日期与时间段。`},en:{basic:`Basic`,lang:`en`,langs:`Languages`,langsNote:`Change the start and the end moves along. PageUp and PageDown go by an hour.`,unset:`Not set yet`,unsetNote:`It only decides where the columns open; nothing is chosen.`,scene:`Date and time of a meeting`,sceneNote:`One panel for the day and the hours.`}});function V(){let[e,t]=(0,x.useState)({start:new Date(2026,11,17,10,0).getTime(),end:new Date(2026,11,17,11,30).getTime()});return(0,P.jsx)(F,{range:e,onChange:t,style:{height:280}})}function H(){let[e,t]=(0,x.useState)();return(0,P.jsx)(F,{range:e??{start:new Date(2026,11,17,10,0).getTime(),end:new Date(2026,11,17,11,30).getTime()},unset:e===void 0,onChange:t,style:{height:280}})}function U(){let[e,n]=(0,x.useState)({start:new Date(2026,11,17,10,0).getTime(),end:new Date(2026,11,17,11,30).getTime()});return(0,P.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,justifyContent:`center`,gap:`var(--space-12)`},children:[(0,P.jsx)(t,{language:`ja`,children:(0,P.jsx)(F,{range:e,onChange:n,lang:`ja`,style:{height:280}})}),(0,P.jsx)(t,{language:`zh`,children:(0,P.jsx)(F,{range:e,onChange:n,lang:`zh`,style:{height:280}})}),(0,P.jsx)(t,{language:`ko`,children:(0,P.jsx)(F,{range:e,onChange:n,lang:`ko`,style:{height:280}})}),(0,P.jsx)(t,{language:`en`,children:(0,P.jsx)(F,{range:e,onChange:n,lang:`en`,style:{height:280}})})]})}function W(){let t=v(B),[n,o]=(0,x.useState)({start:new Date(2026,11,17,10,0).getTime(),end:new Date(2026,11,17,11,30).getTime()});return(0,P.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-6)`},children:[(0,P.jsxs)(`header`,{style:{display:`flex`,alignItems:`baseline`,gap:`var(--space-6)`},children:[(0,P.jsx)(c,{at:n.start}),(0,P.jsxs)(`span`,{className:`ui-tabular`,children:[r(n.start),`〜`,r(n.end)]}),(0,P.jsx)(`span`,{className:`ui-tabular`,style:{color:`var(--color-text-3)`,fontSize:`var(--text-sm)`},children:e(n.end-n.start,t.lang)})]}),(0,P.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,justifyContent:`center`,gap:`var(--space-8)`,padding:`var(--space-4)`,border:`1px solid var(--color-border)`,borderRadius:`var(--surface-radius-control)`,cornerShape:`squircle`},children:[(0,P.jsx)(b,{value:h(i(new Date(n.start))),onChange:e=>{let t=a(e);if(t===void 0)return;let r=new Date(n.start),i=new Date(t.year,t.month,t.day,r.getHours(),r.getMinutes()).getTime();o(A(n,i))},clearable:!1,style:{width:252,padding:0}}),(0,P.jsx)(F,{range:n,onChange:o,style:{height:280}})]})]})}function G(){let e=v(B);return(0,P.jsxs)(m,{children:[(0,P.jsx)(f,{id:`basic`,code:{ja:`import { useState } from "react";
import { TimeRangePicker } from "./ui/time-range-picker";

export function Basic() {
  const [range, setRange] = useState({
    start: new Date(2026, 11, 17, 10, 0).getTime(),
    end: new Date(2026, 11, 17, 11, 30).getTime(),
  });
  return (
    <TimeRangePicker
      range={range}
      onChange={setRange}
      style={{ height: 280 }}
    />
  );
}`,zh:`import { useState } from "react";
import { TimeRangePicker } from "./ui/time-range-picker";

export function Basic() {
  const [range, setRange] = useState({
    start: new Date(2026, 11, 17, 10, 0).getTime(),
    end: new Date(2026, 11, 17, 11, 30).getTime(),
  });
  return (
    <TimeRangePicker
      range={range}
      onChange={setRange}
      style={{ height: 280 }}
    />
  );
}`,en:`import { useState } from "react";
import { TimeRangePicker } from "./ui/time-range-picker";

export function Basic() {
  const [range, setRange] = useState({
    start: new Date(2026, 11, 17, 10, 0).getTime(),
    end: new Date(2026, 11, 17, 11, 30).getTime(),
  });
  return (
    <TimeRangePicker
      range={range}
      onChange={setRange}
      style={{ height: 280 }}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.basic,note:e.langsNote,of:V}),(0,P.jsx)(f,{id:`unset`,code:{ja:`import { useState } from "react";
import { TimeRangePicker } from "./ui/time-range-picker";
import { type TimeRange } from "./ui/time-slots";

export function Unset() {
  const [range, setRange] = useState<TimeRange>();
  return (
    <TimeRangePicker
      range={
        range ?? {
          start: new Date(2026, 11, 17, 10, 0).getTime(),
          end: new Date(2026, 11, 17, 11, 30).getTime(),
        }
      }
      unset={range === undefined}
      onChange={setRange}
      style={{ height: 280 }}
    />
  );
}`,zh:`import { useState } from "react";
import { TimeRangePicker } from "./ui/time-range-picker";
import { type TimeRange } from "./ui/time-slots";

export function Unset() {
  const [range, setRange] = useState<TimeRange>();
  return (
    <TimeRangePicker
      range={
        range ?? {
          start: new Date(2026, 11, 17, 10, 0).getTime(),
          end: new Date(2026, 11, 17, 11, 30).getTime(),
        }
      }
      unset={range === undefined}
      onChange={setRange}
      style={{ height: 280 }}
    />
  );
}`,en:`import { useState } from "react";
import { TimeRangePicker } from "./ui/time-range-picker";
import { type TimeRange } from "./ui/time-slots";

export function Unset() {
  const [range, setRange] = useState<TimeRange>();
  return (
    <TimeRangePicker
      range={
        range ?? {
          start: new Date(2026, 11, 17, 10, 0).getTime(),
          end: new Date(2026, 11, 17, 11, 30).getTime(),
        }
      }
      unset={range === undefined}
      onChange={setRange}
      style={{ height: 280 }}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.unset,note:e.unsetNote,of:H}),(0,P.jsx)(f,{id:`languages`,code:{ja:`import { useState } from "react";
import { TimeRangePicker } from "./ui/time-range-picker";
import { UiTextProvider } from "./ui/ui-text";

export function Languages() {
  const [range, setRange] = useState({
    start: new Date(2026, 11, 17, 10, 0).getTime(),
    end: new Date(2026, 11, 17, 11, 30).getTime(),
  });
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "var(--space-12)",
      }}
    >
      <UiTextProvider language="ja">
        <TimeRangePicker
          range={range}
          onChange={setRange}
          lang="ja"
          style={{ height: 280 }}
        />
      </UiTextProvider>
      <UiTextProvider language="zh">
        <TimeRangePicker
          range={range}
          onChange={setRange}
          lang="zh"
          style={{ height: 280 }}
        />
      </UiTextProvider>
      <UiTextProvider language="ko">
        <TimeRangePicker
          range={range}
          onChange={setRange}
          lang="ko"
          style={{ height: 280 }}
        />
      </UiTextProvider>
      <UiTextProvider language="en">
        <TimeRangePicker
          range={range}
          onChange={setRange}
          lang="en"
          style={{ height: 280 }}
        />
      </UiTextProvider>
    </div>
  );
}`,zh:`import { useState } from "react";
import { TimeRangePicker } from "./ui/time-range-picker";
import { UiTextProvider } from "./ui/ui-text";

export function Languages() {
  const [range, setRange] = useState({
    start: new Date(2026, 11, 17, 10, 0).getTime(),
    end: new Date(2026, 11, 17, 11, 30).getTime(),
  });
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "var(--space-12)",
      }}
    >
      <UiTextProvider language="ja">
        <TimeRangePicker
          range={range}
          onChange={setRange}
          lang="ja"
          style={{ height: 280 }}
        />
      </UiTextProvider>
      <UiTextProvider language="zh">
        <TimeRangePicker
          range={range}
          onChange={setRange}
          lang="zh"
          style={{ height: 280 }}
        />
      </UiTextProvider>
      <UiTextProvider language="ko">
        <TimeRangePicker
          range={range}
          onChange={setRange}
          lang="ko"
          style={{ height: 280 }}
        />
      </UiTextProvider>
      <UiTextProvider language="en">
        <TimeRangePicker
          range={range}
          onChange={setRange}
          lang="en"
          style={{ height: 280 }}
        />
      </UiTextProvider>
    </div>
  );
}`,en:`import { useState } from "react";
import { TimeRangePicker } from "./ui/time-range-picker";
import { UiTextProvider } from "./ui/ui-text";

export function Languages() {
  const [range, setRange] = useState({
    start: new Date(2026, 11, 17, 10, 0).getTime(),
    end: new Date(2026, 11, 17, 11, 30).getTime(),
  });
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "var(--space-12)",
      }}
    >
      <UiTextProvider language="ja">
        <TimeRangePicker
          range={range}
          onChange={setRange}
          lang="ja"
          style={{ height: 280 }}
        />
      </UiTextProvider>
      <UiTextProvider language="zh">
        <TimeRangePicker
          range={range}
          onChange={setRange}
          lang="zh"
          style={{ height: 280 }}
        />
      </UiTextProvider>
      <UiTextProvider language="ko">
        <TimeRangePicker
          range={range}
          onChange={setRange}
          lang="ko"
          style={{ height: 280 }}
        />
      </UiTextProvider>
      <UiTextProvider language="en">
        <TimeRangePicker
          range={range}
          onChange={setRange}
          lang="en"
          style={{ height: 280 }}
        />
      </UiTextProvider>
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.langs,of:U}),(0,P.jsx)(f,{id:`day-and-time`,code:{ja:`import { useState } from "react";
import { Calendar } from "./ui/calendar";
import { dayOf, isoOf, parseIso } from "./ui/calendar-days";
import { DayLabel } from "./ui/day-label";
import { formatClock, formatDuration } from "./ui/time-format";
import { TimeRangePicker } from "./ui/time-range-picker";
import { withStart } from "./ui/time-slots";

export function DayAndTime() {
  const [schedule, setSchedule] = useState({
    start: new Date(2026, 11, 17, 10, 0).getTime(),
    end: new Date(2026, 11, 17, 11, 30).getTime(),
  });
  const pickDay = (iso: string) => {
    const day = parseIso(iso);
    if (day === undefined) return;
    const clock = new Date(schedule.start);
    const start = new Date(
      day.year,
      day.month,
      day.day,
      clock.getHours(),
      clock.getMinutes(),
    ).getTime();
    setSchedule(withStart(schedule, start));
  };
  return (
    <div style={{ display: "grid", gap: "var(--space-6)" }}>
      <header
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: "var(--space-6)",
        }}
      >
        <DayLabel at={schedule.start} />
        <span className="ui-tabular">
          {formatClock(schedule.start)}〜{formatClock(schedule.end)}
        </span>
        <span
          className="ui-tabular"
          style={{ color: "var(--color-text-3)", fontSize: "var(--text-sm)" }}
        >
          {formatDuration(schedule.end - schedule.start, "ja")}
        </span>
      </header>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "var(--space-8)",
          padding: "var(--space-4)",
          border: "1px solid var(--color-border)",
          borderRadius: "var(--surface-radius-control)",
          cornerShape: "squircle",
        }}
      >
        <Calendar
          value={isoOf(dayOf(new Date(schedule.start)))}
          onChange={pickDay}
          clearable={false}
          style={{ width: 252, padding: 0 }}
        />
        <TimeRangePicker
          range={schedule}
          onChange={setSchedule}
          style={{ height: 280 }}
        />
      </div>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Calendar } from "./ui/calendar";
import { dayOf, isoOf, parseIso } from "./ui/calendar-days";
import { DayLabel } from "./ui/day-label";
import { formatClock, formatDuration } from "./ui/time-format";
import { TimeRangePicker } from "./ui/time-range-picker";
import { withStart } from "./ui/time-slots";

export function DayAndTime() {
  const [schedule, setSchedule] = useState({
    start: new Date(2026, 11, 17, 10, 0).getTime(),
    end: new Date(2026, 11, 17, 11, 30).getTime(),
  });
  const pickDay = (iso: string) => {
    const day = parseIso(iso);
    if (day === undefined) return;
    const clock = new Date(schedule.start);
    const start = new Date(
      day.year,
      day.month,
      day.day,
      clock.getHours(),
      clock.getMinutes(),
    ).getTime();
    setSchedule(withStart(schedule, start));
  };
  return (
    <div style={{ display: "grid", gap: "var(--space-6)" }}>
      <header
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: "var(--space-6)",
        }}
      >
        <DayLabel at={schedule.start} />
        <span className="ui-tabular">
          {formatClock(schedule.start)}〜{formatClock(schedule.end)}
        </span>
        <span
          className="ui-tabular"
          style={{ color: "var(--color-text-3)", fontSize: "var(--text-sm)" }}
        >
          {formatDuration(schedule.end - schedule.start, "zh")}
        </span>
      </header>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "var(--space-8)",
          padding: "var(--space-4)",
          border: "1px solid var(--color-border)",
          borderRadius: "var(--surface-radius-control)",
          cornerShape: "squircle",
        }}
      >
        <Calendar
          value={isoOf(dayOf(new Date(schedule.start)))}
          onChange={pickDay}
          clearable={false}
          style={{ width: 252, padding: 0 }}
        />
        <TimeRangePicker
          range={schedule}
          onChange={setSchedule}
          style={{ height: 280 }}
        />
      </div>
    </div>
  );
}`,en:`import { useState } from "react";
import { Calendar } from "./ui/calendar";
import { dayOf, isoOf, parseIso } from "./ui/calendar-days";
import { DayLabel } from "./ui/day-label";
import { formatClock, formatDuration } from "./ui/time-format";
import { TimeRangePicker } from "./ui/time-range-picker";
import { withStart } from "./ui/time-slots";

export function DayAndTime() {
  const [schedule, setSchedule] = useState({
    start: new Date(2026, 11, 17, 10, 0).getTime(),
    end: new Date(2026, 11, 17, 11, 30).getTime(),
  });
  const pickDay = (iso: string) => {
    const day = parseIso(iso);
    if (day === undefined) return;
    const clock = new Date(schedule.start);
    const start = new Date(
      day.year,
      day.month,
      day.day,
      clock.getHours(),
      clock.getMinutes(),
    ).getTime();
    setSchedule(withStart(schedule, start));
  };
  return (
    <div style={{ display: "grid", gap: "var(--space-6)" }}>
      <header
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: "var(--space-6)",
        }}
      >
        <DayLabel at={schedule.start} />
        <span className="ui-tabular">
          {formatClock(schedule.start)}〜{formatClock(schedule.end)}
        </span>
        <span
          className="ui-tabular"
          style={{ color: "var(--color-text-3)", fontSize: "var(--text-sm)" }}
        >
          {formatDuration(schedule.end - schedule.start, "en")}
        </span>
      </header>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "var(--space-8)",
          padding: "var(--space-4)",
          border: "1px solid var(--color-border)",
          borderRadius: "var(--surface-radius-control)",
          cornerShape: "squircle",
        }}
      >
        <Calendar
          value={isoOf(dayOf(new Date(schedule.start)))}
          onChange={pickDay}
          clearable={false}
          style={{ width: 252, padding: 0 }}
        />
        <TimeRangePicker
          range={schedule}
          onChange={setSchedule}
          style={{ height: 280 }}
        />
      </div>
    </div>
  );
}`},needs:{parts:[`calendar`,`calendar-days`,`day-label`],packages:[]},title:e.scene,note:e.sceneNote,of:W})]})}export{G as default,z as meta};