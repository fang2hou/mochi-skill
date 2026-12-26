import { Choice } from "../../registry/ui/choice";
import { Radio, RadioGroup } from "../../registry/ui/radio-group";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "../../registry/ui/questionnaire.css";
import "./questionnaire.css";

const texts = defineTexts({
  ja: {
    ask: "差し入れは何にする？",
    one: "ドーナツ",
    other: "果物",
    own: "ほかのもの…",
  },
  zh: { ask: "下午茶点什么？", one: "奶茶", other: "水果", own: "想吃别的…" },
  en: {
    ask: "What to bring?",
    one: "Donuts",
    other: "Fruit",
    own: "Something else…",
  },
});

export default function QuestionnaireScene() {
  const t = useTexts(texts);
  const beat = useBeats(1400);
  return (
    <Scene name="questionnaire" beat={beat}>
      <div className="pv-asked">
        <p className="ui-questionnaire__title">{t.ask}</p>
        <RadioGroup value={beat === 1 ? "other" : "one"}>
          <Choice card control={<Radio value="one" />}>
            {t.one}
          </Choice>
          <Choice card control={<Radio value="other" />}>
            {t.other}
          </Choice>
          <Choice
            card
            className="pv-asked__own"
            control={<Radio value="own" />}
          >
            {t.own}
          </Choice>
        </RadioGroup>
      </div>
    </Scene>
  );
}
