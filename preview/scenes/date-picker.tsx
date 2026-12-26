import { Calendar } from "../../registry/ui/calendar";
import { DatePicker } from "../../registry/ui/date-picker";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "../../registry/ui/popover.css";
import "./date-picker.css";

const texts = defineTexts({
  ja: "締め切り",
  zh: "截止日期",
  en: "Due date",
});

const ignore = () => undefined;

export default function DatePickerScene() {
  const t = useTexts(texts);
  const beat = useBeats(420, 800);
  const date = beat === 0 ? "2026-07-02" : "2026-07-03";
  return (
    <Scene name="date-picker" beat={beat} ground="sunken">
      <div className="pv-due">
        <DatePicker label={t} value={date} onChange={ignore} />
        <div className="ui-popover" data-open={beat === 2 ? undefined : ""}>
          <Calendar value={date} onChange={ignore} />
        </div>
      </div>
    </Scene>
  );
}
