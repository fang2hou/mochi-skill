import{G as e,H as t,Hc as n,I as r,Jn as i,N as a,Q as o,Vc as s,Yn as c,Z as l,ii as u,it as d,ni as f,o as p,oc as m,rt as h,s as g,tt as _,z as v}from"./index-DhEqkKWZ.js";import{t as y}from"./calendar-DF7Pn7lq.js";import{t as b}from"./date-picker-n6qDovLa.js";var x=n(s(),1),S=m(),C={title:{ja:`カレンダー`,zh:`月历`,en:`Calendar`},group:`time`,order:3},w=f({ja:{page:`ページの言語`,pageNote:`月と曜日の名前、週の始まり、休日の色はページの言語に従います。月を替えても高さは変わらず、矢印キーで隣の月へ進めます。`,locales:`ほかの言語と地域`,localesNote:`ページと違う言語で見せるときだけ指定します。`,locale:`言語と地域`,date:`日付`,range:`選べる範囲`,rangeNote:`今日から二週間のあいだだけ選べます。`},zh:{page:`页面的语言`,pageNote:`月份与星期的名称、每周的第一天、休息日的颜色都随页面语言而定。翻月时高度不变，方向键可以跨月。`,locales:`其他语言与地区`,localesNote:`只有要显示与页面不同的语言时才需要指定。`,locale:`语言与地区`,date:`日期`,range:`范围`,rangeNote:`只能选今天起两周内的日期。`},en:{page:`Language of the page`,pageNote:`Month and weekday names, the first day of the week and the colour of days off follow the page. The height holds from month to month, and the arrow keys cross into the next.`,locales:`Other languages and regions`,localesNote:`Only needed to show a language other than that of the page.`,locale:`Language and region`,date:`Date`,range:`Range`,rangeNote:`Only the two weeks from today can be chosen.`}}),T=[{value:`en-GB`,label:`English (United Kingdom)`},{value:`fr`,label:`Français`},{value:`de`,label:`Deutsch`},{value:`es`,label:`Español`},{value:`pt-BR`,label:`Português (Brasil)`},{value:`vi`,label:`Tiếng Việt`},{value:`th`,label:`ไทย`},{value:`ko`,label:`한국어`},{value:`zh-TW`,label:`繁體中文`},{value:`ar`,label:`العربية`},{value:`ar-EG`,label:`العربية (مصر)`}],E=[`ar`,`ar-EG`];function D(e){let t=new Date;return t.setDate(t.getDate()+e),v(r(t))}function O(){let n=u(w),[r,s]=(0,x.useState)(()=>D(3)),[f,m]=(0,x.useState)(``),[v,C]=(0,x.useState)(`fr`),O=t(r)??e(),k=new Date(O.year,O.month,O.day).getTime();return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(g,{title:n.page,note:n.pageNote,code:{ja:`import { useState } from "react";
import { Calendar } from "./ui/calendar";
import { dayOf, isoOf } from "./ui/calendar-days";

function inDays(delta: number): string {
  const date = new Date();
  date.setDate(date.getDate() + delta);
  return isoOf(dayOf(date));
}

const [value, setValue] = useState(() => inDays(3));

<Calendar value={value} onChange={setValue} />`,zh:`import { useState } from "react";
import { Calendar } from "./ui/calendar";
import { dayOf, isoOf } from "./ui/calendar-days";

function inDays(delta: number): string {
  const date = new Date();
  date.setDate(date.getDate() + delta);
  return isoOf(dayOf(date));
}

const [value, setValue] = useState(() => inDays(3));

<Calendar value={value} onChange={setValue} />`,en:`import { useState } from "react";
import { Calendar } from "./ui/calendar";
import { dayOf, isoOf } from "./ui/calendar-days";

function inDays(delta: number): string {
  const date = new Date();
  date.setDate(date.getDate() + delta);
  return isoOf(dayOf(date));
}

const [value, setValue] = useState(() => inDays(3));

<Calendar value={value} onChange={setValue} />`},children:(0,S.jsx)(p,{children:(0,S.jsx)(y,{value:r,onChange:s})})}),(0,S.jsx)(g,{title:n.range,props:[`min`,`max`],note:n.rangeNote,code:{ja:`import { useState } from "react";
import { Calendar } from "./ui/calendar";
import { dayOf, isoOf } from "./ui/calendar-days";

function inDays(delta: number): string {
  const date = new Date();
  date.setDate(date.getDate() + delta);
  return isoOf(dayOf(date));
}

const [limited, setLimited] = useState("");

<Calendar
  value={limited}
  onChange={setLimited}
  min={inDays(0)}
  max={inDays(14)}
  clearable={false}
/>`,zh:`import { useState } from "react";
import { Calendar } from "./ui/calendar";
import { dayOf, isoOf } from "./ui/calendar-days";

function inDays(delta: number): string {
  const date = new Date();
  date.setDate(date.getDate() + delta);
  return isoOf(dayOf(date));
}

const [limited, setLimited] = useState("");

<Calendar
  value={limited}
  onChange={setLimited}
  min={inDays(0)}
  max={inDays(14)}
  clearable={false}
/>`,en:`import { useState } from "react";
import { Calendar } from "./ui/calendar";
import { dayOf, isoOf } from "./ui/calendar-days";

function inDays(delta: number): string {
  const date = new Date();
  date.setDate(date.getDate() + delta);
  return isoOf(dayOf(date));
}

const [limited, setLimited] = useState("");

<Calendar
  value={limited}
  onChange={setLimited}
  min={inDays(0)}
  max={inDays(14)}
  clearable={false}
/>`},children:(0,S.jsx)(p,{children:(0,S.jsx)(y,{value:f,onChange:m,min:D(0),max:D(14),clearable:!1})})}),(0,S.jsx)(g,{title:n.locales,props:[`locale`],note:n.localesNote,code:{ja:`import { useState } from "react";
import { Calendar } from "./ui/calendar";
import { dayOf, isoOf, parseIso, today } from "./ui/calendar-days";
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

const rightToLeft: readonly string[] = ["ar", "ar-EG"];

function inDays(delta: number): string {
  const date = new Date();
  date.setDate(date.getDate() + delta);
  return isoOf(dayOf(date));
}

const [value, setValue] = useState(() => inDays(3));
const [locale, setLocale] = useState("fr");
const day = parseIso(value) ?? today();
const shown = new Date(day.year, day.month, day.day).getTime();

<div>
  <Field>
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
        {locales.map((each) => (
          <SelectItem key={each.value} value={each.value}>
            {each.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  </Field>
  <div
    dir={rightToLeft.includes(locale) ? "rtl" : "ltr"}
  >
    <Calendar locale={locale} value={value} onChange={setValue} />
    <div>
      <DatePicker
        label="日付"
        locale={locale}
        value={value}
        onChange={setValue}
      />
      <DayLabel locale={locale} at={shown} year />
    </div>
  </div>
</div>`,zh:`import { useState } from "react";
import { Calendar } from "./ui/calendar";
import { dayOf, isoOf, parseIso, today } from "./ui/calendar-days";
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

const rightToLeft: readonly string[] = ["ar", "ar-EG"];

function inDays(delta: number): string {
  const date = new Date();
  date.setDate(date.getDate() + delta);
  return isoOf(dayOf(date));
}

const [value, setValue] = useState(() => inDays(3));
const [locale, setLocale] = useState("fr");
const day = parseIso(value) ?? today();
const shown = new Date(day.year, day.month, day.day).getTime();

<div>
  <Field>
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
        {locales.map((each) => (
          <SelectItem key={each.value} value={each.value}>
            {each.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  </Field>
  <div
    dir={rightToLeft.includes(locale) ? "rtl" : "ltr"}
  >
    <Calendar locale={locale} value={value} onChange={setValue} />
    <div>
      <DatePicker
        label="日期"
        locale={locale}
        value={value}
        onChange={setValue}
      />
      <DayLabel locale={locale} at={shown} year />
    </div>
  </div>
</div>`,en:`import { useState } from "react";
import { Calendar } from "./ui/calendar";
import { dayOf, isoOf, parseIso, today } from "./ui/calendar-days";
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

const rightToLeft: readonly string[] = ["ar", "ar-EG"];

function inDays(delta: number): string {
  const date = new Date();
  date.setDate(date.getDate() + delta);
  return isoOf(dayOf(date));
}

const [value, setValue] = useState(() => inDays(3));
const [locale, setLocale] = useState("fr");
const day = parseIso(value) ?? today();
const shown = new Date(day.year, day.month, day.day).getTime();

<div>
  <Field>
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
        {locales.map((each) => (
          <SelectItem key={each.value} value={each.value}>
            {each.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  </Field>
  <div
    dir={rightToLeft.includes(locale) ? "rtl" : "ltr"}
  >
    <Calendar locale={locale} value={value} onChange={setValue} />
    <div>
      <DatePicker
        label="Date"
        locale={locale}
        value={value}
        onChange={setValue}
      />
      <DayLabel locale={locale} at={shown} year />
    </div>
  </div>
</div>`},children:(0,S.jsxs)(`div`,{className:`pv-calendar-locales`,children:[(0,S.jsxs)(i,{className:`pv-calendar-side`,children:[(0,S.jsx)(c,{children:n.locale}),(0,S.jsxs)(l,{items:T,value:v,onValueChange:e=>{e!==null&&C(e)},children:[(0,S.jsx)(h,{children:(0,S.jsx)(d,{})}),(0,S.jsx)(o,{children:T.map(e=>(0,S.jsx)(_,{value:e.value,children:e.label},e.value))})]})]}),(0,S.jsxs)(`div`,{className:`pv-calendar-row`,dir:E.includes(v)?`rtl`:`ltr`,children:[(0,S.jsx)(y,{locale:v,value:r,onChange:s}),(0,S.jsxs)(`div`,{className:`pv-calendar-side`,children:[(0,S.jsx)(b,{label:n.date,locale:v,value:r,onChange:s}),(0,S.jsx)(a,{locale:v,at:k,year:!0})]})]})]})})]})}export{O as default,C as meta};