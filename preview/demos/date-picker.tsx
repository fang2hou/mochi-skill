import { useState } from "react";
import { DatePicker } from "../../registry/ui/date-picker";
import { type UiLanguage, UiTextProvider } from "../../registry/ui/ui-text";
import {
  type DemoMeta,
  DemoRow,
  DemoSection,
  defineTexts,
  useTexts,
  uiLanguages,
} from "../src/demo";
import "./date-picker.css";

export const meta: DemoMeta = {
  title: { ja: "日付の選択", zh: "日期选择", en: "Date picker" },
  group: "time",
  order: 4,
};

const texts = defineTexts({
  ja: {
    langs: "言語",
    langsNote: "書式も曜日もボタンの文字も、画面の言語に従います。",
    disabled: "無効",
    due: "期限",
    scene: "期間を決める",
    sceneNote: "終了日を開始日より前にはできません。",
    start: "開始日",
    end: "終了日",
    open: "未定",
  },
  zh: {
    langs: "语言",
    langsNote: "格式、星期和按钮文字都跟随界面语言。",
    disabled: "禁用",
    due: "截止日期",
    scene: "选定一段日期",
    sceneNote: "结束日不会早于开始日。",
    start: "开始日期",
    end: "结束日期",
    open: "待定",
  },
  en: {
    langs: "Languages",
    langsNote:
      "The format, the weekdays and the buttons follow the language of the page.",
    disabled: "Disabled",
    due: "Due date",
    scene: "Setting a period",
    sceneNote: "The end cannot come before the start.",
    start: "Start date",
    end: "End date",
    open: "Not set",
  },
});

const labels: Readonly<Record<UiLanguage, string>> = {
  ja: "期限",
  zh: "截止日期",
  ko: "마감일",
  en: "Due date",
};

export default function DatePickerDemo() {
  const t = useTexts(texts);
  const [value, setValue] = useState("2026-12-17");
  const [empty, setEmpty] = useState("");
  const [start, setStart] = useState("2026-12-07");
  const [end, setEnd] = useState("2026-12-25");
  return (
    <>
      <DemoSection title={t.langs} note={t.langsNote}>
        {uiLanguages.map(([language, name]) => (
          <UiTextProvider key={language} language={language}>
            <DemoRow label={name} lang={language}>
              <DatePicker
                label={labels[language]}
                value={value}
                onChange={setValue}
                className="pv-date-picker-width"
              />
              <DatePicker
                label={labels[language]}
                value={empty}
                onChange={setEmpty}
                className="pv-date-picker-width"
              />
            </DemoRow>
          </UiTextProvider>
        ))}
        <DemoRow label={t.disabled}>
          <DatePicker
            label={t.due}
            value={value}
            onChange={setValue}
            disabled
            className="pv-date-picker-width"
          />
        </DemoRow>
      </DemoSection>
      <DemoSection title={t.scene} note={t.sceneNote}>
        <div className="pv-date-picker-scene">
          <div>
            <span className="ui-label">{t.start}</span>
            <DatePicker
              label={t.start}
              value={start}
              onChange={(next) => {
                setStart(next);
                if (end !== "" && next > end) setEnd(next);
              }}
              clearable={false}
            />
          </div>
          <div>
            <span className="ui-label">{t.end}</span>
            <DatePicker
              label={t.end}
              value={end}
              onChange={setEnd}
              min={start}
              placeholder={t.open}
            />
          </div>
        </div>
      </DemoSection>
    </>
  );
}
