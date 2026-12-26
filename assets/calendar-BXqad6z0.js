import{Gc as e,Kc as t,L as n,Mn as r,O as i,P as a,T as o,U as s,W as c,X as l,Y as u,ci as d,cr as f,j as p,jn as m,oi as h,q as g,sr as _,uc as v}from"./index-B9DE45x2.js";import{t as y}from"./calendar-BiOCbmWV.js";import{t as b}from"./date-picker-BRVnxvuv.js";var x=t(e(),1),S=v(),C={title:{ja:`カレンダー`,zh:`月历`,en:`Calendar`},group:`time`,order:3},w=h({ja:{basic:`基本`,basicNote:`月と曜日の名前、週の始まり、休日の色はページの言語に従い、矢印キーで隣の月へ進めます。`,range:`選べる範囲`,rangeNote:`今日から二週間のあいだだけ選べます。`,noClear:`クリアを出さない`,locales:`ほかの言語と地域`,localesNote:`ページと違う言語で見せるときだけ指定します。`,locale:`言語と地域`,date:`日付`},zh:{basic:`基本用法`,basicNote:`月份与星期的名称、每周第一天、休息日颜色随页面语言而定，方向键可以跨月。`,range:`限定范围`,rangeNote:`只能选今天起两周内的日期。`,noClear:`不提供清除`,locales:`其他语言与地区`,localesNote:`只有要显示与页面不同的语言时才需要指定。`,locale:`语言与地区`,date:`日期`},en:{basic:`Basic`,basicNote:`Month and weekday names, the first day of the week and the days off follow the page, and the arrow keys cross into the next month.`,range:`Within a range`,rangeNote:`Only the two weeks from today can be chosen.`,noClear:`Without clearing`,locales:`Other languages and regions`,localesNote:`Only needed to show a language other than that of the page.`,locale:`Language and region`,date:`Date`}});function T(){let[e,t]=(0,x.useState)(()=>p(n()));return(0,S.jsx)(y,{value:e,onChange:t})}function E(){let[e,t]=(0,x.useState)(``),r=new Date;return r.setDate(r.getDate()+14),(0,S.jsx)(y,{value:e,onChange:t,min:p(n()),max:p(i(r))})}function D(){let[e,t]=(0,x.useState)(()=>p(n()));return(0,S.jsx)(y,{value:e,onChange:t,clearable:!1})}var O=[{value:`en-GB`,label:`English (United Kingdom)`},{value:`fr`,label:`Français`},{value:`de`,label:`Deutsch`},{value:`es`,label:`Español`},{value:`pt-BR`,label:`Português (Brasil)`},{value:`vi`,label:`Tiếng Việt`},{value:`th`,label:`ไทย`},{value:`ko`,label:`한국어`},{value:`zh-TW`,label:`繁體中文`},{value:`ar`,label:`العربية`},{value:`ar-EG`,label:`العربية (مصر)`}];function k(){let e=d(w),[t,i]=(0,x.useState)(`fr`),[f,h]=(0,x.useState)(()=>p(n())),_=a(f)??n();return(0,S.jsxs)(`div`,{style:{display:`grid`,justifyItems:`center`,gap:`var(--space-8)`},children:[(0,S.jsxs)(m,{style:{width:240},children:[(0,S.jsx)(r,{children:e.locale}),(0,S.jsxs)(s,{items:O,value:t,onValueChange:e=>{e!==null&&i(e)},children:[(0,S.jsx)(u,{children:(0,S.jsx)(l,{})}),(0,S.jsx)(c,{children:O.map(({value:e,label:t})=>(0,S.jsx)(g,{value:e,children:t},e))})]})]}),(0,S.jsxs)(`div`,{dir:t.startsWith(`ar`)?`rtl`:`ltr`,style:{display:`flex`,flexWrap:`wrap`,justifyContent:`center`,gap:`var(--space-8)`},children:[(0,S.jsx)(y,{locale:t,value:f,onChange:h}),(0,S.jsxs)(`div`,{style:{display:`grid`,alignContent:`start`,gap:`var(--space-5)`,width:220},children:[(0,S.jsx)(b,{label:e.date,locale:t,value:f,onChange:h}),(0,S.jsx)(o,{locale:t,at:new Date(_.year,_.month,_.day).getTime(),year:!0})]})]})]})}function A(){let e=d(w);return(0,S.jsxs)(f,{children:[(0,S.jsx)(_,{id:`basic`,code:{ja:`import { useState } from "react";
import { Calendar } from "./ui/calendar";
import { isoOf, today } from "./ui/calendar-days";

export function Basic() {
  const [date, setDate] = useState(() => isoOf(today()));
  return <Calendar value={date} onChange={setDate} />;
}`,zh:`import { useState } from "react";
import { Calendar } from "./ui/calendar";
import { isoOf, today } from "./ui/calendar-days";

export function Basic() {
  const [date, setDate] = useState(() => isoOf(today()));
  return <Calendar value={date} onChange={setDate} />;
}`,en:`import { useState } from "react";
import { Calendar } from "./ui/calendar";
import { isoOf, today } from "./ui/calendar-days";

export function Basic() {
  const [date, setDate] = useState(() => isoOf(today()));
  return <Calendar value={date} onChange={setDate} />;
}`},needs:[],title:e.basic,note:e.basicNote,of:T}),(0,S.jsx)(_,{id:`range`,code:{ja:`import { useState } from "react";
import { Calendar } from "./ui/calendar";
import { dayOf, isoOf, today } from "./ui/calendar-days";

export function Range() {
  const [date, setDate] = useState("");
  const inTwoWeeks = new Date();
  inTwoWeeks.setDate(inTwoWeeks.getDate() + 14);
  return (
    <Calendar
      value={date}
      onChange={setDate}
      min={isoOf(today())}
      max={isoOf(dayOf(inTwoWeeks))}
    />
  );
}`,zh:`import { useState } from "react";
import { Calendar } from "./ui/calendar";
import { dayOf, isoOf, today } from "./ui/calendar-days";

export function Range() {
  const [date, setDate] = useState("");
  const inTwoWeeks = new Date();
  inTwoWeeks.setDate(inTwoWeeks.getDate() + 14);
  return (
    <Calendar
      value={date}
      onChange={setDate}
      min={isoOf(today())}
      max={isoOf(dayOf(inTwoWeeks))}
    />
  );
}`,en:`import { useState } from "react";
import { Calendar } from "./ui/calendar";
import { dayOf, isoOf, today } from "./ui/calendar-days";

export function Range() {
  const [date, setDate] = useState("");
  const inTwoWeeks = new Date();
  inTwoWeeks.setDate(inTwoWeeks.getDate() + 14);
  return (
    <Calendar
      value={date}
      onChange={setDate}
      min={isoOf(today())}
      max={isoOf(dayOf(inTwoWeeks))}
    />
  );
}`},needs:[],title:e.range,note:e.rangeNote,of:E}),(0,S.jsx)(_,{id:`without-clear`,code:{ja:`import { useState } from "react";
import { Calendar } from "./ui/calendar";
import { isoOf, today } from "./ui/calendar-days";

export function WithoutClear() {
  const [date, setDate] = useState(() => isoOf(today()));
  return <Calendar value={date} onChange={setDate} clearable={false} />;
}`,zh:`import { useState } from "react";
import { Calendar } from "./ui/calendar";
import { isoOf, today } from "./ui/calendar-days";

export function WithoutClear() {
  const [date, setDate] = useState(() => isoOf(today()));
  return <Calendar value={date} onChange={setDate} clearable={false} />;
}`,en:`import { useState } from "react";
import { Calendar } from "./ui/calendar";
import { isoOf, today } from "./ui/calendar-days";

export function WithoutClear() {
  const [date, setDate] = useState(() => isoOf(today()));
  return <Calendar value={date} onChange={setDate} clearable={false} />;
}`},needs:[],title:e.noClear,of:D}),(0,S.jsx)(_,{id:`other-locales`,code:{ja:`import { useState } from "react";
import { Calendar } from "./ui/calendar";
import { isoOf, parseIso, today } from "./ui/calendar-days";
import { DatePicker } from "./ui/date-picker";
import { DayLabel } from "./ui/day-label";
import { Field, FieldLabel } from "./ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

const locales = [
  { value: "en-GB", label: "English (United Kingdom)" },
  { value: "fr", label: "Français" },
  { value: "de", label: "Deutsch" },
  { value: "es", label: "Español" },
  { value: "pt-BR", label: "Português (Brasil)" },
  { value: "vi", label: "Tiếng Việt" },
  { value: "th", label: "ไทย" },
  { value: "ko", label: "한국어" },
  { value: "zh-TW", label: "繁體中文" },
  { value: "ar", label: "العربية" },
  { value: "ar-EG", label: "العربية (مصر)" },
];

export function OtherLocales() {
  const [locale, setLocale] = useState("fr");
  const [date, setDate] = useState(() => isoOf(today()));
  const day = parseIso(date) ?? today();
  return (
    <div
      style={{ display: "grid", justifyItems: "center", gap: "var(--space-8)" }}
    >
      <Field style={{ width: 240 }}>
        <FieldLabel>言語と地域</FieldLabel>
        <Select
          items={locales}
          value={locale}
          onValueChange={(next) => {
            if (next !== null) setLocale(next);
          }}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {locales.map(({ value, label }) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      <div
        dir={locale.startsWith("ar") ? "rtl" : "ltr"}
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "var(--space-8)",
        }}
      >
        <Calendar locale={locale} value={date} onChange={setDate} />
        <div
          style={{
            display: "grid",
            alignContent: "start",
            gap: "var(--space-5)",
            width: 220,
          }}
        >
          <DatePicker
            label="日付"
            locale={locale}
            value={date}
            onChange={setDate}
          />
          <DayLabel
            locale={locale}
            at={new Date(day.year, day.month, day.day).getTime()}
            year
          />
        </div>
      </div>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Calendar } from "./ui/calendar";
import { isoOf, parseIso, today } from "./ui/calendar-days";
import { DatePicker } from "./ui/date-picker";
import { DayLabel } from "./ui/day-label";
import { Field, FieldLabel } from "./ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

const locales = [
  { value: "en-GB", label: "English (United Kingdom)" },
  { value: "fr", label: "Français" },
  { value: "de", label: "Deutsch" },
  { value: "es", label: "Español" },
  { value: "pt-BR", label: "Português (Brasil)" },
  { value: "vi", label: "Tiếng Việt" },
  { value: "th", label: "ไทย" },
  { value: "ko", label: "한국어" },
  { value: "zh-TW", label: "繁體中文" },
  { value: "ar", label: "العربية" },
  { value: "ar-EG", label: "العربية (مصر)" },
];

export function OtherLocales() {
  const [locale, setLocale] = useState("fr");
  const [date, setDate] = useState(() => isoOf(today()));
  const day = parseIso(date) ?? today();
  return (
    <div
      style={{ display: "grid", justifyItems: "center", gap: "var(--space-8)" }}
    >
      <Field style={{ width: 240 }}>
        <FieldLabel>语言与地区</FieldLabel>
        <Select
          items={locales}
          value={locale}
          onValueChange={(next) => {
            if (next !== null) setLocale(next);
          }}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {locales.map(({ value, label }) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      <div
        dir={locale.startsWith("ar") ? "rtl" : "ltr"}
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "var(--space-8)",
        }}
      >
        <Calendar locale={locale} value={date} onChange={setDate} />
        <div
          style={{
            display: "grid",
            alignContent: "start",
            gap: "var(--space-5)",
            width: 220,
          }}
        >
          <DatePicker
            label="日期"
            locale={locale}
            value={date}
            onChange={setDate}
          />
          <DayLabel
            locale={locale}
            at={new Date(day.year, day.month, day.day).getTime()}
            year
          />
        </div>
      </div>
    </div>
  );
}`,en:`import { useState } from "react";
import { Calendar } from "./ui/calendar";
import { isoOf, parseIso, today } from "./ui/calendar-days";
import { DatePicker } from "./ui/date-picker";
import { DayLabel } from "./ui/day-label";
import { Field, FieldLabel } from "./ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

const locales = [
  { value: "en-GB", label: "English (United Kingdom)" },
  { value: "fr", label: "Français" },
  { value: "de", label: "Deutsch" },
  { value: "es", label: "Español" },
  { value: "pt-BR", label: "Português (Brasil)" },
  { value: "vi", label: "Tiếng Việt" },
  { value: "th", label: "ไทย" },
  { value: "ko", label: "한국어" },
  { value: "zh-TW", label: "繁體中文" },
  { value: "ar", label: "العربية" },
  { value: "ar-EG", label: "العربية (مصر)" },
];

export function OtherLocales() {
  const [locale, setLocale] = useState("fr");
  const [date, setDate] = useState(() => isoOf(today()));
  const day = parseIso(date) ?? today();
  return (
    <div
      style={{ display: "grid", justifyItems: "center", gap: "var(--space-8)" }}
    >
      <Field style={{ width: 240 }}>
        <FieldLabel>Language and region</FieldLabel>
        <Select
          items={locales}
          value={locale}
          onValueChange={(next) => {
            if (next !== null) setLocale(next);
          }}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {locales.map(({ value, label }) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      <div
        dir={locale.startsWith("ar") ? "rtl" : "ltr"}
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "var(--space-8)",
        }}
      >
        <Calendar locale={locale} value={date} onChange={setDate} />
        <div
          style={{
            display: "grid",
            alignContent: "start",
            gap: "var(--space-5)",
            width: 220,
          }}
        >
          <DatePicker
            label="Date"
            locale={locale}
            value={date}
            onChange={setDate}
          />
          <DayLabel
            locale={locale}
            at={new Date(day.year, day.month, day.day).getTime()}
            year
          />
        </div>
      </div>
    </div>
  );
}`},needs:[`date-picker`,`day-label`,`field`,`select`],title:e.locales,note:e.localesNote,of:k})]})}export{A as default,C as meta};