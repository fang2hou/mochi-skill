import { Archive, MousePointer2, Reply, Star, Trash2 } from "lucide-react";
import { IconButton } from "../../registry/ui/button";
import { Icon } from "../../registry/ui/icon";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "../../registry/ui/tooltip.css";
import "./tooltip.css";

const texts = defineTexts({
  ja: { reply: "返信", archive: "アーカイブ", star: "スター", remove: "削除" },
  zh: { reply: "回复", archive: "归档", star: "标记", remove: "删除" },
  en: { reply: "Reply", archive: "Archive", star: "Star", remove: "Delete" },
});

export default function TooltipScene() {
  const t = useTexts(texts);
  const beat = useBeats(480, 460);
  return (
    <Scene name="tooltip" beat={beat} ground="desk">
      <div className="pv-tools">
        <IconButton label={t.reply} tooltip={false} tone="plain">
          <Icon icon={Reply} size={20} />
        </IconButton>
        <IconButton
          label={t.archive}
          tooltip={false}
          tone="plain"
          className="pv-tools__on"
        >
          <Icon icon={Archive} size={20} />
        </IconButton>
        <IconButton label={t.star} tooltip={false} tone="plain">
          <Icon icon={Star} size={20} />
        </IconButton>
        <IconButton label={t.remove} tooltip={false} tone="plain">
          <Icon icon={Trash2} size={20} />
        </IconButton>
        <div className="pv-tools__place">
          <div
            className="ui-tooltip"
            data-side="bottom"
            data-open={beat === 0 ? "" : undefined}
          >
            {t.archive}
            <span className="ui-tooltip__shortcut">E</span>
          </div>
        </div>
        <MousePointer2 className="pv-scene__pointer" size={18} />
      </div>
    </Scene>
  );
}
