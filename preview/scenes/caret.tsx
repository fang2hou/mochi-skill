import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "../../registry/ui/caret.css";
import "./caret.css";

const texts = defineTexts({
  ja: { before: "は", last: "い" },
  zh: { before: "早", last: "安" },
  en: { before: "H", last: "i" },
});

export default function CaretScene() {
  const t = useTexts(texts);
  const beat = useBeats(700);
  return (
    <Scene name="caret" beat={beat} ground="gold">
      <strong className="pv-greeting">
        {t.before}
        <span>
          {t.last}
          <span className="pv-greeting__end">
            <i className="ui-caret" />
          </span>
        </span>
      </strong>
    </Scene>
  );
}
