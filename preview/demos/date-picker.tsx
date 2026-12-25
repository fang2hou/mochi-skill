import { useState } from "react";
import { DatePicker } from "../../registry/ui/date-picker";
import { type UiLanguage, UiTextProvider } from "../../registry/ui/ui-text";
import { type DemoMeta, DemoRow, DemoSection } from "../src/demo";
import "./date-picker.css";

export const meta: DemoMeta = { title: "日期选择", group: "时间", order: 4 };

const languages: readonly (readonly [UiLanguage, string])[] = [
  ["ja", "期限"],
  ["zh", "截止日期"],
  ["en", "Due date"],
];

export default function DatePickerDemo() {
  const [value, setValue] = useState("2026-12-17");
  const [empty, setEmpty] = useState("");
  const [start, setStart] = useState("2026-12-07");
  const [end, setEnd] = useState("2026-12-25");
  return (
    <>
      <DemoSection title="语言" note="格式、星期和按钮文字都随界面语言">
        {languages.map(([language, label]) => (
          <UiTextProvider key={language} language={language}>
            <DemoRow label={language}>
              <DatePicker
                label={label}
                value={value}
                onChange={setValue}
                className="pv-date-picker-width"
              />
              <DatePicker
                label={label}
                value={empty}
                onChange={setEmpty}
                className="pv-date-picker-width"
              />
            </DemoRow>
          </UiTextProvider>
        ))}
        <DemoRow label="禁用">
          <DatePicker
            label="期限"
            value={value}
            onChange={setValue}
            disabled
            className="pv-date-picker-width"
          />
        </DemoRow>
      </DemoSection>
      <DemoSection title="场景" note="结束日不早于开始日">
        <div className="pv-date-picker-scene">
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
        </div>
      </DemoSection>
    </>
  );
}
