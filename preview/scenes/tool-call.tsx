import { ToolCall } from "../../registry/ui/tool-call";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./tool-call.css";

const texts = defineTexts({
  ja: { call: "天気を調べました", found: "京都", value: "晴れ 18°" },
  zh: { call: "查了天气", found: "杭州", value: "晴 18°" },
  en: { call: "Checked weather", found: "Oslo", value: "Sunny, 18°" },
});

export default function ToolCallScene() {
  const t = useTexts(texts);
  const beat = useBeats(700, 700);
  return (
    <Scene name="tool-call" beat={beat} ground="desk">
      <ToolCall
        state="done"
        open={beat !== 1}
        text={t.call}
        output={
          <span className="pv-weather">
            {t.found}
            <strong>{t.value}</strong>
          </span>
        }
      />
    </Scene>
  );
}
