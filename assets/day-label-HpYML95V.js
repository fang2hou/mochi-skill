import{E as e,Gi as t,Mt as n,T as r,ci as i,dr as a,fc as o,fr as s,pr as c,ui as l}from"./index-BwN-Vteh.js";var u=o(),d={title:{ja:`日付ラベル`,zh:`日期标签`,en:`Day label`},group:`time`,order:1},f=i({ja:{basic:`基本`,sizes:`サイズ`,withYear:`年も表示`,langs:`言語とサイズ`,langsNote:`曜日は日付の隣の小さな四角に入れ、かっこでは囲みません。`,weekday:`曜日`,weekdayNote:`同じ言語の中では、どの曜日も同じ幅です。`,scene:`会議の一覧`,sceneNote:`日付と時刻はそれぞれの列にそろえます。`,first:`新サービスの導入相談`,second:`月次レビュー`,third:`採用計画のすり合わせ`,fourth:`年末のご挨拶`},zh:{basic:`基本用法`,sizes:`尺寸`,withYear:`带年份`,langs:`语言与尺寸`,langsNote:`星期放在日期旁的小方块里，不写进括号。`,weekday:`星期`,weekdayNote:`同一语言内，每个星期的宽度都相同。`,scene:`会议列表`,sceneNote:`日期与时间各成一列。`,first:`新服务上线咨询`,second:`月度回顾`,third:`对齐招聘计划`,fourth:`年末问候`},en:{basic:`Basic`,sizes:`Sizes`,withYear:`With the year`,langs:`Languages and sizes`,langsNote:`The weekday has a small tile beside the date, never brackets.`,weekday:`Weekday`,weekdayNote:`Within one language every weekday is equally wide.`,scene:`List of meetings`,sceneNote:`Date and time each have a column of their own.`,first:`Launch of the new service`,second:`Monthly review`,third:`Hiring plan`,fourth:`End-of-year greetings`}});function p(){let e=new Date(2026,11,7).getTime();return(0,u.jsx)(r,{at:e})}function m(){let e=new Date(2026,11,7).getTime();return(0,u.jsxs)(c,{by:`size`,children:[(0,u.jsx)(r,{at:e,size:`regular`}),(0,u.jsx)(r,{at:e,size:`small`})]})}function h(){let e=new Date(2026,11,7).getTime();return(0,u.jsx)(r,{at:e,year:!0})}function g(){let e=new Date(2026,11,7).getTime();return(0,u.jsxs)(c,{by:`language`,children:[(0,u.jsx)(t,{language:`ja`,children:(0,u.jsx)(`span`,{lang:`ja`,children:(0,u.jsx)(r,{at:e})})}),(0,u.jsx)(t,{language:`zh`,children:(0,u.jsx)(`span`,{lang:`zh`,children:(0,u.jsx)(r,{at:e})})}),(0,u.jsx)(t,{language:`ko`,children:(0,u.jsx)(`span`,{lang:`ko`,children:(0,u.jsx)(r,{at:e})})}),(0,u.jsx)(t,{language:`en`,children:(0,u.jsx)(`span`,{lang:`en`,children:(0,u.jsx)(r,{at:e})})})]})}function _(){return(0,u.jsxs)(c,{by:`language`,wide:!0,children:[(0,u.jsx)(t,{language:`ja`,children:(0,u.jsxs)(`span`,{lang:`ja`,style:{display:`flex`,gap:`var(--group-gap)`},children:[(0,u.jsx)(e,{weekday:0}),(0,u.jsx)(e,{weekday:1}),(0,u.jsx)(e,{weekday:2}),(0,u.jsx)(e,{weekday:3}),(0,u.jsx)(e,{weekday:4}),(0,u.jsx)(e,{weekday:5}),(0,u.jsx)(e,{weekday:6})]})}),(0,u.jsx)(t,{language:`zh`,children:(0,u.jsxs)(`span`,{lang:`zh`,style:{display:`flex`,gap:`var(--group-gap)`},children:[(0,u.jsx)(e,{weekday:0}),(0,u.jsx)(e,{weekday:1}),(0,u.jsx)(e,{weekday:2}),(0,u.jsx)(e,{weekday:3}),(0,u.jsx)(e,{weekday:4}),(0,u.jsx)(e,{weekday:5}),(0,u.jsx)(e,{weekday:6})]})}),(0,u.jsx)(t,{language:`ko`,children:(0,u.jsxs)(`span`,{lang:`ko`,style:{display:`flex`,gap:`var(--group-gap)`},children:[(0,u.jsx)(e,{weekday:0}),(0,u.jsx)(e,{weekday:1}),(0,u.jsx)(e,{weekday:2}),(0,u.jsx)(e,{weekday:3}),(0,u.jsx)(e,{weekday:4}),(0,u.jsx)(e,{weekday:5}),(0,u.jsx)(e,{weekday:6})]})}),(0,u.jsx)(t,{language:`en`,children:(0,u.jsxs)(`span`,{lang:`en`,style:{display:`flex`,gap:`var(--group-gap)`},children:[(0,u.jsx)(e,{weekday:0}),(0,u.jsx)(e,{weekday:1}),(0,u.jsx)(e,{weekday:2}),(0,u.jsx)(e,{weekday:3}),(0,u.jsx)(e,{weekday:4}),(0,u.jsx)(e,{weekday:5}),(0,u.jsx)(e,{weekday:6})]})})]})}function v({title:e,start:t,end:i}){return(0,u.jsxs)(`li`,{style:{display:`grid`,gridTemplateColumns:`108px 108px minmax(0, 1fr)`,alignItems:`center`,minHeight:45,borderTop:`1px solid var(--color-border)`},children:[(0,u.jsx)(r,{at:t}),(0,u.jsxs)(`span`,{className:`ui-tabular`,style:{color:`var(--color-text-2)`,fontSize:`var(--text-sm)`},children:[n(t),`〜`,n(i)]}),(0,u.jsx)(`strong`,{children:e})]})}function y(){let e=l(f);return(0,u.jsxs)(`ul`,{style:{width:520,margin:0,padding:0,listStyle:`none`},children:[(0,u.jsx)(v,{title:e.first,start:new Date(2026,11,7,10).getTime(),end:new Date(2026,11,7,11).getTime()}),(0,u.jsx)(v,{title:e.second,start:new Date(2026,11,9,13,30).getTime(),end:new Date(2026,11,9,14,15).getTime()}),(0,u.jsx)(v,{title:e.third,start:new Date(2026,11,11,9,5).getTime(),end:new Date(2026,11,11,10).getTime()}),(0,u.jsx)(v,{title:e.fourth,start:new Date(2026,11,28,16).getTime(),end:new Date(2026,11,28,16,30).getTime()})]})}function b(){let e=l(f);return(0,u.jsxs)(s,{children:[(0,u.jsx)(a,{id:`basic`,code:{ja:`import { DayLabel } from "./ui/day-label";

export function Basic() {
  const at = new Date(2026, 11, 7).getTime();
  return <DayLabel at={at} />;
}`,zh:`import { DayLabel } from "./ui/day-label";

export function Basic() {
  const at = new Date(2026, 11, 7).getTime();
  return <DayLabel at={at} />;
}`,en:`import { DayLabel } from "./ui/day-label";

export function Basic() {
  const at = new Date(2026, 11, 7).getTime();
  return <DayLabel at={at} />;
}`},needs:{parts:[],packages:[]},title:e.basic,of:p}),(0,u.jsx)(a,{id:`sizes`,code:{ja:`import { DayLabel } from "./ui/day-label";

export function Sizes() {
  const at = new Date(2026, 11, 7).getTime();
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <DayLabel at={at} size="regular" />
      <DayLabel at={at} size="small" />
    </div>
  );
}`,zh:`import { DayLabel } from "./ui/day-label";

export function Sizes() {
  const at = new Date(2026, 11, 7).getTime();
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <DayLabel at={at} size="regular" />
      <DayLabel at={at} size="small" />
    </div>
  );
}`,en:`import { DayLabel } from "./ui/day-label";

export function Sizes() {
  const at = new Date(2026, 11, 7).getTime();
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <DayLabel at={at} size="regular" />
      <DayLabel at={at} size="small" />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.sizes,of:m}),(0,u.jsx)(a,{id:`with-year`,code:{ja:`import { DayLabel } from "./ui/day-label";

export function WithYear() {
  const at = new Date(2026, 11, 7).getTime();
  return <DayLabel at={at} year />;
}`,zh:`import { DayLabel } from "./ui/day-label";

export function WithYear() {
  const at = new Date(2026, 11, 7).getTime();
  return <DayLabel at={at} year />;
}`,en:`import { DayLabel } from "./ui/day-label";

export function WithYear() {
  const at = new Date(2026, 11, 7).getTime();
  return <DayLabel at={at} year />;
}`},needs:{parts:[],packages:[]},title:e.withYear,of:h}),(0,u.jsx)(a,{id:`languages`,code:{ja:`import { DayLabel } from "./ui/day-label";
import { UiTextProvider } from "./ui/ui-text";

export function Languages() {
  const at = new Date(2026, 11, 7).getTime();
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <UiTextProvider language="ja">
        <span lang="ja">
          <DayLabel at={at} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="zh">
        <span lang="zh">
          <DayLabel at={at} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="ko">
        <span lang="ko">
          <DayLabel at={at} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="en">
        <span lang="en">
          <DayLabel at={at} />
        </span>
      </UiTextProvider>
    </div>
  );
}`,zh:`import { DayLabel } from "./ui/day-label";
import { UiTextProvider } from "./ui/ui-text";

export function Languages() {
  const at = new Date(2026, 11, 7).getTime();
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <UiTextProvider language="ja">
        <span lang="ja">
          <DayLabel at={at} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="zh">
        <span lang="zh">
          <DayLabel at={at} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="ko">
        <span lang="ko">
          <DayLabel at={at} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="en">
        <span lang="en">
          <DayLabel at={at} />
        </span>
      </UiTextProvider>
    </div>
  );
}`,en:`import { DayLabel } from "./ui/day-label";
import { UiTextProvider } from "./ui/ui-text";

export function Languages() {
  const at = new Date(2026, 11, 7).getTime();
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <UiTextProvider language="ja">
        <span lang="ja">
          <DayLabel at={at} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="zh">
        <span lang="zh">
          <DayLabel at={at} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="ko">
        <span lang="ko">
          <DayLabel at={at} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="en">
        <span lang="en">
          <DayLabel at={at} />
        </span>
      </UiTextProvider>
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.langs,note:e.langsNote,of:g}),(0,u.jsx)(a,{id:`weekdays`,code:{ja:`import { WeekdayBadge } from "./ui/day-label";
import { UiTextProvider } from "./ui/ui-text";

export function Weekdays() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <UiTextProvider language="ja">
        <span lang="ja" style={{ display: "flex", gap: "var(--group-gap)" }}>
          <WeekdayBadge weekday={0} />
          <WeekdayBadge weekday={1} />
          <WeekdayBadge weekday={2} />
          <WeekdayBadge weekday={3} />
          <WeekdayBadge weekday={4} />
          <WeekdayBadge weekday={5} />
          <WeekdayBadge weekday={6} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="zh">
        <span lang="zh" style={{ display: "flex", gap: "var(--group-gap)" }}>
          <WeekdayBadge weekday={0} />
          <WeekdayBadge weekday={1} />
          <WeekdayBadge weekday={2} />
          <WeekdayBadge weekday={3} />
          <WeekdayBadge weekday={4} />
          <WeekdayBadge weekday={5} />
          <WeekdayBadge weekday={6} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="ko">
        <span lang="ko" style={{ display: "flex", gap: "var(--group-gap)" }}>
          <WeekdayBadge weekday={0} />
          <WeekdayBadge weekday={1} />
          <WeekdayBadge weekday={2} />
          <WeekdayBadge weekday={3} />
          <WeekdayBadge weekday={4} />
          <WeekdayBadge weekday={5} />
          <WeekdayBadge weekday={6} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="en">
        <span lang="en" style={{ display: "flex", gap: "var(--group-gap)" }}>
          <WeekdayBadge weekday={0} />
          <WeekdayBadge weekday={1} />
          <WeekdayBadge weekday={2} />
          <WeekdayBadge weekday={3} />
          <WeekdayBadge weekday={4} />
          <WeekdayBadge weekday={5} />
          <WeekdayBadge weekday={6} />
        </span>
      </UiTextProvider>
    </div>
  );
}`,zh:`import { WeekdayBadge } from "./ui/day-label";
import { UiTextProvider } from "./ui/ui-text";

export function Weekdays() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <UiTextProvider language="ja">
        <span lang="ja" style={{ display: "flex", gap: "var(--group-gap)" }}>
          <WeekdayBadge weekday={0} />
          <WeekdayBadge weekday={1} />
          <WeekdayBadge weekday={2} />
          <WeekdayBadge weekday={3} />
          <WeekdayBadge weekday={4} />
          <WeekdayBadge weekday={5} />
          <WeekdayBadge weekday={6} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="zh">
        <span lang="zh" style={{ display: "flex", gap: "var(--group-gap)" }}>
          <WeekdayBadge weekday={0} />
          <WeekdayBadge weekday={1} />
          <WeekdayBadge weekday={2} />
          <WeekdayBadge weekday={3} />
          <WeekdayBadge weekday={4} />
          <WeekdayBadge weekday={5} />
          <WeekdayBadge weekday={6} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="ko">
        <span lang="ko" style={{ display: "flex", gap: "var(--group-gap)" }}>
          <WeekdayBadge weekday={0} />
          <WeekdayBadge weekday={1} />
          <WeekdayBadge weekday={2} />
          <WeekdayBadge weekday={3} />
          <WeekdayBadge weekday={4} />
          <WeekdayBadge weekday={5} />
          <WeekdayBadge weekday={6} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="en">
        <span lang="en" style={{ display: "flex", gap: "var(--group-gap)" }}>
          <WeekdayBadge weekday={0} />
          <WeekdayBadge weekday={1} />
          <WeekdayBadge weekday={2} />
          <WeekdayBadge weekday={3} />
          <WeekdayBadge weekday={4} />
          <WeekdayBadge weekday={5} />
          <WeekdayBadge weekday={6} />
        </span>
      </UiTextProvider>
    </div>
  );
}`,en:`import { WeekdayBadge } from "./ui/day-label";
import { UiTextProvider } from "./ui/ui-text";

export function Weekdays() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <UiTextProvider language="ja">
        <span lang="ja" style={{ display: "flex", gap: "var(--group-gap)" }}>
          <WeekdayBadge weekday={0} />
          <WeekdayBadge weekday={1} />
          <WeekdayBadge weekday={2} />
          <WeekdayBadge weekday={3} />
          <WeekdayBadge weekday={4} />
          <WeekdayBadge weekday={5} />
          <WeekdayBadge weekday={6} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="zh">
        <span lang="zh" style={{ display: "flex", gap: "var(--group-gap)" }}>
          <WeekdayBadge weekday={0} />
          <WeekdayBadge weekday={1} />
          <WeekdayBadge weekday={2} />
          <WeekdayBadge weekday={3} />
          <WeekdayBadge weekday={4} />
          <WeekdayBadge weekday={5} />
          <WeekdayBadge weekday={6} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="ko">
        <span lang="ko" style={{ display: "flex", gap: "var(--group-gap)" }}>
          <WeekdayBadge weekday={0} />
          <WeekdayBadge weekday={1} />
          <WeekdayBadge weekday={2} />
          <WeekdayBadge weekday={3} />
          <WeekdayBadge weekday={4} />
          <WeekdayBadge weekday={5} />
          <WeekdayBadge weekday={6} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="en">
        <span lang="en" style={{ display: "flex", gap: "var(--group-gap)" }}>
          <WeekdayBadge weekday={0} />
          <WeekdayBadge weekday={1} />
          <WeekdayBadge weekday={2} />
          <WeekdayBadge weekday={3} />
          <WeekdayBadge weekday={4} />
          <WeekdayBadge weekday={5} />
          <WeekdayBadge weekday={6} />
        </span>
      </UiTextProvider>
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.weekday,note:e.weekdayNote,of:_}),(0,u.jsx)(a,{id:`meetings`,code:{ja:`import { DayLabel } from "./ui/day-label";
import { formatClock } from "./ui/time-format";

function Meeting({
  title,
  start,
  end,
}: {
  readonly title: string;
  readonly start: number;
  readonly end: number;
}) {
  return (
    <li
      style={{
        display: "grid",
        gridTemplateColumns: "108px 108px minmax(0, 1fr)",
        alignItems: "center",
        minHeight: 45,
        borderTop: "1px solid var(--color-border)",
      }}
    >
      <DayLabel at={start} />
      <span
        className="ui-tabular"
        style={{ color: "var(--color-text-2)", fontSize: "var(--text-sm)" }}
      >
        {formatClock(start)}〜{formatClock(end)}
      </span>
      <strong>{title}</strong>
    </li>
  );
}

export function Meetings() {
  return (
    <ul style={{ width: 520, margin: 0, padding: 0, listStyle: "none" }}>
      <Meeting
        title="新サービスの導入相談"
        start={new Date(2026, 11, 7, 10).getTime()}
        end={new Date(2026, 11, 7, 11).getTime()}
      />
      <Meeting
        title="月次レビュー"
        start={new Date(2026, 11, 9, 13, 30).getTime()}
        end={new Date(2026, 11, 9, 14, 15).getTime()}
      />
      <Meeting
        title="採用計画のすり合わせ"
        start={new Date(2026, 11, 11, 9, 5).getTime()}
        end={new Date(2026, 11, 11, 10).getTime()}
      />
      <Meeting
        title="年末のご挨拶"
        start={new Date(2026, 11, 28, 16).getTime()}
        end={new Date(2026, 11, 28, 16, 30).getTime()}
      />
    </ul>
  );
}`,zh:`import { DayLabel } from "./ui/day-label";
import { formatClock } from "./ui/time-format";

function Meeting({
  title,
  start,
  end,
}: {
  readonly title: string;
  readonly start: number;
  readonly end: number;
}) {
  return (
    <li
      style={{
        display: "grid",
        gridTemplateColumns: "108px 108px minmax(0, 1fr)",
        alignItems: "center",
        minHeight: 45,
        borderTop: "1px solid var(--color-border)",
      }}
    >
      <DayLabel at={start} />
      <span
        className="ui-tabular"
        style={{ color: "var(--color-text-2)", fontSize: "var(--text-sm)" }}
      >
        {formatClock(start)}〜{formatClock(end)}
      </span>
      <strong>{title}</strong>
    </li>
  );
}

export function Meetings() {
  return (
    <ul style={{ width: 520, margin: 0, padding: 0, listStyle: "none" }}>
      <Meeting
        title="新服务上线咨询"
        start={new Date(2026, 11, 7, 10).getTime()}
        end={new Date(2026, 11, 7, 11).getTime()}
      />
      <Meeting
        title="月度回顾"
        start={new Date(2026, 11, 9, 13, 30).getTime()}
        end={new Date(2026, 11, 9, 14, 15).getTime()}
      />
      <Meeting
        title="对齐招聘计划"
        start={new Date(2026, 11, 11, 9, 5).getTime()}
        end={new Date(2026, 11, 11, 10).getTime()}
      />
      <Meeting
        title="年末问候"
        start={new Date(2026, 11, 28, 16).getTime()}
        end={new Date(2026, 11, 28, 16, 30).getTime()}
      />
    </ul>
  );
}`,en:`import { DayLabel } from "./ui/day-label";
import { formatClock } from "./ui/time-format";

function Meeting({
  title,
  start,
  end,
}: {
  readonly title: string;
  readonly start: number;
  readonly end: number;
}) {
  return (
    <li
      style={{
        display: "grid",
        gridTemplateColumns: "108px 108px minmax(0, 1fr)",
        alignItems: "center",
        minHeight: 45,
        borderTop: "1px solid var(--color-border)",
      }}
    >
      <DayLabel at={start} />
      <span
        className="ui-tabular"
        style={{ color: "var(--color-text-2)", fontSize: "var(--text-sm)" }}
      >
        {formatClock(start)}〜{formatClock(end)}
      </span>
      <strong>{title}</strong>
    </li>
  );
}

export function Meetings() {
  return (
    <ul style={{ width: 520, margin: 0, padding: 0, listStyle: "none" }}>
      <Meeting
        title="Launch of the new service"
        start={new Date(2026, 11, 7, 10).getTime()}
        end={new Date(2026, 11, 7, 11).getTime()}
      />
      <Meeting
        title="Monthly review"
        start={new Date(2026, 11, 9, 13, 30).getTime()}
        end={new Date(2026, 11, 9, 14, 15).getTime()}
      />
      <Meeting
        title="Hiring plan"
        start={new Date(2026, 11, 11, 9, 5).getTime()}
        end={new Date(2026, 11, 11, 10).getTime()}
      />
      <Meeting
        title="End-of-year greetings"
        start={new Date(2026, 11, 28, 16).getTime()}
        end={new Date(2026, 11, 28, 16, 30).getTime()}
      />
    </ul>
  );
}`},needs:{parts:[],packages:[]},title:e.scene,note:e.sceneNote,of:y})]})}export{b as default,d as meta};