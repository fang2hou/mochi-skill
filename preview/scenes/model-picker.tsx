import { ChevronDown } from "lucide-react";
import { Icon } from "../../registry/ui/icon";
import { StableText } from "../../registry/ui/stable-text";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "../../registry/ui/menu.css";
import "../../registry/ui/model-picker.css";
import "./model-picker.css";

const texts = defineTexts({
  ja: {
    levels: [
      ["はやい", "すぐに答えます"],
      ["バランス", "普段の仕事に"],
      ["じっくり", "難しい相談に"],
    ],
  },
  zh: {
    levels: [
      ["轻快", "马上就答"],
      ["均衡", "日常工作"],
      ["深思", "疑难问题"],
    ],
  },
  en: {
    levels: [
      ["Swift", "Answers at once"],
      ["Steady", "For everyday work"],
      ["Deep", "For hard questions"],
    ],
  },
});

export default function ModelPickerScene() {
  const { levels } = useTexts(texts);
  const beat = useBeats(1500);
  const chosen = beat === 1 ? 2 : 1;
  return (
    <Scene name="model-picker" beat={beat}>
      <div className="pv-levels ui-menu">
        {levels.map(([name, use], index) => (
          <div
            key={name}
            className="pv-levels__one"
            data-chosen={index === chosen || undefined}
          >
            <strong>{name}</strong>
            <span className="ui-model-picker__note">{use}</span>
          </div>
        ))}
      </div>
      <span className="ui-model-picker__half" data-popup-open>
        <StableText
          current={levels[chosen]?.[0] ?? ""}
          variants={levels.map(([name]) => name ?? "")}
        />
        <Icon icon={ChevronDown} size={14} />
      </span>
    </Scene>
  );
}
