import { CircleCheck, Link2 } from "lucide-react";
import { Icon } from "../../registry/ui/icon";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "../../registry/ui/toast.css";
import "./toast.css";

const texts = defineTexts({
  ja: { copied: "リンクをコピーしました", saved: "議事録を保存しました" },
  zh: { copied: "已复制链接", saved: "会议纪要已保存" },
  en: { copied: "Link copied", saved: "Minutes saved" },
});

export default function ToastScene() {
  const t = useTexts(texts);
  const beat = useBeats(420, 1000);
  return (
    <Scene name="toast" beat={beat} ground="desk">
      <div className="ui-toast pv-toast-older">
        <div className="ui-toast__content">
          <Icon icon={Link2} className="ui-toast__mark" />
          <div className="ui-toast__text">{t.copied}</div>
        </div>
      </div>
      <div className="ui-toast pv-toast" data-type="success">
        <div className="ui-toast__content">
          <span className="ui-toast__mark">
            <Icon icon={CircleCheck} />
          </span>
          <div className="ui-toast__text">
            <strong className="ui-toast__title">{t.saved}</strong>
          </div>
        </div>
      </div>
    </Scene>
  );
}
