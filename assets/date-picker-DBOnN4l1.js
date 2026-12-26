import{Gc as e,Kc as t,Ui as n,ci as r,dr as i,fr as a,mr as o,oi as s,uc as c}from"./index-B9DE45x2.js";import{t as l}from"./date-picker-BRVnxvuv.js";var u=t(e(),1),d=c(),f={title:{ja:`日付の選択`,zh:`日期选择`,en:`Date picker`},group:`time`,order:4},p=s({ja:{langs:`言語`,langsNote:`書式も曜日もボタンの文字も、画面の言語に従います。`,disabled:`無効`,due:`期限`,scene:`期間を決める`,sceneNote:`終了日を開始日より前にはできません。`,start:`開始日`,end:`終了日`,open:`未定`},zh:{langs:`语言`,langsNote:`格式、星期和按钮文字都跟随界面语言。`,disabled:`禁用`,due:`截止日期`,scene:`选定一段日期`,sceneNote:`结束日不会早于开始日。`,start:`开始日期`,end:`结束日期`,open:`待定`},en:{langs:`Languages`,langsNote:`The format, the weekdays and the buttons follow the language of the page.`,disabled:`Disabled`,due:`Due date`,scene:`Setting a period`,sceneNote:`The end cannot come before the start.`,start:`Start date`,end:`End date`,open:`Not set`}}),m={ja:`期限`,zh:`截止日期`,ko:`마감일`,en:`Due date`};function h(){let e=r(p),[t,s]=(0,u.useState)(`2026-12-17`),[c,f]=(0,u.useState)(``),[h,g]=(0,u.useState)(`2026-12-07`),[_,v]=(0,u.useState)(`2026-12-25`);return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsxs)(a,{title:e.langs,note:e.langsNote,code:{ja:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";
import { type UiLanguage, UiTextProvider } from "./ui/ui-text";

const labels: Readonly<Record<UiLanguage, string>> = {
  ja: "期限",
  zh: "截止日期",
  ko: "마감일",
  en: "Due date",
};

const [value, setValue] = useState("2026-12-17");
const [empty, setEmpty] = useState("");

{uiLanguages.map(([language, name]) => (
  <UiTextProvider key={language} language={language}>
    
      <DatePicker
        label={labels[language]}
        value={value}
        onChange={setValue}
      />
      <DatePicker
        label={labels[language]}
        value={empty}
        onChange={setEmpty}
      />
    
  </UiTextProvider>
))}

  <DatePicker
    label="期限"
    value={value}
    onChange={setValue}
    disabled
  />`,zh:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";
import { type UiLanguage, UiTextProvider } from "./ui/ui-text";

const labels: Readonly<Record<UiLanguage, string>> = {
  ja: "期限",
  zh: "截止日期",
  ko: "마감일",
  en: "Due date",
};

const [value, setValue] = useState("2026-12-17");
const [empty, setEmpty] = useState("");

{uiLanguages.map(([language, name]) => (
  <UiTextProvider key={language} language={language}>
    
      <DatePicker
        label={labels[language]}
        value={value}
        onChange={setValue}
      />
      <DatePicker
        label={labels[language]}
        value={empty}
        onChange={setEmpty}
      />
    
  </UiTextProvider>
))}

  <DatePicker
    label="截止日期"
    value={value}
    onChange={setValue}
    disabled
  />`,en:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";
import { type UiLanguage, UiTextProvider } from "./ui/ui-text";

const labels: Readonly<Record<UiLanguage, string>> = {
  ja: "期限",
  zh: "截止日期",
  ko: "마감일",
  en: "Due date",
};

const [value, setValue] = useState("2026-12-17");
const [empty, setEmpty] = useState("");

{uiLanguages.map(([language, name]) => (
  <UiTextProvider key={language} language={language}>
    
      <DatePicker
        label={labels[language]}
        value={value}
        onChange={setValue}
      />
      <DatePicker
        label={labels[language]}
        value={empty}
        onChange={setEmpty}
      />
    
  </UiTextProvider>
))}

  <DatePicker
    label="Due date"
    value={value}
    onChange={setValue}
    disabled
  />`},children:[o.map(([e,r])=>(0,d.jsx)(n,{language:e,children:(0,d.jsxs)(i,{label:r,lang:e,children:[(0,d.jsx)(l,{label:m[e],value:t,onChange:s,className:`pv-date-picker-width`}),(0,d.jsx)(l,{label:m[e],value:c,onChange:f,className:`pv-date-picker-width`})]})},e)),(0,d.jsx)(i,{label:e.disabled,children:(0,d.jsx)(l,{label:e.due,value:t,onChange:s,disabled:!0,className:`pv-date-picker-width`})})]}),(0,d.jsx)(a,{title:e.scene,note:e.sceneNote,code:{ja:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

const [start, setStart] = useState("2026-12-07");
const [end, setEnd] = useState("2026-12-25");

<div>
  <div>
    <span className="ui-label">開始日</span>
    <DatePicker
      label="開始日"
      value={start}
      onChange={(next) => {
        setStart(next);
        if (end !== "" && next > end) setEnd(next);
      }}
      clearable={false}
    />
  </div>
  <div>
    <span className="ui-label">終了日</span>
    <DatePicker
      label="終了日"
      value={end}
      onChange={setEnd}
      min={start}
      placeholder="未定"
    />
  </div>
</div>`,zh:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

const [start, setStart] = useState("2026-12-07");
const [end, setEnd] = useState("2026-12-25");

<div>
  <div>
    <span className="ui-label">开始日期</span>
    <DatePicker
      label="开始日期"
      value={start}
      onChange={(next) => {
        setStart(next);
        if (end !== "" && next > end) setEnd(next);
      }}
      clearable={false}
    />
  </div>
  <div>
    <span className="ui-label">结束日期</span>
    <DatePicker
      label="结束日期"
      value={end}
      onChange={setEnd}
      min={start}
      placeholder="待定"
    />
  </div>
</div>`,en:`import { useState } from "react";
import { DatePicker } from "./ui/date-picker";

const [start, setStart] = useState("2026-12-07");
const [end, setEnd] = useState("2026-12-25");

<div>
  <div>
    <span className="ui-label">Start date</span>
    <DatePicker
      label="Start date"
      value={start}
      onChange={(next) => {
        setStart(next);
        if (end !== "" && next > end) setEnd(next);
      }}
      clearable={false}
    />
  </div>
  <div>
    <span className="ui-label">End date</span>
    <DatePicker
      label="End date"
      value={end}
      onChange={setEnd}
      min={start}
      placeholder="Not set"
    />
  </div>
</div>`},children:(0,d.jsxs)(`div`,{className:`pv-date-picker-scene`,children:[(0,d.jsxs)(`div`,{children:[(0,d.jsx)(`span`,{className:`ui-label`,children:e.start}),(0,d.jsx)(l,{label:e.start,value:h,onChange:e=>{g(e),_!==``&&e>_&&v(e)},clearable:!1})]}),(0,d.jsxs)(`div`,{children:[(0,d.jsx)(`span`,{className:`ui-label`,children:e.end}),(0,d.jsx)(l,{label:e.end,value:_,onChange:v,min:h,placeholder:e.open})]})]})})]})}export{h as default,f as meta};