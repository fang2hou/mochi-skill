import { useState } from "react";
import { Button } from "../../registry/ui/button";
import {
  UiTextProvider,
  useUiLanguage,
  useUiText,
  type UiLanguage,
} from "../../registry/ui/ui-text";
import { DemoRow, DemoSection, type DemoMeta } from "../src/demo";

export const meta: DemoMeta = { title: "组件文字", group: "基础", order: 3 };

const languages: readonly (readonly [UiLanguage, string])[] = [
  ["ja", "日本語"],
  ["zh", "简体中文"],
  ["ko", "한국어"],
  ["en", "English"],
];

const texts = {
  ja: { close: "閉じる", previousMonth: "前の月", retry: "もう一度試す" },
  zh: { close: "关闭", previousMonth: "上个月", retry: "重试" },
  ko: { close: "닫기", previousMonth: "이전 달", retry: "다시 시도" },
  en: { close: "Close", previousMonth: "Previous month", retry: "Try again" },
};

function Sample({ retryLabel }: { readonly retryLabel?: string }) {
  const text = useUiText(texts, { retry: retryLabel });
  return (
    <>
      <Button tone="ghost">{text.close}</Button>
      <Button tone="ghost">{text.previousMonth}</Button>
      <Button tone="secondary">{text.retry}</Button>
    </>
  );
}

function CurrentLanguage() {
  return <code>{useUiLanguage()}</code>;
}

export default function UiTextDemo() {
  const [language, setLanguage] = useState<UiLanguage>("ja");
  return (
    <>
      <DemoSection title="三种语言" note="组件自带的文字，各自按母语写成">
        {languages.map(([each, name]) => (
          <DemoRow key={each} label={name}>
            <UiTextProvider language={each}>
              <Sample />
            </UiTextProvider>
          </DemoRow>
        ))}
      </DemoSection>

      <DemoSection
        title="切换与替换"
        note="UiTextProvider 决定语言；每一条都能用属性换掉"
      >
        <DemoRow label="语言">
          {languages.map(([each, name]) => (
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
        <DemoRow label="自带">
          <UiTextProvider language={language}>
            <Sample />
          </UiTextProvider>
        </DemoRow>
        <DemoRow label="替换一条">
          <UiTextProvider language={language}>
            <Sample retryLabel="再読み込み" />
          </UiTextProvider>
        </DemoRow>
        <DemoRow label="没有 Provider">
          <span>
            跟随 <code>&lt;html lang&gt;</code>，现在是 <CurrentLanguage />
          </span>
        </DemoRow>
      </DemoSection>
    </>
  );
}
