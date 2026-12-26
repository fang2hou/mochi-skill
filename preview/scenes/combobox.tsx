import { ChevronDown } from "lucide-react";
import { FieldBox } from "../../registry/ui/field-box";
import { Icon } from "../../registry/ui/icon";
import { optionClass } from "../../registry/ui/option-list";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import { TypedText } from "../src/typed-text";
import "./combobox.css";

const texts = defineTexts({
  ja: {
    first: "東",
    word: "東京",
    stations: ["東京", "東京テレポート", "東銀座", "東陽町"],
  },
  zh: {
    first: "虹",
    word: "虹桥",
    stations: ["虹桥火车站", "虹桥路", "虹口足球场", "虹梅路"],
  },
  en: {
    first: "W",
    word: "Wat",
    stations: ["Waterloo", "Watford", "Wembley", "Woking"],
  },
});

export default function ComboboxScene() {
  const t = useTexts(texts);
  const beat = useBeats(1100);
  const typed = beat === 1 ? t.first : t.word;
  return (
    <Scene name="combobox" beat={beat} ground="desk">
      <div className="pv-stations">
        <FieldBox
          size="large"
          data-popup-open
          trailing={<Icon icon={ChevronDown} />}
        >
          <TypedText text={typed} />
        </FieldBox>
        <div className="ui-option-popup ui-holder">
          <div className="ui-option-list">
            {t.stations.map((station, index) => (
              <div
                key={station}
                className={optionClass()}
                data-highlighted={index === 0 ? "" : undefined}
              >
                <span>
                  <strong>{typed}</strong>
                  {station.slice(typed.length)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Scene>
  );
}
