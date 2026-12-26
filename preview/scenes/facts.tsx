import { ChangingText } from "../../registry/ui/changing-text";
import { FactList } from "../../registry/ui/facts";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./facts.css";

const texts = defineTexts({
  ja: {
    when: ["日時", "金曜 18:00", "金曜 19:00"],
    where: ["場所", "駅前の居酒屋"],
    who: ["人数", "12名"],
  },
  zh: {
    when: ["时间", "周五 18:00", "周五 19:00"],
    where: ["地点", "楼下火锅店"],
    who: ["人数", "12 人"],
  },
  en: {
    when: ["When", "Friday 18:00", "Friday 19:00"],
    where: ["Where", "Pizza place"],
    who: ["Who", "12 of us"],
  },
});

export default function FactsScene() {
  const t = useTexts(texts);
  const beat = useBeats(1600);
  return (
    <Scene name="facts" beat={beat} ground="desk">
      <FactList
        items={[
          [
            t.when[0] ?? "",
            <ChangingText key="when" text={t.when[beat + 1] ?? ""} />,
          ],
          [t.where[0] ?? "", t.where[1]],
          [t.who[0] ?? "", t.who[1]],
        ]}
      />
    </Scene>
  );
}
