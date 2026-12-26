import{E as e,Mt as t,T as n,Ui as r,ci as i,gr as a,mr as o,oi as s,pr as c,uc as l}from"./index-DISv5XuY.js";var u=l(),d={title:{ja:`日付ラベル`,zh:`日期标签`,en:`Day label`},group:`time`,order:1},f=s({ja:{langs:`言語とサイズ`,langsNote:`曜日は日付の隣の小さな四角に入れ、かっこでは囲みません。`,weekday:`曜日`,weekdayNote:`同じ言語の中では、どの曜日も同じ幅です。`,scene:`会議の一覧`,sceneNote:`日付と時刻はそれぞれの列にそろえます。`,first:`新サービスの導入相談`,second:`月次レビュー`,third:`採用計画のすり合わせ`,fourth:`年末のご挨拶`},zh:{langs:`语言与尺寸`,langsNote:`星期放在日期旁的小方块里，不写进括号。`,weekday:`星期`,weekdayNote:`同一语言内，每个星期的宽度都相同。`,scene:`会议列表`,sceneNote:`日期与时间各成一列。`,first:`新服务上线咨询`,second:`月度回顾`,third:`对齐招聘计划`,fourth:`年末问候`},en:{langs:`Languages and sizes`,langsNote:`The weekday has a small tile beside the date, never brackets.`,weekday:`Weekday`,weekdayNote:`Within one language every weekday is equally wide.`,scene:`List of meetings`,sceneNote:`Date and time each have a column of their own.`,first:`Launch of the new service`,second:`Monthly review`,third:`Hiring plan`,fourth:`End-of-year greetings`}}),p=(e,t,n,r=0)=>new Date(2026,e,t,n,r).getTime();function m(){let s=i(f),l=[[s.first,p(11,7,10),p(11,7,11)],[s.second,p(11,9,13,30),p(11,9,14,15)],[s.third,p(11,11,9,5),p(11,11,10)],[s.fourth,p(11,28,16),p(11,28,16,30)]];return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(o,{title:s.langs,note:s.langsNote,code:{ja:`import { DayLabel } from "./ui/day-label";
import { UiTextProvider } from "./ui/ui-text";

const at = (month: number, day: number, hours: number, minutes = 0) =>
  new Date(2026, month, day, hours, minutes).getTime();

{uiLanguages.map(([language, name]) => (
  <UiTextProvider key={language} language={language}>
    
      <DayLabel at={at(11, 7, 10)} />
      <DayLabel at={at(11, 7, 10)} size="small" />
      <DayLabel at={at(11, 7, 10)} year />
    
  </UiTextProvider>
))}`,zh:`import { DayLabel } from "./ui/day-label";
import { UiTextProvider } from "./ui/ui-text";

const at = (month: number, day: number, hours: number, minutes = 0) =>
  new Date(2026, month, day, hours, minutes).getTime();

{uiLanguages.map(([language, name]) => (
  <UiTextProvider key={language} language={language}>
    
      <DayLabel at={at(11, 7, 10)} />
      <DayLabel at={at(11, 7, 10)} size="small" />
      <DayLabel at={at(11, 7, 10)} year />
    
  </UiTextProvider>
))}`,en:`import { DayLabel } from "./ui/day-label";
import { UiTextProvider } from "./ui/ui-text";

const at = (month: number, day: number, hours: number, minutes = 0) =>
  new Date(2026, month, day, hours, minutes).getTime();

{uiLanguages.map(([language, name]) => (
  <UiTextProvider key={language} language={language}>
    
      <DayLabel at={at(11, 7, 10)} />
      <DayLabel at={at(11, 7, 10)} size="small" />
      <DayLabel at={at(11, 7, 10)} year />
    
  </UiTextProvider>
))}`},children:a.map(([e,t])=>(0,u.jsx)(r,{language:e,children:(0,u.jsxs)(c,{label:t,lang:e,children:[(0,u.jsx)(n,{at:p(11,7,10)}),(0,u.jsx)(n,{at:p(11,7,10),size:`small`}),(0,u.jsx)(n,{at:p(11,7,10),year:!0})]})},e))}),(0,u.jsx)(o,{title:s.weekday,props:[`WeekdayBadge`],note:s.weekdayNote,code:{ja:`import { WeekdayBadge } from "./ui/day-label";
import { UiTextProvider } from "./ui/ui-text";

{uiLanguages.map(([language, name]) => (
  <UiTextProvider key={language} language={language}>
    
      {Array.from({ length: 7 }, (_, weekday) => (
        <WeekdayBadge key={weekday} weekday={weekday} />
      ))}
    
  </UiTextProvider>
))}`,zh:`import { WeekdayBadge } from "./ui/day-label";
import { UiTextProvider } from "./ui/ui-text";

{uiLanguages.map(([language, name]) => (
  <UiTextProvider key={language} language={language}>
    
      {Array.from({ length: 7 }, (_, weekday) => (
        <WeekdayBadge key={weekday} weekday={weekday} />
      ))}
    
  </UiTextProvider>
))}`,en:`import { WeekdayBadge } from "./ui/day-label";
import { UiTextProvider } from "./ui/ui-text";

{uiLanguages.map(([language, name]) => (
  <UiTextProvider key={language} language={language}>
    
      {Array.from({ length: 7 }, (_, weekday) => (
        <WeekdayBadge key={weekday} weekday={weekday} />
      ))}
    
  </UiTextProvider>
))}`},children:a.map(([t,n])=>(0,u.jsx)(r,{language:t,children:(0,u.jsx)(c,{label:n,lang:t,children:Array.from({length:7},(t,n)=>(0,u.jsx)(e,{weekday:n},n))})},t))}),(0,u.jsx)(o,{title:s.scene,note:s.sceneNote,code:{ja:`import { DayLabel } from "./ui/day-label";
import { formatClock } from "./ui/time-format";

const at = (month: number, day: number, hours: number, minutes = 0) =>
  new Date(2026, month, day, hours, minutes).getTime();

const meetings: readonly (readonly [string, number, number])[] = [
  ["新サービスの導入相談", at(11, 7, 10), at(11, 7, 11)],
  ["月次レビュー", at(11, 9, 13, 30), at(11, 9, 14, 15)],
  ["採用計画のすり合わせ", at(11, 11, 9, 5), at(11, 11, 10)],
  ["年末のご挨拶", at(11, 28, 16), at(11, 28, 16, 30)],
];

<ul>
  {meetings.map(([title, start, end]) => (
    <li key={title}>
      <DayLabel at={start} />
      <span>
        {formatClock(start)}〜{formatClock(end)}
      </span>
      <strong>{title}</strong>
    </li>
  ))}
</ul>`,zh:`import { DayLabel } from "./ui/day-label";
import { formatClock } from "./ui/time-format";

const at = (month: number, day: number, hours: number, minutes = 0) =>
  new Date(2026, month, day, hours, minutes).getTime();

const meetings: readonly (readonly [string, number, number])[] = [
  ["新服务上线咨询", at(11, 7, 10), at(11, 7, 11)],
  ["月度回顾", at(11, 9, 13, 30), at(11, 9, 14, 15)],
  ["对齐招聘计划", at(11, 11, 9, 5), at(11, 11, 10)],
  ["年末问候", at(11, 28, 16), at(11, 28, 16, 30)],
];

<ul>
  {meetings.map(([title, start, end]) => (
    <li key={title}>
      <DayLabel at={start} />
      <span>
        {formatClock(start)}〜{formatClock(end)}
      </span>
      <strong>{title}</strong>
    </li>
  ))}
</ul>`,en:`import { DayLabel } from "./ui/day-label";
import { formatClock } from "./ui/time-format";

const at = (month: number, day: number, hours: number, minutes = 0) =>
  new Date(2026, month, day, hours, minutes).getTime();

const meetings: readonly (readonly [string, number, number])[] = [
  ["Launch of the new service", at(11, 7, 10), at(11, 7, 11)],
  ["Monthly review", at(11, 9, 13, 30), at(11, 9, 14, 15)],
  ["Hiring plan", at(11, 11, 9, 5), at(11, 11, 10)],
  ["End-of-year greetings", at(11, 28, 16), at(11, 28, 16, 30)],
];

<ul>
  {meetings.map(([title, start, end]) => (
    <li key={title}>
      <DayLabel at={start} />
      <span>
        {formatClock(start)}〜{formatClock(end)}
      </span>
      <strong>{title}</strong>
    </li>
  ))}
</ul>`},children:(0,u.jsx)(`ul`,{className:`pv-day-label-list`,children:l.map(([e,r,i])=>(0,u.jsxs)(`li`,{children:[(0,u.jsx)(n,{at:r}),(0,u.jsxs)(`span`,{className:`pv-day-label-time ui-tabular`,children:[t(r),`〜`,t(i)]}),(0,u.jsx)(`strong`,{children:e})]},e))})})]})}export{m as default,d as meta};