import { ChangingText } from "../../registry/ui/changing-text";
import { Meter, MeterLabel } from "../../registry/ui/meter";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./meter.css";

const texts = defineTexts({
  ja: { name: "写真の保存容量", left: "残り 5 GB", little: "残り 1 GB" },
  zh: { name: "相册空间", left: "还剩 5 GB", little: "只剩 1 GB" },
  en: { name: "Photo storage", left: "5 GB left", little: "1 GB left" },
});

export default function MeterScene() {
  const t = useTexts(texts);
  const beat = useBeats(1600);
  const full = beat === 1;
  return (
    <Scene name="meter" beat={beat} ground="desk">
      <Meter value={full ? 95 : 75} tone={full ? "warning" : "accent"}>
        <MeterLabel>{t.name}</MeterLabel>
        <ChangingText
          className="ui-meter__value"
          text={full ? t.little : t.left}
        />
      </Meter>
    </Scene>
  );
}
