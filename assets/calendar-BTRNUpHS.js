import{$ as e,$n as t,F as n,Mc as r,R as i,Sl as a,V as o,W as s,ai as c,at as l,er as u,et as d,g as f,h as p,ot as m,q as h,rt as g,si as _,xl as v}from"./index-Bgmy5PBs.js";import{t as y}from"./calendar-D2oSO3zQ.js";import{t as b}from"./date-picker-D0-DKrI8.js";var x=a(v(),1),S=r(),C={title:{ja:`カレンダー`,zh:`月历`,en:`Calendar`},group:`time`,order:3},w=c({ja:{basic:`基本`,basicNote:`月と曜日の名前、週の始まり、休日の色はページの言語に従い、矢印キーで隣の月へ進めます。`,range:`選べる範囲`,rangeNote:`今日から二週間のあいだだけ選べます。`,noClear:`クリアを出さない`,locales:`ほかの言語と地域`,localesNote:`ページと違う言語で見せるときだけ指定します。`,locale:`言語と地域`,date:`日付`},zh:{basic:`基本用法`,basicNote:`月份与星期的名称、每周第一天、休息日颜色随页面语言而定，方向键可以跨月。`,range:`限定范围`,rangeNote:`只能选今天起两周内的日期。`,noClear:`不提供清除`,locales:`其他语言与地区`,localesNote:`只有要显示与页面不同的语言时才需要指定。`,locale:`语言与地区`,date:`日期`},en:{basic:`Basic`,basicNote:`Month and weekday names, the first day of the week and the days off follow the page, and the arrow keys cross into the next month.`,range:`Within a range`,rangeNote:`Only the two weeks from today can be chosen.`,noClear:`Without clearing`,locales:`Other languages and regions`,localesNote:`Only needed to show a language other than that of the page.`,locale:`Language and region`,date:`Date`}});function T(){let[e,t]=(0,x.useState)(()=>o(h()));return(0,S.jsx)(y,{value:e,onChange:t})}function E(){let[e,t]=(0,x.useState)(``),n=new Date;return n.setDate(n.getDate()+14),(0,S.jsx)(y,{value:e,onChange:t,min:o(h()),max:o(i(n))})}function D(){let[e,t]=(0,x.useState)(()=>o(h()));return(0,S.jsx)(y,{value:e,onChange:t,clearable:!1})}var O=[{value:`en-GB`,label:`English (United Kingdom)`},{value:`fr`,label:`Français`},{value:`de`,label:`Deutsch`},{value:`es`,label:`Español`},{value:`pt-BR`,label:`Português (Brasil)`},{value:`vi`,label:`Tiếng Việt`},{value:`th`,label:`ไทย`},{value:`ko`,label:`한국어`},{value:`zh-TW`,label:`繁體中文`},{value:`ar`,label:`العربية`},{value:`ar-EG`,label:`العربية (مصر)`}];function k(){let r=_(w),[i,a]=(0,x.useState)(`fr`),[c,f]=(0,x.useState)(()=>o(h())),p=s(c)??h();return(0,S.jsxs)(`div`,{style:{display:`grid`,justifyItems:`center`,gap:`var(--space-8)`},children:[(0,S.jsxs)(t,{style:{width:240},children:[(0,S.jsx)(u,{children:r.locale}),(0,S.jsxs)(e,{items:O,value:i,onValueChange:e=>{e!==null&&a(e)},children:[(0,S.jsx)(l,{children:(0,S.jsx)(m,{})}),(0,S.jsx)(d,{children:O.map(({value:e,label:t})=>(0,S.jsx)(g,{value:e,children:t},e))})]})]}),(0,S.jsxs)(`div`,{dir:i.startsWith(`ar`)?`rtl`:`ltr`,style:{display:`flex`,flexWrap:`wrap`,justifyContent:`center`,gap:`var(--space-8)`},children:[(0,S.jsx)(y,{locale:i,value:c,onChange:f}),(0,S.jsxs)(`div`,{style:{display:`grid`,alignContent:`start`,gap:`var(--space-5)`,width:220},children:[(0,S.jsx)(b,{label:r.date,locale:i,value:c,onChange:f}),(0,S.jsx)(n,{locale:i,at:new Date(p.year,p.month,p.day).getTime(),year:!0})]})]})]})}function A(){let e=_(w);return(0,S.jsxs)(f,{children:[(0,S.jsx)(p,{id:`basic`,code:{ja:`import { useState } from "react";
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
}`},needs:{parts:[],packages:[]},title:e.basic,note:e.basicNote,of:T}),(0,S.jsx)(p,{id:`range`,code:{ja:`import { useState } from "react";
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
}`},needs:{parts:[],packages:[]},title:e.range,note:e.rangeNote,of:E}),(0,S.jsx)(p,{id:`without-clear`,code:{ja:`import { useState } from "react";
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
}`},needs:{parts:[],packages:[]},title:e.noClear,of:D}),(0,S.jsx)(p,{id:`other-locales`,code:{ja:`import { useState } from "react";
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
}`},needs:{parts:[`date-picker`,`day-label`,`field`,`select`],packages:[]},title:e.locales,note:e.localesNote,of:k})]})}export{A as default,C as meta};