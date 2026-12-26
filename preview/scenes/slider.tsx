import type { CSSProperties } from "react";
import { Slider } from "../../registry/ui/slider";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./slider.css";

const texts = defineTexts({
  ja: { length: "会議の長さ", minutes: "分" },
  zh: { length: "会议时长", minutes: "分钟" },
  en: { length: "Length of the meeting", minutes: "min" },
});

export default function SliderScene() {
  const t = useTexts(texts);
  const beat = useBeats(1300);
  const minutes = beat === 1 ? 45 : 20;
  return (
    <Scene name="slider" beat={beat}>
      <div
        className="pv-length"
        style={{ "--share": minutes / 60 } as CSSProperties}
      >
        <p className="pv-length__value">
          <span className="ui-tabular" />
          <span>{t.minutes}</span>
        </p>
        <Slider aria-label={t.length} max={60} value={minutes} />
      </div>
    </Scene>
  );
}
