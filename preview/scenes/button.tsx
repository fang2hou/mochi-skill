import { Button } from "../../registry/ui/button";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./button.css";

const texts = defineTexts({
  ja: { approve: "承認", later: "あとで" },
  zh: { approve: "批准", later: "稍后" },
  en: { approve: "Approve", later: "Later" },
});

export default function ButtonScene() {
  const t = useTexts(texts);
  const beat = useBeats(180, 700);
  return (
    <Scene name="button" beat={beat}>
      <div className="pv-buttons">
        <Button tone="primary" data-held={beat === 1 ? "" : undefined}>
          {t.approve}
        </Button>
        <Button tone="quiet">{t.later}</Button>
      </div>
    </Scene>
  );
}
