import { Reasoning } from "../../registry/ui/reasoning";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./reasoning.css";

const texts = defineTexts({
  ja: {
    took: "考えた時間",
    thought: "全部で12名。\n6名席をふたつ、\nつなげてもらおう。",
  },
  zh: {
    took: "思考了",
    thought: "一共十二个人。\n两张六人桌，\n也许能拼在一起。",
  },
  en: {
    took: "Thought for",
    thought: "Twelve people.\nTwo tables for six,\nif they can join.",
  },
});

export default function ReasoningScene() {
  const t = useTexts(texts);
  const beat = useBeats(1300);
  return (
    <Scene name="reasoning" beat={beat}>
      <Reasoning open={beat === 0} doneLabel={t.took} tookMs={8000}>
        {t.thought}
      </Reasoning>
    </Scene>
  );
}
