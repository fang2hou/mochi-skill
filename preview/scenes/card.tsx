import { Card, CardDescription, CardTitle } from "../../registry/ui/card";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./card.css";

const texts = defineTexts({
  ja: { trip: "秋の社員旅行", when: "10月18日　箱根" },
  zh: { trip: "秋日团建", when: "10 月 18 日　莫干山" },
  en: { trip: "Autumn trip", when: "18 October, Lake District" },
});

export default function CardScene() {
  const t = useTexts(texts);
  const beat = useBeats(1100);
  return (
    <Scene name="card" beat={beat} ground="sunken">
      <Card className="pv-trip">
        <svg viewBox="0 0 240 144" preserveAspectRatio="xMidYMax slice">
          <circle className="pv-trip__sun" cx="176" cy="72" r="24" />
          <path
            className="pv-trip__far"
            d="M0 112C40 84 72 88 108 100S184 76 240 92V144H0z"
          />
          <path
            className="pv-trip__near"
            d="M0 132C48 118 88 124 128 128S208 108 240 116V144H0z"
          />
        </svg>
        <div>
          <CardTitle>{t.trip}</CardTitle>
          <CardDescription>{t.when}</CardDescription>
        </div>
      </Card>
    </Scene>
  );
}
