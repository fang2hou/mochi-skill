import { MousePointer2 } from "lucide-react";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "../../registry/ui/inline-field.css";
import "./inline-field.css";

const texts = defineTexts({
  ja: { chosen: "夏", rest: "の花火", note: "6月12日に作成" },
  zh: { chosen: "夏天", rest: "去海边", note: "6月12日创建" },
  en: { chosen: "Summer", rest: " trip", note: "Created on 12 June" },
});

export default function InlineFieldScene() {
  const t = useTexts(texts);
  const beat = useBeats(700, 420);
  return (
    <Scene name="inline-field" beat={beat}>
      <div className="pv-heading">
        <strong>
          <span className="pv-heading__chosen">
            <span className="ui-inline-field__selection" />
            {t.chosen}
          </span>
          {t.rest}
        </strong>
        <span>{t.note}</span>
      </div>
      <MousePointer2 className="pv-scene__pointer" size={24} />
    </Scene>
  );
}
