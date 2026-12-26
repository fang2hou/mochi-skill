import { ArrowUp } from "lucide-react";
import { IconButton } from "../../registry/ui/button";
import { Icon } from "../../registry/ui/icon";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "../../registry/ui/popover.css";
import "./floating-panel.css";

const texts = defineTexts({
  ja: {
    text: ["見本は", "水曜", "に届きます。"],
    more: ["受付で受け取り、", "棚に並べてください。"],
    note: "木曜では？",
    send: "送信",
  },
  zh: {
    text: ["样品", "周三", "寄到，麻烦"],
    more: ["前台先代收一下，", "放到二楼的架子上。"],
    note: "是周四吧？",
    send: "发送",
  },
  en: {
    text: ["By ", "Friday", " the post"],
    more: ["will be here, please", "take it upstairs."],
    note: "Not Monday?",
    send: "Send",
  },
});

export default function FloatingPanelScene() {
  const t = useTexts(texts);
  const beat = useBeats(320, 520);
  const [before, word, after] = t.text;
  return (
    <Scene name="floating-panel" beat={beat}>
      <p className="pv-parcel">
        {before}
        <mark>
          {word}
          <span
            className="ui-popover ui-pop"
            data-side="bottom"
            data-open={beat === 0 ? "" : undefined}
          >
            {t.note}
            <IconButton
              label={t.send}
              size="small"
              tone="primary"
              tooltip={false}
            >
              <Icon icon={ArrowUp} />
            </IconButton>
          </span>
        </mark>
        {after}
        {t.more.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </p>
    </Scene>
  );
}
