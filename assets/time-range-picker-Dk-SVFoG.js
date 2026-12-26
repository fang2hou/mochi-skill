import{Ft as e,Gc as t,Gi as n,Kc as r,Ki as i,Mi as a,Mt as o,O as s,P as c,T as l,Ui as u,ci as d,dc as f,gr as p,j as m,mr as h,oi as g,qi as _,si as v,uc as y,zt as b}from"./index-DxttYhgb.js";import{t as x}from"./calendar-Cidcrbbd.js";import{t as S}from"./separator-C_1l-XyI.js";var C=r(t(),1),w=1440,T=720;function E(e){let t=new Date(e);return new Date(t.getFullYear(),t.getMonth(),t.getDate())}function D(e,t){return new Date(e.getFullYear(),e.getMonth(),e.getDate(),0,t).getTime()}function O(e){let t=new Date(e);return t.getHours()*60+t.getMinutes()}function k(e,t){return e.includes(t)?e:[...e,t].toSorted((e,t)=>e-t)}function A(e){let t=E(e);return k(Array.from({length:w/15},(e,n)=>D(t,n*15)),e)}function j(e){let t=E(e.start),n=Math.floor(O(e.start)/15+1)*15,r=O(e.start)+T,i=[];for(let e=n;e<=r;e+=15)i.push(D(t,e));return k(i.filter(t=>t>e.start),e.end)}function M(e,t){return{start:t,end:t+(e.end-e.start)}}function N(e,t){return t>e.start?{start:e.start,end:t}:void 0}var P=4;function F(e,t,n){let r=n-1;switch(e){case`ArrowDown`:return Math.min(r,t+1);case`ArrowUp`:return Math.max(0,t-1);case`PageDown`:return Math.min(r,t+P);case`PageUp`:return Math.max(0,t-P);case`Home`:return 0;case`End`:return r;default:return}}var I=y();function L({range:t,unset:r=!1,onChange:a,startLabel:s,endLabel:c,locale:l,className:u,...d}){let p=n(l),m=i({ja:{start:`開始`,end:`終了`,startTime:`開始時刻`,endTime:`終了時刻`,comma:`、`},zh:{start:`开始`,end:`结束`,startTime:`开始时间`,endTime:`结束时间`,comma:`，`},"zh-Hant":{start:`開始`,end:`結束`,startTime:`開始時間`,endTime:`結束時間`,comma:`，`},ko:{start:`시작`,end:`종료`,startTime:`시작 시간`,endTime:`종료 시간`,comma:`, `},en:{start:`Start`,end:`End`,startTime:`Start time`,endTime:`End time`,comma:`, `}},{start:s,end:c,startTime:s,endTime:c},p),h=A(t.start).map(e=>({value:e,label:o(e,p),spoken:b(e,p)})),g=j(t).map(n=>{let r=e(n-t.start,p);return{value:n,label:o(n,p),detail:r,spoken:`${b(n,p)}${m.comma}${r}`}});return(0,I.jsxs)(`div`,{lang:l,...d,className:f(`ui-time-range`,u),"data-long-units":!_(p)||void 0,children:[(0,I.jsx)(R,{name:m.start,label:m.startTime,className:`ui-time-column--start`,slots:h,selected:r?void 0:t.start,anchor:t.start,onSelect:e=>a(M(t,e))}),(0,I.jsx)(R,{name:m.end,label:m.endTime,className:`ui-time-column--end`,slots:g,selected:r?void 0:t.end,anchor:t.end,onSelect:e=>{let n=N(t,e);n!==void 0&&a(n)}})]})}function R({name:e,label:t,className:n,slots:r,selected:i,anchor:o,onSelect:s}){let c=(0,C.useRef)(null),l=(0,C.useRef)(!1),u=Math.max(0,r.findIndex(e=>e.value===o)),[d,p]=(0,C.useState)(u),[m,h]=(0,C.useState)(o);o!==m&&(h(o),p(u));let g=Math.min(d,r.length-1);return(0,C.useLayoutEffect)(()=>{let e=c.current,t=z(e,u);e!==null&&t!==null&&(B(e,t,l.current?`nearest`:`center`),l.current=!0)},[u]),(0,I.jsxs)(`div`,{className:f(`ui-time-column`,n),children:[(0,I.jsx)(`span`,{className:`ui-time-column__name`,"aria-hidden":!0,children:e}),(0,I.jsx)(a,{className:`ui-time-column__scroll`,viewportRef:c,viewportClassName:`ui-time-column__list`,viewportProps:{role:`listbox`,"aria-label":t,onKeyDown:e=>{let t=r[g];if((e.key===`Enter`||e.key===` `)&&t!==void 0){e.preventDefault(),s(t.value);return}let n=F(e.key,g,r.length);if(n===void 0)return;e.preventDefault(),p(n);let i=c.current,a=z(i,n);i!==null&&a!==null&&(a.focus({preventScroll:!0}),B(i,a,`nearest`))}},children:r.map((e,t)=>(0,I.jsxs)(`div`,{role:`option`,"data-index":t,"aria-label":e.spoken,"aria-selected":e.value===i,tabIndex:t===g?0:-1,className:`ui-time-column__slot ui-hover-fade ui-tabular ui-touch`,onClick:()=>{p(t),s(e.value)},onFocus:()=>p(t),children:[(0,I.jsx)(`span`,{children:e.label}),e.detail!==void 0&&(0,I.jsx)(`span`,{className:`ui-time-column__detail`,children:e.detail})]},e.value))})]})}function z(e,t){return e?.querySelector(`[data-index="${t}"]`)??null}function B(e,t,n){let r=t.offsetTop,i=r+t.offsetHeight;n===`center`?e.scrollTop=r-(e.clientHeight-t.offsetHeight)/2:r<e.scrollTop?e.scrollTop=r:i>e.scrollTop+e.clientHeight&&(e.scrollTop=i-e.clientHeight)}var V={title:{ja:`時間帯の選択`,zh:`时间段选择`,en:`Time range picker`},group:`time`,order:5},H=g({ja:{langs:`言語`,langsNote:`開始を変えると、終了も同じ長さのまま動きます。PageUp と PageDown で一時間ずつ進みます。`,unset:`まだ決まっていない`,unsetNote:`開く位置だけが決まり、何も選ばれていません。`,scene:`会議の日時`,sceneNote:`日付と時間帯を一つの面で決めます。`},zh:{langs:`语言`,langsNote:`改变开始时间，结束时间会跟着移动。PageUp 与 PageDown 一次移动一小时。`,unset:`未设定`,unsetNote:`只决定打开的位置，不选中任何一项。`,scene:`会议的日期与时间`,sceneNote:`在同一个面板里选定日期与时间段。`},en:{langs:`Languages`,langsNote:`Change the start and the end moves along. PageUp and PageDown go by an hour.`,unset:`Not set yet`,unsetNote:`It only decides where the columns open; nothing is chosen.`,scene:`Date and time of a meeting`,sceneNote:`One panel for the day and the hours.`}}),U={start:new Date(2026,11,17,10,0).getTime(),end:new Date(2026,11,17,11,30).getTime()};function W(){let t=d(H),n=v(),[r,i]=(0,C.useState)(U),[a,f]=(0,C.useState)(),[g,_]=(0,C.useState)(U);return(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(h,{title:t.langs,note:t.langsNote,code:{ja:`import { useState } from "react";
import { TimeRangePicker } from "./ui/time-range-picker";
import { type TimeRange } from "./ui/time-slots";
import { UiTextProvider } from "./ui/ui-text";

const initial: TimeRange = {
  start: new Date(2026, 11, 17, 10, 0).getTime(),
  end: new Date(2026, 11, 17, 11, 30).getTime(),
};

const language = useLanguage();
const [range, setRange] = useState(initial);

<div>
  {uiLanguages.map(([language]) => (
    <UiTextProvider key={language} language={language}>
      <TimeRangePicker
        range={range}
        onChange={setRange}
        lang={language}
      />
    </UiTextProvider>
  ))}
</div>`,zh:`import { useState } from "react";
import { TimeRangePicker } from "./ui/time-range-picker";
import { type TimeRange } from "./ui/time-slots";
import { UiTextProvider } from "./ui/ui-text";

const initial: TimeRange = {
  start: new Date(2026, 11, 17, 10, 0).getTime(),
  end: new Date(2026, 11, 17, 11, 30).getTime(),
};

const language = useLanguage();
const [range, setRange] = useState(initial);

<div>
  {uiLanguages.map(([language]) => (
    <UiTextProvider key={language} language={language}>
      <TimeRangePicker
        range={range}
        onChange={setRange}
        lang={language}
      />
    </UiTextProvider>
  ))}
</div>`,en:`import { useState } from "react";
import { TimeRangePicker } from "./ui/time-range-picker";
import { type TimeRange } from "./ui/time-slots";
import { UiTextProvider } from "./ui/ui-text";

const initial: TimeRange = {
  start: new Date(2026, 11, 17, 10, 0).getTime(),
  end: new Date(2026, 11, 17, 11, 30).getTime(),
};

const language = useLanguage();
const [range, setRange] = useState(initial);

<div>
  {uiLanguages.map(([language]) => (
    <UiTextProvider key={language} language={language}>
      <TimeRangePicker
        range={range}
        onChange={setRange}
        lang={language}
      />
    </UiTextProvider>
  ))}
</div>`},children:(0,I.jsx)(`div`,{className:`pv-time-range-row`,children:p.map(([e])=>(0,I.jsx)(u,{language:e,children:(0,I.jsx)(L,{range:r,onChange:i,lang:e,className:`pv-time-range-height`})},e))})}),(0,I.jsx)(h,{title:t.unset,props:[`unset`],note:t.unsetNote,code:{ja:`import { useState } from "react";
import { TimeRangePicker } from "./ui/time-range-picker";
import { type TimeRange } from "./ui/time-slots";

const initial: TimeRange = {
  start: new Date(2026, 11, 17, 10, 0).getTime(),
  end: new Date(2026, 11, 17, 11, 30).getTime(),
};

const [open, setOpen] = useState<TimeRange>();

<TimeRangePicker
  range={open ?? initial}
  unset={open === undefined}
  onChange={setOpen}
/>`,zh:`import { useState } from "react";
import { TimeRangePicker } from "./ui/time-range-picker";
import { type TimeRange } from "./ui/time-slots";

const initial: TimeRange = {
  start: new Date(2026, 11, 17, 10, 0).getTime(),
  end: new Date(2026, 11, 17, 11, 30).getTime(),
};

const [open, setOpen] = useState<TimeRange>();

<TimeRangePicker
  range={open ?? initial}
  unset={open === undefined}
  onChange={setOpen}
/>`,en:`import { useState } from "react";
import { TimeRangePicker } from "./ui/time-range-picker";
import { type TimeRange } from "./ui/time-slots";

const initial: TimeRange = {
  start: new Date(2026, 11, 17, 10, 0).getTime(),
  end: new Date(2026, 11, 17, 11, 30).getTime(),
};

const [open, setOpen] = useState<TimeRange>();

<TimeRangePicker
  range={open ?? initial}
  unset={open === undefined}
  onChange={setOpen}
/>`},children:(0,I.jsx)(L,{range:a??U,unset:a===void 0,onChange:f,className:`pv-time-range-height`})}),(0,I.jsx)(h,{title:t.scene,note:t.sceneNote,code:{ja:`import { useState } from "react";
import { Calendar } from "./ui/calendar";
import { dayOf, isoOf, parseIso } from "./ui/calendar-days";
import { DayLabel } from "./ui/day-label";
import { Separator } from "./ui/separator";
import { formatClock, formatDuration } from "./ui/time-format";
import { TimeRangePicker } from "./ui/time-range-picker";
import { type TimeRange, withStart } from "./ui/time-slots";

const initial: TimeRange = {
  start: new Date(2026, 11, 17, 10, 0).getTime(),
  end: new Date(2026, 11, 17, 11, 30).getTime(),
};

const language = useLanguage();
const [schedule, setSchedule] = useState(initial);
const pickDay = (iso: string) => {
  const day = parseIso(iso);
  if (day === undefined) return;
  const clock = new Date(schedule.start);
  setSchedule(
    withStart(
      schedule,
      new Date(
        day.year,
        day.month,
        day.day,
        clock.getHours(),
        clock.getMinutes(),
      ).getTime(),
    ),
  );
};

<div>
  <header>
    <DayLabel at={schedule.start} />
    <span className="ui-tabular">
      {formatClock(schedule.start)}〜{formatClock(schedule.end)}
    </span>
    <span>
      {formatDuration(schedule.end - schedule.start, language)}
    </span>
  </header>
  <div>
    <Calendar
      value={isoOf(dayOf(new Date(schedule.start)))}
      onChange={pickDay}
      clearable={false}
    />
    <Separator orientation="vertical" />
    <TimeRangePicker range={schedule} onChange={setSchedule} />
  </div>
</div>`,zh:`import { useState } from "react";
import { Calendar } from "./ui/calendar";
import { dayOf, isoOf, parseIso } from "./ui/calendar-days";
import { DayLabel } from "./ui/day-label";
import { Separator } from "./ui/separator";
import { formatClock, formatDuration } from "./ui/time-format";
import { TimeRangePicker } from "./ui/time-range-picker";
import { type TimeRange, withStart } from "./ui/time-slots";

const initial: TimeRange = {
  start: new Date(2026, 11, 17, 10, 0).getTime(),
  end: new Date(2026, 11, 17, 11, 30).getTime(),
};

const language = useLanguage();
const [schedule, setSchedule] = useState(initial);
const pickDay = (iso: string) => {
  const day = parseIso(iso);
  if (day === undefined) return;
  const clock = new Date(schedule.start);
  setSchedule(
    withStart(
      schedule,
      new Date(
        day.year,
        day.month,
        day.day,
        clock.getHours(),
        clock.getMinutes(),
      ).getTime(),
    ),
  );
};

<div>
  <header>
    <DayLabel at={schedule.start} />
    <span className="ui-tabular">
      {formatClock(schedule.start)}〜{formatClock(schedule.end)}
    </span>
    <span>
      {formatDuration(schedule.end - schedule.start, language)}
    </span>
  </header>
  <div>
    <Calendar
      value={isoOf(dayOf(new Date(schedule.start)))}
      onChange={pickDay}
      clearable={false}
    />
    <Separator orientation="vertical" />
    <TimeRangePicker range={schedule} onChange={setSchedule} />
  </div>
</div>`,en:`import { useState } from "react";
import { Calendar } from "./ui/calendar";
import { dayOf, isoOf, parseIso } from "./ui/calendar-days";
import { DayLabel } from "./ui/day-label";
import { Separator } from "./ui/separator";
import { formatClock, formatDuration } from "./ui/time-format";
import { TimeRangePicker } from "./ui/time-range-picker";
import { type TimeRange, withStart } from "./ui/time-slots";

const initial: TimeRange = {
  start: new Date(2026, 11, 17, 10, 0).getTime(),
  end: new Date(2026, 11, 17, 11, 30).getTime(),
};

const language = useLanguage();
const [schedule, setSchedule] = useState(initial);
const pickDay = (iso: string) => {
  const day = parseIso(iso);
  if (day === undefined) return;
  const clock = new Date(schedule.start);
  setSchedule(
    withStart(
      schedule,
      new Date(
        day.year,
        day.month,
        day.day,
        clock.getHours(),
        clock.getMinutes(),
      ).getTime(),
    ),
  );
};

<div>
  <header>
    <DayLabel at={schedule.start} />
    <span className="ui-tabular">
      {formatClock(schedule.start)}〜{formatClock(schedule.end)}
    </span>
    <span>
      {formatDuration(schedule.end - schedule.start, language)}
    </span>
  </header>
  <div>
    <Calendar
      value={isoOf(dayOf(new Date(schedule.start)))}
      onChange={pickDay}
      clearable={false}
    />
    <Separator orientation="vertical" />
    <TimeRangePicker range={schedule} onChange={setSchedule} />
  </div>
</div>`},children:(0,I.jsxs)(`div`,{className:`pv-time-range-scene`,children:[(0,I.jsxs)(`header`,{className:`pv-time-range-head`,children:[(0,I.jsx)(l,{at:g.start}),(0,I.jsxs)(`span`,{className:`ui-tabular`,children:[o(g.start),`〜`,o(g.end)]}),(0,I.jsx)(`span`,{className:`pv-time-range-length ui-tabular`,children:e(g.end-g.start,n)})]}),(0,I.jsxs)(`div`,{className:`pv-time-range-panel`,children:[(0,I.jsx)(x,{value:m(s(new Date(g.start))),onChange:e=>{let t=c(e);if(t===void 0)return;let n=new Date(g.start);_(M(g,new Date(t.year,t.month,t.day,n.getHours(),n.getMinutes()).getTime()))},clearable:!1,className:`pv-time-range-calendar`}),(0,I.jsx)(S,{orientation:`vertical`}),(0,I.jsx)(L,{range:g,onChange:_})]})]})})]})}export{W as default,V as meta};