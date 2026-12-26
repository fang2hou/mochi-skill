import { Volume2 } from "lucide-react";
import { Icon } from "../../registry/ui/icon";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./read-aloud.css";

const texts = defineTexts({
  ja: ["明日は", "晴れ、", "洗濯", "日和です。"],
  zh: ["明天", "放晴，", "适合", "出去走走。"],
  en: ["Sunny ", "tomorrow, ", "take ", "a walk."],
});

export default function ReadAloudScene() {
  const words = useTexts(texts);
  const beat = useBeats(420, 420, 420, 700);
  const at = beat === 0 ? 1 : beat - 1;
  return (
    <Scene name="read-aloud" beat={beat}>
      <div className="pv-read">
        <Icon icon={Volume2} size={24} />
        <p>
          {words.map((word, index) => (
            <span
              key={word}
              data-said={index <= at || undefined}
              data-now={index === at || undefined}
            >
              {word}
            </span>
          ))}
        </p>
      </div>
    </Scene>
  );
}
