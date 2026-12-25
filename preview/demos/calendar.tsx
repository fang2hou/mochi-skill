import { useState } from "react";
import { Calendar } from "../../registry/ui/calendar";
import { dayOf, isoOf } from "../../registry/ui/calendar-days";
import { type UiLanguage, UiTextProvider } from "../../registry/ui/ui-text";
import { type DemoMeta, DemoRow, DemoSection } from "../src/demo";
import "./calendar.css";

export const meta: DemoMeta = { title: "月历", group: "时间", order: 3 };

const languages: readonly (readonly [UiLanguage, string])[] = [
  ["ja", "周日开始，周日为红色"],
  ["zh", "周一开始，周末为红色"],
  ["en", "周日开始"],
];

function inDays(delta: number): string {
  const date = new Date();
  date.setDate(date.getDate() + delta);
  return isoOf(dayOf(date));
}

export default function CalendarDemo() {
  const [value, setValue] = useState(() => inDays(3));
  const [limited, setLimited] = useState("");
  return (
    <>
      <DemoSection
        title="语言"
        note="翻月时高度不变；方向键跨月，PageUp / PageDown 翻月"
      >
        <div className="pv-calendar-row">
          {languages.map(([language, note]) => (
            <figure key={language} className="pv-calendar-figure">
              <figcaption>{note}</figcaption>
              <UiTextProvider language={language}>
                <Calendar value={value} onChange={setValue} />
              </UiTextProvider>
            </figure>
          ))}
        </div>
      </DemoSection>
      <DemoSection title="范围" note="min · max，今天起两周内">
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
