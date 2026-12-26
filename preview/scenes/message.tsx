import { ThumbsUp } from "lucide-react";
import { IconButton } from "../../registry/ui/button";
import { Icon } from "../../registry/ui/icon";
import { Message, MessageContent } from "../../registry/ui/message";
import { StateIcon } from "../../registry/ui/state-icon";
import { ThumbsUpFilledIcon } from "../../registry/ui/thumb-icons";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./message.css";

const texts = defineTexts({
  ja: { words: "できました！", good: "いいね" },
  zh: { words: "方案做好啦！", good: "赞" },
  en: { words: "It’s ready!", good: "Good" },
});

export default function MessageScene() {
  const t = useTexts(texts);
  const beat = useBeats(1300);
  return (
    <Scene name="message" beat={beat} ground="gold">
      <div className="pv-said">
        <Message from="user">
          <MessageContent>{t.words}</MessageContent>
        </Message>
        <IconButton
          label={t.good}
          tone="primary"
          tooltip={false}
          aria-pressed={beat === 1}
        >
          <StateIcon
            off={<Icon icon={ThumbsUp} size={20} />}
            on={<Icon icon={ThumbsUpFilledIcon} size={20} />}
          />
        </IconButton>
      </div>
    </Scene>
  );
}
