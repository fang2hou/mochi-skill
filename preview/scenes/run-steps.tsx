import { RunStepList } from "../../registry/ui/run-steps";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./run-steps.css";

const texts = defineTexts({
  ja: [
    "名簿を開きました",
    "席を決めました",
    "名札を作りました",
    "名札を印刷中",
  ],
  zh: ["打开了报名表", "排好了座位", "做好了名牌", "正在打印名牌"],
  en: [
    "Opened the list",
    "Planned the seats",
    "Made the tags",
    "Printing the tags",
  ],
});

export default function RunStepsScene() {
  const steps = useTexts(texts);
  const beat = useBeats(1400);
  return (
    <Scene name="run-steps" beat={beat} ground="sunken">
      <RunStepList
        steps={steps.map((text, index) => ({
          id: text,
          text,
          state: index < 3 || beat === 1 ? "done" : "running",
        }))}
      />
    </Scene>
  );
}
