import{$c as e,Fs as t,Gi as n,Ji as r,Ki as i,Qc as a,ci as o,dr as s,fr as c,pc as l,ui as u}from"./index-BarDOCiV.js";import{t as d}from"./toggle-pAostxUf.js";import{t as f}from"./toggle-group-BkobDSME.js";var p=e(a(),1),m=l(),h={title:{ja:`部品の文言`,zh:`组件文字`,en:`Component text`},group:`basics`,order:3},g=o({ja:{reload:`再読み込み`,each:`四つの言語`,eachNote:`部品が自分で持つ文言です。翻訳ではなく、それぞれの言語で書いています。`,change:`切り替えと置き換え`,changeNote:`言語は UiTextProvider が決め、どの文言もプロパティで置き換えられます。`,language:`言語`,one:`一つだけ置き換え`,without:`Provider なし`},zh:{reload:`重新加载`,each:`四种语言`,eachNote:`组件自带的文字，各自按母语写成，不是翻译。`,change:`切换与替换`,changeNote:`由 UiTextProvider 决定语言，每一条都能用属性替换。`,language:`语言`,one:`替换一条`,without:`没有 Provider`},en:{reload:`Reload`,each:`Four languages`,eachNote:`The words a component brings itself, written in each language rather than translated.`,change:`Switching and replacing`,changeNote:`UiTextProvider sets the language, and any text can be replaced by a prop.`,language:`Language`,one:`One replaced`,without:`Without a provider`}}),_={ja:{close:`閉じる`,previousMonth:`前の月`,retry:`もう一度試す`},zh:{close:`关闭`,previousMonth:`上个月`,retry:`重试`},ko:{close:`닫기`,previousMonth:`이전 달`,retry:`다시 시도`},en:{close:`Close`,previousMonth:`Previous month`,retry:`Try again`}};function v({retryLabel:e}){let n=r(_,{retry:e});return(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(t,{tone:`ghost`,children:n.close}),(0,m.jsx)(t,{tone:`ghost`,children:n.previousMonth}),(0,m.jsx)(t,{tone:`secondary`,children:n.retry})]})}function y(){return(0,m.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`auto minmax(0, 1fr)`,alignItems:`center`,gap:`var(--space-5) var(--space-8)`},children:[(0,m.jsx)(`span`,{children:`日本語`}),(0,m.jsx)(n,{language:`ja`,children:(0,m.jsx)(`div`,{lang:`ja`,style:{display:`flex`,flexWrap:`wrap`,gap:`var(--space-5)`},children:(0,m.jsx)(v,{})})}),(0,m.jsx)(`span`,{children:`中文`}),(0,m.jsx)(n,{language:`zh`,children:(0,m.jsx)(`div`,{lang:`zh`,style:{display:`flex`,flexWrap:`wrap`,gap:`var(--space-5)`},children:(0,m.jsx)(v,{})})}),(0,m.jsx)(`span`,{children:`한국어`}),(0,m.jsx)(n,{language:`ko`,children:(0,m.jsx)(`div`,{lang:`ko`,style:{display:`flex`,flexWrap:`wrap`,gap:`var(--space-5)`},children:(0,m.jsx)(v,{})})}),(0,m.jsx)(`span`,{children:`English`}),(0,m.jsx)(n,{language:`en`,children:(0,m.jsx)(`div`,{lang:`en`,style:{display:`flex`,flexWrap:`wrap`,gap:`var(--space-5)`},children:(0,m.jsx)(v,{})})})]})}function b(){let e=u(g),[t,r]=(0,p.useState)(`ja`);return(0,m.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-8)`,justifyItems:`center`},children:[(0,m.jsxs)(f,{label:e.language,value:[t],onValueChange:([e])=>e&&r(e),children:[(0,m.jsx)(d,{value:`ja`,children:`日本語`}),(0,m.jsx)(d,{value:`zh`,children:`中文`}),(0,m.jsx)(d,{value:`ko`,children:`한국어`}),(0,m.jsx)(d,{value:`en`,children:`English`})]}),(0,m.jsx)(n,{language:t,children:(0,m.jsx)(`div`,{lang:t,style:{display:`flex`,flexWrap:`wrap`,gap:`var(--space-5)`},children:(0,m.jsx)(v,{})})})]})}function x(){let e=u(g);return(0,m.jsx)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`var(--space-5)`},children:(0,m.jsx)(v,{retryLabel:e.reload})})}function S(){return i()}function C(){return(0,m.jsxs)(`p`,{style:{margin:0},children:[(0,m.jsx)(`code`,{children:`html lang`}),` `,(0,m.jsx)(`code`,{children:(0,m.jsx)(S,{})})]})}function w(){let e=u(g);return(0,m.jsxs)(c,{children:[(0,m.jsx)(s,{id:`four-languages`,code:{ja:`import { Button } from "./ui/button";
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

export function FourLanguages() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "auto minmax(0, 1fr)",
        alignItems: "center",
        gap: "var(--space-5) var(--space-8)",
      }}
    >
      <span>日本語</span>
      <UiTextProvider language="ja">
        <div
          lang="ja"
          style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}
        >
          <Sample />
        </div>
      </UiTextProvider>
      <span>中文</span>
      <UiTextProvider language="zh">
        <div
          lang="zh"
          style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}
        >
          <Sample />
        </div>
      </UiTextProvider>
      <span>한국어</span>
      <UiTextProvider language="ko">
        <div
          lang="ko"
          style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}
        >
          <Sample />
        </div>
      </UiTextProvider>
      <span>English</span>
      <UiTextProvider language="en">
        <div
          lang="en"
          style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}
        >
          <Sample />
        </div>
      </UiTextProvider>
    </div>
  );
}`,zh:`import { Button } from "./ui/button";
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

export function FourLanguages() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "auto minmax(0, 1fr)",
        alignItems: "center",
        gap: "var(--space-5) var(--space-8)",
      }}
    >
      <span>日本語</span>
      <UiTextProvider language="ja">
        <div
          lang="ja"
          style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}
        >
          <Sample />
        </div>
      </UiTextProvider>
      <span>中文</span>
      <UiTextProvider language="zh">
        <div
          lang="zh"
          style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}
        >
          <Sample />
        </div>
      </UiTextProvider>
      <span>한국어</span>
      <UiTextProvider language="ko">
        <div
          lang="ko"
          style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}
        >
          <Sample />
        </div>
      </UiTextProvider>
      <span>English</span>
      <UiTextProvider language="en">
        <div
          lang="en"
          style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}
        >
          <Sample />
        </div>
      </UiTextProvider>
    </div>
  );
}`,en:`import { Button } from "./ui/button";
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

export function FourLanguages() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "auto minmax(0, 1fr)",
        alignItems: "center",
        gap: "var(--space-5) var(--space-8)",
      }}
    >
      <span>日本語</span>
      <UiTextProvider language="ja">
        <div
          lang="ja"
          style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}
        >
          <Sample />
        </div>
      </UiTextProvider>
      <span>中文</span>
      <UiTextProvider language="zh">
        <div
          lang="zh"
          style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}
        >
          <Sample />
        </div>
      </UiTextProvider>
      <span>한국어</span>
      <UiTextProvider language="ko">
        <div
          lang="ko"
          style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}
        >
          <Sample />
        </div>
      </UiTextProvider>
      <span>English</span>
      <UiTextProvider language="en">
        <div
          lang="en"
          style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}
        >
          <Sample />
        </div>
      </UiTextProvider>
    </div>
  );
}`},needs:{parts:[`button`],packages:[]},title:e.each,note:e.eachNote,of:y}),(0,m.jsx)(s,{id:`switching`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { Toggle } from "./ui/toggle";
import { ToggleGroup } from "./ui/toggle-group";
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

export function Switching() {
  const [language, setLanguage] = useState("ja");
  return (
    <div
      style={{ display: "grid", gap: "var(--space-8)", justifyItems: "center" }}
    >
      <ToggleGroup
        label="言語"
        value={[language]}
        onValueChange={([next]) => next && setLanguage(next)}
      >
        <Toggle value="ja">日本語</Toggle>
        <Toggle value="zh">中文</Toggle>
        <Toggle value="ko">한국어</Toggle>
        <Toggle value="en">English</Toggle>
      </ToggleGroup>
      <UiTextProvider language={language}>
        <div
          lang={language}
          style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}
        >
          <Sample />
        </div>
      </UiTextProvider>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { Toggle } from "./ui/toggle";
import { ToggleGroup } from "./ui/toggle-group";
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

export function Switching() {
  const [language, setLanguage] = useState("ja");
  return (
    <div
      style={{ display: "grid", gap: "var(--space-8)", justifyItems: "center" }}
    >
      <ToggleGroup
        label="语言"
        value={[language]}
        onValueChange={([next]) => next && setLanguage(next)}
      >
        <Toggle value="ja">日本語</Toggle>
        <Toggle value="zh">中文</Toggle>
        <Toggle value="ko">한국어</Toggle>
        <Toggle value="en">English</Toggle>
      </ToggleGroup>
      <UiTextProvider language={language}>
        <div
          lang={language}
          style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}
        >
          <Sample />
        </div>
      </UiTextProvider>
    </div>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { Toggle } from "./ui/toggle";
import { ToggleGroup } from "./ui/toggle-group";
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

export function Switching() {
  const [language, setLanguage] = useState("ja");
  return (
    <div
      style={{ display: "grid", gap: "var(--space-8)", justifyItems: "center" }}
    >
      <ToggleGroup
        label="Language"
        value={[language]}
        onValueChange={([next]) => next && setLanguage(next)}
      >
        <Toggle value="ja">日本語</Toggle>
        <Toggle value="zh">中文</Toggle>
        <Toggle value="ko">한국어</Toggle>
        <Toggle value="en">English</Toggle>
      </ToggleGroup>
      <UiTextProvider language={language}>
        <div
          lang={language}
          style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}
        >
          <Sample />
        </div>
      </UiTextProvider>
    </div>
  );
}`},needs:{parts:[`button`,`toggle`,`toggle-group`],packages:[]},title:e.change,note:e.changeNote,of:b}),(0,m.jsx)(s,{id:`replacing`,code:{ja:`import { Button } from "./ui/button";
import { useUiText } from "./ui/ui-text";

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

export function Replacing() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Sample retryLabel="再読み込み" />
    </div>
  );
}`,zh:`import { Button } from "./ui/button";
import { useUiText } from "./ui/ui-text";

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

export function Replacing() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Sample retryLabel="重新加载" />
    </div>
  );
}`,en:`import { Button } from "./ui/button";
import { useUiText } from "./ui/ui-text";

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

export function Replacing() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Sample retryLabel="Reload" />
    </div>
  );
}`},needs:{parts:[`button`],packages:[]},title:e.one,of:x}),(0,m.jsx)(s,{id:`without-provider`,code:{ja:`import { useUiLanguage } from "./ui/ui-text";

function CurrentLanguage() {
  return useUiLanguage();
}

export function WithoutProvider() {
  return (
    <p style={{ margin: 0 }}>
      <code>html lang</code>{" "}
      <code>
        <CurrentLanguage />
      </code>
    </p>
  );
}`,zh:`import { useUiLanguage } from "./ui/ui-text";

function CurrentLanguage() {
  return useUiLanguage();
}

export function WithoutProvider() {
  return (
    <p style={{ margin: 0 }}>
      <code>html lang</code>{" "}
      <code>
        <CurrentLanguage />
      </code>
    </p>
  );
}`,en:`import { useUiLanguage } from "./ui/ui-text";

function CurrentLanguage() {
  return useUiLanguage();
}

export function WithoutProvider() {
  return (
    <p style={{ margin: 0 }}>
      <code>html lang</code>{" "}
      <code>
        <CurrentLanguage />
      </code>
    </p>
  );
}`},needs:{parts:[],packages:[]},title:e.without,of:C})]})}export{w as default,h as meta};