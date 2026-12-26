import { Paperclip } from "lucide-react";
import { IconButton } from "../../registry/ui/button";
import { Composer } from "../../registry/ui/composer";
import { Icon } from "../../registry/ui/icon";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import { TypedText } from "../src/typed-text";
import "./composer.css";

const texts = defineTexts({
  ja: { half: "金曜の夜、", whole: "金曜の夜、6人で予約して", attach: "添付" },
  zh: { half: "帮我订周五晚", whole: "帮我订周五晚六人的桌", attach: "附件" },
  en: { half: "Book a table", whole: "Book a table for six", attach: "Attach" },
});

const stay = () => undefined;

export default function ComposerScene() {
  const t = useTexts(texts);
  const beat = useBeats(1500);
  const text = beat === 1 ? t.whole : t.half;
  return (
    <Scene name="composer" beat={beat} ground="desk">
      <div className="pv-ask">
        <Composer
          value={text}
          sendable={beat === 1}
          onSend={stay}
          tools={
            <IconButton
              label={t.attach}
              tone="plain"
              size="small"
              tooltip={false}
            >
              <Icon icon={Paperclip} />
            </IconButton>
          }
        />
        <span className="pv-ask__words">
          <TypedText text={text} />
        </span>
      </div>
    </Scene>
  );
}
