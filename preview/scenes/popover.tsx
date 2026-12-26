import { Bell, BellOff } from "lucide-react";
import { IconButton } from "../../registry/ui/button";
import { Icon } from "../../registry/ui/icon";
import { Switch } from "../../registry/ui/switch";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "../../registry/ui/popover.css";
import "./popover.css";

const texts = defineTexts({
  ja: { bell: "通知", quiet: "通知オフ", until: "18:00まで" },
  zh: { bell: "通知", quiet: "免打扰", until: "到 18:00" },
  en: { bell: "Alerts", quiet: "Quiet", until: "Until 18:00" },
});

export default function PopoverScene() {
  const t = useTexts(texts);
  const beat = useBeats(1400);
  return (
    <Scene name="popover" beat={beat} ground="gold">
      <div className="pv-hush">
        <IconButton label={t.bell} tone="ghost" tooltip={false} aria-expanded>
          <Icon icon={Bell} size={20} />
          <Icon icon={BellOff} size={20} />
        </IconButton>
        <div className="ui-popover ui-popover--padded">
          <span>
            <strong>{t.quiet}</strong>
            {t.until}
          </span>
          <Switch checked={beat === 1} />
        </div>
      </div>
    </Scene>
  );
}
