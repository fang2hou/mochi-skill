import { SegmentedControl } from "../../registry/ui/segmented-control";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./segmented-control.css";

const texts = defineTexts({
  ja: { label: "期間", day: "日", week: "週", month: "月" },
  zh: { label: "范围", day: "日", week: "周", month: "月" },
  en: { label: "Range", day: "Day", week: "Week", month: "Month" },
});

const stay = () => undefined;

export default function SegmentedControlScene() {
  const t = useTexts(texts);
  const beat = useBeats(1300);
  return (
    <Scene name="segmented-control" beat={beat} ground="desk">
      <SegmentedControl
        label={t.label}
        size="large"
        fill
        value={beat === 1 ? "month" : "week"}
        onValueChange={stay}
        options={[
          { value: "day", label: t.day },
          { value: "week", label: t.week },
          { value: "month", label: t.month },
        ]}
      />
    </Scene>
  );
}
