import { Button } from "../../registry/ui/button";
import { StableText } from "../../registry/ui/stable-text";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./stable-text.css";

const texts = defineTexts({
  ja: ["保存", "保存しています", "保存しました"],
  zh: ["保存", "正在保存", "已保存"],
  en: ["Save", "Saving now", "Saved"],
});

export default function StableTextScene() {
  const words = useTexts(texts);
  const beat = useBeats(1000, 1000);
  return (
    <Scene name="stable-text" beat={beat}>
      <div className="pv-steady">
        <Button tone="primary">
          <StableText
            current={words[beat] ?? ""}
            variants={words}
            align="center"
          />
        </Button>
      </div>
    </Scene>
  );
}
