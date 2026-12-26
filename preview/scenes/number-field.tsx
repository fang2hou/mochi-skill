import { NumberField } from "../../registry/ui/number-field";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./number-field.css";

const texts = defineTexts({
  ja: { label: "人数", unit: "名" },
  zh: { label: "人数", unit: "人" },
  en: { label: "Guests", unit: "guests" },
});

export default function NumberFieldScene() {
  const t = useTexts(texts);
  const beat = useBeats(180, 1100);
  return (
    <Scene name="number-field" beat={beat} ground="gold">
      <NumberField
        label={t.label}
        unit={t.unit}
        size="large"
        value={beat === 2 ? 9 : 8}
      />
    </Scene>
  );
}
