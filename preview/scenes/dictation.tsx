import { Check, X } from "lucide-react";
import { IconButton } from "../../registry/ui/button";
import { Icon } from "../../registry/ui/icon";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "../../registry/ui/voice-level.css";
import "./dictation.css";

const texts = defineTexts({
  ja: {
    words: ["田中さんに", "遅れると", "伝えて"],
    stop: "中止",
    keep: "確定",
  },
  zh: { words: ["跟王姐说", "我晚到", "十分钟"], stop: "取消", keep: "完成" },
  en: {
    words: ["Tell Emma ", "I’m running ", "late"],
    stop: "Cancel",
    keep: "Keep",
  },
});

const lines = Array.from(
  { length: 40 },
  (_, index) => 0.55 + 0.45 * Math.sin(index * 1.9) * Math.cos(index * 0.7),
);

export default function DictationScene() {
  const t = useTexts(texts);
  const beat = useBeats(450, 450, 450);
  const heard = beat === 0 ? 3 : beat - 1;
  return (
    <Scene name="dictation" beat={beat} ground="desk">
      <p className="pv-spoken">
        {t.words.map((word, index) => (
          <span
            key={word}
            data-heard={index < heard || undefined}
            data-sure={index < heard - 1 || undefined}
          >
            {word}
          </span>
        ))}
      </p>
      <div className="pv-listening ui-lined">
        <IconButton label={t.stop} tone="plain" size="small" tooltip={false}>
          <Icon icon={X} />
        </IconButton>
        <span className="ui-voice-level">
          <svg className="ui-voice-level__lines" width={200} height={24}>
            {lines.map((share, index) => (
              <line
                key={index}
                x1={index * 5 + 2.5}
                x2={index * 5 + 2.5}
                y1={2}
                y2={22}
                style={{
                  scale: `1 ${share.toFixed(3)}`,
                  animationDelay: `${index * -370}ms`,
                }}
              />
            ))}
          </svg>
        </span>
        <span className="ui-tabular">0:07</span>
        <IconButton
          label={t.keep}
          tone="secondary"
          size="small"
          tooltip={false}
        >
          <Icon icon={Check} />
        </IconButton>
      </div>
    </Scene>
  );
}
