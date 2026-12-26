import { ChevronDown } from "lucide-react";
import { ChangingText } from "../../registry/ui/changing-text";
import { fieldTriggerClass } from "../../registry/ui/field-box";
import { Icon } from "../../registry/ui/icon";
import {
  optionClass,
  OptionColumns,
  OptionRow,
} from "../../registry/ui/option-list";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./select-menu.css";

const texts = defineTexts({
  ja: {
    sizes: ["M", "L"],
    drinks: [
      ["紅茶", "¥380", "¥430"],
      ["ラテ", "¥450", "¥500"],
    ],
  },
  zh: {
    sizes: ["中杯", "大杯"],
    drinks: [
      ["美式", "¥18", "¥21"],
      ["拿铁", "¥24", "¥27"],
    ],
  },
  en: {
    sizes: ["Small", "Large"],
    drinks: [
      ["Tea", "$3.20", "$3.80"],
      ["Latte", "$4.10", "$4.70"],
    ],
  },
});

export default function SelectMenuScene() {
  const t = useTexts(texts);
  const beat = useBeats(420, 1200);
  const chosen = beat === 2 ? 0 : 1;
  return (
    <Scene name="select-menu" beat={beat}>
      <div className="pv-drinks">
        <div className="ui-option-popup ui-holder">
          <OptionColumns names={t.sizes} />
          <div className="ui-option-list">
            {t.drinks.map(([name = "", ...cells], index) => (
              <div
                key={name}
                className={optionClass()}
                data-selected={index === chosen ? "" : undefined}
                data-highlighted={beat === 1 && index === 0 ? "" : undefined}
              >
                <OptionRow label={name} text={name} cells={cells} />
              </div>
            ))}
          </div>
        </div>
        <div className={fieldTriggerClass("regular")} data-popup-open>
          <ChangingText
            className="ui-field-trigger__value"
            text={t.drinks[chosen]?.[0] ?? ""}
          />
          <Icon icon={ChevronDown} className="ui-field-trigger__icon" />
        </div>
      </div>
    </Scene>
  );
}
