import { Choice } from "../../registry/ui/choice";
import { Radio, RadioGroup } from "../../registry/ui/radio-group";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./radio-group.css";

const texts = defineTexts({
  ja: {
    post: ["普通郵便", "3日ほどで届きます"],
    fast: ["速達", "明日の午前に届きます"],
    pick: ["店頭受取", "今日から受け取れます"],
  },
  zh: {
    post: ["普通快递", "三天左右送到"],
    fast: ["次日达", "明天上午送到"],
    pick: ["前台自取", "今天就能来拿"],
  },
  en: {
    post: ["Standard", "Arrives in three days"],
    fast: ["Express", "Arrives tomorrow morning"],
    pick: ["Pick up", "Ready at the desk today"],
  },
});

export default function RadioGroupScene() {
  const t = useTexts(texts);
  const beat = useBeats(160, 1300);
  return (
    <Scene name="radio-group" beat={beat} ground="desk">
      <RadioGroup value={beat === 2 ? "fast" : "post"}>
        {(["post", "fast", "pick"] as const).map((way) => (
          <Choice
            key={way}
            card
            control={
              <Radio
                value={way}
                data-held={beat === 1 && way === "fast" ? "" : undefined}
              />
            }
            description={t[way][1]}
          >
            {t[way][0]}
          </Choice>
        ))}
      </RadioGroup>
    </Scene>
  );
}
