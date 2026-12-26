import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { Toggle } from "../../registry/ui/toggle";
import { ToggleGroup } from "../../registry/ui/toggle-group";
import {
  UiTextProvider,
  useUiLanguage,
  useUiText,
} from "../../registry/ui/ui-text";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "部品の文言", zh: "组件文字", en: "Component text" },
  group: "basics",
  order: 3,
};

const texts = defineTexts({
  ja: {
    reload: "再読み込み",
    each: "四つの言語",
    eachNote:
      "部品が自分で持つ文言です。翻訳ではなく、それぞれの言語で書いています。",
    change: "切り替えと置き換え",
    changeNote:
      "言語は UiTextProvider が決め、どの文言もプロパティで置き換えられます。",
    language: "言語",
    one: "一つだけ置き換え",
    without: "Provider なし",
  },
  zh: {
    reload: "重新加载",
    each: "四种语言",
    eachNote: "组件自带的文字，各自按母语写成，不是翻译。",
    change: "切换与替换",
    changeNote: "由 UiTextProvider 决定语言，每一条都能用属性替换。",
    language: "语言",
    one: "替换一条",
    without: "没有 Provider",
  },
  en: {
    reload: "Reload",
    each: "Four languages",
    eachNote:
      "The words a component brings itself, written in each language rather than translated.",
    change: "Switching and replacing",
    changeNote:
      "UiTextProvider sets the language, and any text can be replaced by a prop.",
    language: "Language",
    one: "One replaced",
    without: "Without a provider",
  },
});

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

function FourLanguages() {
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
}

function Switching() {
  const t = useTexts(texts);
  const [language, setLanguage] = useState("ja");
  return (
    <div
      style={{ display: "grid", gap: "var(--space-8)", justifyItems: "center" }}
    >
      <ToggleGroup
        label={t.language}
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
}

function Replacing() {
  const t = useTexts(texts);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Sample retryLabel={t.reload} />
    </div>
  );
}

function CurrentLanguage() {
  return useUiLanguage();
}

function WithoutProvider() {
  return (
    <p style={{ margin: 0 }}>
      <code>html lang</code>{" "}
      <code>
        <CurrentLanguage />
      </code>
    </p>
  );
}

export default function UiTextDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.each} note={t.eachNote} of={FourLanguages} />
      <Example title={t.change} note={t.changeNote} of={Switching} />
      <Example title={t.one} of={Replacing} />
      <Example title={t.without} of={WithoutProvider} />
    </Examples>
  );
}
