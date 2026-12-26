import { Plan } from "../../registry/ui/plan";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./plan.css";

const texts = defineTexts({
  ja: {
    title: "オフィス移転",
    steps: ["業者を決める", "荷造りをする", "住所を知らせる"],
  },
  zh: {
    title: "搬办公室",
    steps: ["找好搬家公司", "东西装箱", "通知客户新地址"],
  },
  en: {
    title: "Office move",
    steps: ["Choose the movers", "Pack the boxes", "Tell clients"],
  },
});

export default function PlanScene() {
  const t = useTexts(texts);
  const beat = useBeats(1500);
  return (
    <Scene name="plan" beat={beat} ground="desk">
      <Plan
        title={t.title}
        steps={t.steps.map((text, index) => ({
          id: text,
          text,
          state: index < 2 || beat === 1 ? "done" : "running",
        }))}
      />
    </Scene>
  );
}
