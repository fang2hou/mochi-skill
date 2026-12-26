import { ChevronDown } from "lucide-react";
import { ChangingText } from "../../registry/ui/changing-text";
import { fieldTriggerClass } from "../../registry/ui/field-box";
import { Icon } from "../../registry/ui/icon";
import { optionClass, OptionRow } from "../../registry/ui/option-list";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./select.css";

const texts = defineTexts({
  ja: ["さくらの間", "もみじの間", "けやきの間"],
  zh: ["银杏会议室", "樱花会议室", "翠竹会议室"],
  en: ["Maple room", "Cedar room", "Birch room"],
});

export default function SelectScene() {
  const rooms = useTexts(texts);
  const beat = useBeats(420, 1200);
  const chosen = beat === 2 ? 1 : 0;
  return (
    <Scene name="select" beat={beat} ground="desk">
      <div className="pv-rooms">
        <div className={fieldTriggerClass("large")} data-popup-open>
          <ChangingText
            className="ui-field-trigger__value"
            text={rooms[chosen] ?? ""}
          />
          <Icon icon={ChevronDown} className="ui-field-trigger__icon" />
        </div>
        <div className="ui-option-popup ui-holder">
          <div className="ui-option-list">
            {rooms.map((room, index) => (
              <div
                key={room}
                className={optionClass()}
                data-selected={index === chosen ? "" : undefined}
                data-highlighted={beat === 1 && index === 1 ? "" : undefined}
              >
                <OptionRow label={room} text={room} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </Scene>
  );
}
