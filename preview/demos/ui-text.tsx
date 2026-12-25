import { useState } from "react";
import { Button } from "../../registry/ui/button";
import {
  UiTextProvider,
  useUiLanguage,
  useUiText,
  type UiLanguage,
} from "../../registry/ui/ui-text";
import {
  Code,
  DemoRow,
  DemoSection,
  type DemoMeta,
  defineTexts,
  useTexts,
  uiLanguages,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "部品の文言", zh: "组件文字", en: "Component text" },
  group: "basics",
  order: 3,
};

const texts = defineTexts({
  ja: {
    each: "四つの言語",
    eachNote:
      "部品が自分で持つ文言です。翻訳ではなく、それぞれの言語で書いています。",
    change: "切り替えと置き換え",
    changeNote:
      "言語は UiTextProvider が決め、どの文言もプロパティで置き換えられます。",
    language: "言語",
    built: "元の文言",
    one: "一つだけ置き換え",
    without: "Provider なし",
  },
  zh: {
    each: "四种语言",
    eachNote: "组件自带的文字，各自按母语写成，不是翻译。",
    change: "切换与替换",
    changeNote: "由 UiTextProvider 决定语言，每一条都能用属性替换。",
    language: "语言",
    built: "自带",
    one: "替换一条",
    without: "没有 Provider",
  },
  en: {
    each: "Four languages",
    eachNote:
      "The words a component brings itself, written in each language rather than translated.",
    change: "Switching and replacing",
    changeNote:
      "UiTextProvider sets the language, and any text can be replaced by a prop.",
    language: "Language",
    built: "Built in",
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

export default function UiTextDemo() {
  const t = useTexts(texts);
  const [language, setLanguage] = useState<UiLanguage>("ja");
  return (
    <>
      <DemoSection title={t.each} note={t.eachNote}>
        {uiLanguages.map(([each, name]) => (
          <DemoRow key={each} label={name} lang={each}>
            <UiTextProvider language={each}>
              <Sample />
            </UiTextProvider>
          </DemoRow>
        ))}
      </DemoSection>

      <DemoSection title={t.change} note={t.changeNote}>
        <DemoRow label={t.language}>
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
        </DemoRow>
        <DemoRow label={t.built} lang={language}>
          <UiTextProvider language={language}>
            <Sample />
          </UiTextProvider>
        </DemoRow>
        <DemoRow label={t.one} lang={language}>
          <UiTextProvider language={language}>
            <Sample retryLabel={reload[language]} />
          </UiTextProvider>
        </DemoRow>
        <DemoRow label={t.without}>
          <Code>html lang</Code>
          <Code>
            <CurrentLanguage />
          </Code>
        </DemoRow>
      </DemoSection>
    </>
  );
}
