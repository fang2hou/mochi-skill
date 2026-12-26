import { Check, X } from "lucide-react";
import { ButtonPair } from "../../registry/ui/button-pair";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./button-pair.css";

const texts = defineTexts({
  ja: { lunch: "お昼、一緒にどう？", no: "また今度", yes: "行く" },
  zh: { lunch: "中午一起吃饭？", no: "下次吧", yes: "好啊" },
  en: { lunch: "Lunch together?", no: "Later", yes: "I’m in" },
});

export default function ButtonPairScene() {
  const t = useTexts(texts);
  const beat = useBeats(180, 700);
  return (
    <Scene name="button-pair" beat={beat} ground="sunken">
      <div className="pv-invite">
        <strong>{t.lunch}</strong>
        <ButtonPair
          first={{ label: t.no, icon: X, tone: "surface" }}
          second={{ label: t.yes, icon: Check, tone: "primary" }}
        />
      </div>
    </Scene>
  );
}
