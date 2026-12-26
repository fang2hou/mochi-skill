import { ArrowUp } from "lucide-react";
import { IconButton } from "../../registry/ui/button";
import { Icon } from "../../registry/ui/icon";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "../../registry/ui/popover.css";
import "./floating-panel.css";

const texts = defineTexts({
  ja: {
    text: ["見本は", "水曜", "です。"],
    more: ["受付で預かり、", "棚に並べます。"],
    note: "木曜では？",
    send: "送信",
  },
  zh: {
    text: ["样品", "周三", "寄到，"],
    more: ["请前台代收，", "再放到二楼。"],
    note: "是周四吧？",
    send: "发送",
  },
  en: {
    text: ["Due ", "Friday", " noon."],
    more: ["Sign at the desk,", "then take it up."],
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
