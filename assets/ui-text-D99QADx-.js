import{Gc as e,Kc as t,Ki as n,Ms as r,Ui as i,Wi as a,ci as o,gr as s,lr as c,mr as l,oi as u,pr as d,uc as f}from"./index-DxttYhgb.js";var p=t(e(),1),m=f(),h={title:{ja:`部品の文言`,zh:`组件文字`,en:`Component text`},group:`basics`,order:3},g=u({ja:{each:`四つの言語`,eachNote:`部品が自分で持つ文言です。翻訳ではなく、それぞれの言語で書いています。`,change:`切り替えと置き換え`,changeNote:`言語は UiTextProvider が決め、どの文言もプロパティで置き換えられます。`,language:`言語`,built:`元の文言`,one:`一つだけ置き換え`,without:`Provider なし`},zh:{each:`四种语言`,eachNote:`组件自带的文字，各自按母语写成，不是翻译。`,change:`切换与替换`,changeNote:`由 UiTextProvider 决定语言，每一条都能用属性替换。`,language:`语言`,built:`自带`,one:`替换一条`,without:`没有 Provider`},en:{each:`Four languages`,eachNote:`The words a component brings itself, written in each language rather than translated.`,change:`Switching and replacing`,changeNote:`UiTextProvider sets the language, and any text can be replaced by a prop.`,language:`Language`,built:`Built in`,one:`One replaced`,without:`Without a provider`}}),_={ja:{close:`閉じる`,previousMonth:`前の月`,retry:`もう一度試す`},zh:{close:`关闭`,previousMonth:`上个月`,retry:`重试`},ko:{close:`닫기`,previousMonth:`이전 달`,retry:`다시 시도`},en:{close:`Close`,previousMonth:`Previous month`,retry:`Try again`}},v={ja:`再読み込み`,zh:`重新加载`,ko:`새로고침`,en:`Reload`};function y({retryLabel:e}){let t=n(_,{retry:e});return(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(r,{tone:`ghost`,children:t.close}),(0,m.jsx)(r,{tone:`ghost`,children:t.previousMonth}),(0,m.jsx)(r,{tone:`secondary`,children:t.retry})]})}function b(){return a()}function x(){let e=o(g),[t,n]=(0,p.useState)(`ja`);return(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(l,{title:e.each,note:e.eachNote,code:{ja:`import { Button } from "./ui/button";
import { UiTextProvider, useUiText } from "./ui/ui-text";

const own = {
  ja: { close: "閉じる", previousMonth: "前の月", retry: "もう一度試す" },
  zh: { close: "关闭", previousMonth: "上个月", retry: "重试" },
  ko: { close: "닫기", previousMonth: "이전 달", retry: "다시 시도" },
  en: { close: "Close", previousMonth: "Previous month", retry: "Try again" },
};

function Sample({ retryLabel }: { readonly retryLabel?: string }) {
  const text = useUiText(own, { retry: retryLabel });
  return (
    <>
      <Button tone="ghost">{text.close}</Button>
      <Button tone="ghost">{text.previousMonth}</Button>
      <Button tone="secondary">{text.retry}</Button>
    </>
  );
}

{uiLanguages.map(([each, name]) => (
  <div key={each}>
    <UiTextProvider language={each}>
      <Sample />
    </UiTextProvider>
  </div>
))}`,zh:`import { Button } from "./ui/button";
import { UiTextProvider, useUiText } from "./ui/ui-text";

const own = {
  ja: { close: "閉じる", previousMonth: "前の月", retry: "もう一度試す" },
  zh: { close: "关闭", previousMonth: "上个月", retry: "重试" },
  ko: { close: "닫기", previousMonth: "이전 달", retry: "다시 시도" },
  en: { close: "Close", previousMonth: "Previous month", retry: "Try again" },
};

function Sample({ retryLabel }: { readonly retryLabel?: string }) {
  const text = useUiText(own, { retry: retryLabel });
  return (
    <>
      <Button tone="ghost">{text.close}</Button>
      <Button tone="ghost">{text.previousMonth}</Button>
      <Button tone="secondary">{text.retry}</Button>
    </>
  );
}

{uiLanguages.map(([each, name]) => (
  <div key={each}>
    <UiTextProvider language={each}>
      <Sample />
    </UiTextProvider>
  </div>
))}`,en:`import { Button } from "./ui/button";
import { UiTextProvider, useUiText } from "./ui/ui-text";

const own = {
  ja: { close: "閉じる", previousMonth: "前の月", retry: "もう一度試す" },
  zh: { close: "关闭", previousMonth: "上个月", retry: "重试" },
  ko: { close: "닫기", previousMonth: "이전 달", retry: "다시 시도" },
  en: { close: "Close", previousMonth: "Previous month", retry: "Try again" },
};

function Sample({ retryLabel }: { readonly retryLabel?: string }) {
  const text = useUiText(own, { retry: retryLabel });
  return (
    <>
      <Button tone="ghost">{text.close}</Button>
      <Button tone="ghost">{text.previousMonth}</Button>
      <Button tone="secondary">{text.retry}</Button>
    </>
  );
}

{uiLanguages.map(([each, name]) => (
  <div key={each}>
    <UiTextProvider language={each}>
      <Sample />
    </UiTextProvider>
  </div>
))}`},children:s.map(([e,t])=>(0,m.jsx)(d,{label:t,lang:e,children:(0,m.jsx)(i,{language:e,children:(0,m.jsx)(y,{})})},e))}),(0,m.jsxs)(l,{title:e.change,note:e.changeNote,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import {
  UiTextProvider,
  useUiLanguage,
  useUiText,
  type UiLanguage,
} from "./ui/ui-text";

const own = {
  ja: { close: "閉じる", previousMonth: "前の月", retry: "もう一度試す" },
  zh: { close: "关闭", previousMonth: "上个月", retry: "重试" },
  ko: { close: "닫기", previousMonth: "이전 달", retry: "다시 시도" },
  en: { close: "Close", previousMonth: "Previous month", retry: "Try again" },
};

const reload: Readonly<Record<UiLanguage, string>> = {
  ja: "再読み込み",
  zh: "重新加载",
  ko: "새로고침",
  en: "Reload",
};

function Sample({ retryLabel }: { readonly retryLabel?: string }) {
  const text = useUiText(own, { retry: retryLabel });
  return (
    <>
      <Button tone="ghost">{text.close}</Button>
      <Button tone="ghost">{text.previousMonth}</Button>
      <Button tone="secondary">{text.retry}</Button>
    </>
  );
}

function CurrentLanguage() {
  return useUiLanguage();
}

const [language, setLanguage] = useState<UiLanguage>("ja");

{uiLanguages.map(([each, name]) => (
  <Button
    key={each}
    tone={language === each ? "secondary" : "plain"}
    size="small"
    aria-pressed={language === each}
    onClick={() => setLanguage(each)}
  >
    {name}
  </Button>
))}

<UiTextProvider language={language}>
  <Sample />
</UiTextProvider>

<UiTextProvider language={language}>
  <Sample retryLabel={reload[language]} />
</UiTextProvider>

<Code>html lang</Code>
<Code>
  <CurrentLanguage />
</Code>`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import {
  UiTextProvider,
  useUiLanguage,
  useUiText,
  type UiLanguage,
} from "./ui/ui-text";

const own = {
  ja: { close: "閉じる", previousMonth: "前の月", retry: "もう一度試す" },
  zh: { close: "关闭", previousMonth: "上个月", retry: "重试" },
  ko: { close: "닫기", previousMonth: "이전 달", retry: "다시 시도" },
  en: { close: "Close", previousMonth: "Previous month", retry: "Try again" },
};

const reload: Readonly<Record<UiLanguage, string>> = {
  ja: "再読み込み",
  zh: "重新加载",
  ko: "새로고침",
  en: "Reload",
};

function Sample({ retryLabel }: { readonly retryLabel?: string }) {
  const text = useUiText(own, { retry: retryLabel });
  return (
    <>
      <Button tone="ghost">{text.close}</Button>
      <Button tone="ghost">{text.previousMonth}</Button>
      <Button tone="secondary">{text.retry}</Button>
    </>
  );
}

function CurrentLanguage() {
  return useUiLanguage();
}

const [language, setLanguage] = useState<UiLanguage>("ja");

{uiLanguages.map(([each, name]) => (
  <Button
    key={each}
    tone={language === each ? "secondary" : "plain"}
    size="small"
    aria-pressed={language === each}
    onClick={() => setLanguage(each)}
  >
    {name}
  </Button>
))}

<UiTextProvider language={language}>
  <Sample />
</UiTextProvider>

<UiTextProvider language={language}>
  <Sample retryLabel={reload[language]} />
</UiTextProvider>

<Code>html lang</Code>
<Code>
  <CurrentLanguage />
</Code>`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import {
  UiTextProvider,
  useUiLanguage,
  useUiText,
  type UiLanguage,
} from "./ui/ui-text";

const own = {
  ja: { close: "閉じる", previousMonth: "前の月", retry: "もう一度試す" },
  zh: { close: "关闭", previousMonth: "上个月", retry: "重试" },
  ko: { close: "닫기", previousMonth: "이전 달", retry: "다시 시도" },
  en: { close: "Close", previousMonth: "Previous month", retry: "Try again" },
};

const reload: Readonly<Record<UiLanguage, string>> = {
  ja: "再読み込み",
  zh: "重新加载",
  ko: "새로고침",
  en: "Reload",
};

function Sample({ retryLabel }: { readonly retryLabel?: string }) {
  const text = useUiText(own, { retry: retryLabel });
  return (
    <>
      <Button tone="ghost">{text.close}</Button>
      <Button tone="ghost">{text.previousMonth}</Button>
      <Button tone="secondary">{text.retry}</Button>
    </>
  );
}

function CurrentLanguage() {
  return useUiLanguage();
}

const [language, setLanguage] = useState<UiLanguage>("ja");

{uiLanguages.map(([each, name]) => (
  <Button
    key={each}
    tone={language === each ? "secondary" : "plain"}
    size="small"
    aria-pressed={language === each}
    onClick={() => setLanguage(each)}
  >
    {name}
  </Button>
))}

<UiTextProvider language={language}>
  <Sample />
</UiTextProvider>

<UiTextProvider language={language}>
  <Sample retryLabel={reload[language]} />
</UiTextProvider>

<Code>html lang</Code>
<Code>
  <CurrentLanguage />
</Code>`},children:[(0,m.jsx)(d,{label:e.language,children:s.map(([e,i])=>(0,m.jsx)(r,{tone:t===e?`secondary`:`plain`,size:`small`,"aria-pressed":t===e,onClick:()=>n(e),children:i},e))}),(0,m.jsx)(d,{label:e.built,lang:t,children:(0,m.jsx)(i,{language:t,children:(0,m.jsx)(y,{})})}),(0,m.jsx)(d,{label:e.one,lang:t,children:(0,m.jsx)(i,{language:t,children:(0,m.jsx)(y,{retryLabel:v[t]})})}),(0,m.jsxs)(d,{label:e.without,children:[(0,m.jsx)(c,{children:`html lang`}),(0,m.jsx)(c,{children:(0,m.jsx)(b,{})})]})]})]})}export{x as default,h as meta};