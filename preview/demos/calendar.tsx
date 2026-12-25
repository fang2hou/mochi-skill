import { useState } from "react";
import { Calendar } from "../../registry/ui/calendar";
import { dayOf, isoOf } from "../../registry/ui/calendar-days";
import { UiTextProvider } from "../../registry/ui/ui-text";
import {
  type DemoMeta,
  DemoRow,
  DemoSection,
  defineTexts,
  useTexts,
  uiLanguages,
} from "../src/demo";
import "./calendar.css";

export const meta: DemoMeta = {
  title: { ja: "カレンダー", zh: "月历", en: "Calendar" },
  group: "time",
  order: 3,
};

const texts = defineTexts({
  ja: {
    langs: "言語",
    langsNote:
      "週の始まりと休日の色は言語に従います。月を替えても高さは変わらず、矢印キーで隣の月へ進めます。",
    range: "選べる範囲",
    rangeNote: "今日から二週間のあいだだけ選べます。",
  },
  zh: {
    langs: "语言",
    langsNote:
      "每周的第一天与休息日的颜色随语言而定。翻月时高度不变，方向键可以跨月。",
    range: "范围",
    rangeNote: "只能选今天起两周内的日期。",
  },
  en: {
    langs: "Languages",
    langsNote:
      "The first day of the week and the colour of days off follow the language. The height holds from month to month, and the arrow keys cross into the next.",
    range: "Range",
    rangeNote: "Only the two weeks from today can be chosen.",
  },
});

function inDays(delta: number): string {
  const date = new Date();
  date.setDate(date.getDate() + delta);
  return isoOf(dayOf(date));
}

export default function CalendarDemo() {
  const t = useTexts(texts);
  const [value, setValue] = useState(() => inDays(3));
  const [limited, setLimited] = useState("");
  return (
    <>
      <DemoSection title={t.langs} note={t.langsNote}>
        <div className="pv-calendar-row">
          {uiLanguages.map(([language, name]) => (
            <figure
              key={language}
              lang={language}
              className="pv-calendar-figure"
            >
              <figcaption>{name}</figcaption>
              <UiTextProvider language={language}>
                <Calendar value={value} onChange={setValue} />
              </UiTextProvider>
            </figure>
          ))}
        </div>
      </DemoSection>
      <DemoSection title={t.range} props={["min", "max"]} note={t.rangeNote}>
        <DemoRow>
          <Calendar
            value={limited}
            onChange={setLimited}
            min={inDays(0)}
            max={inDays(14)}
            clearable={false}
          />
        </DemoRow>
      </DemoSection>
    </>
  );
}
