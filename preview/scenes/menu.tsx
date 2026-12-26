import {
  Copy,
  Ellipsis,
  MousePointer2,
  Pencil,
  Trash2,
  UserPlus,
} from "lucide-react";
import { IconButton } from "../../registry/ui/button";
import { Icon } from "../../registry/ui/icon";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "../../registry/ui/menu.css";
import "./menu.css";

const texts = defineTexts({
  ja: {
    file: "見積書.pdf",
    more: "その他",
    rename: "名前を変更",
    share: "共有",
    copy: "複製",
    remove: "削除",
  },
  zh: {
    file: "报价单.pdf",
    more: "更多",
    rename: "重命名",
    share: "分享",
    copy: "复制",
    remove: "删除",
  },
  en: {
    file: "Quote.pdf",
    more: "More",
    rename: "Rename",
    share: "Share",
    copy: "Duplicate",
    remove: "Delete",
  },
});

const row = "ui-menu__item ui-hover-fade";

export default function MenuScene() {
  const t = useTexts(texts);
  const beat = useBeats(380, 380, 700);
  const at = [1, 0, 1, 2][beat];
  const lit = (index: number) => (index === at ? "" : undefined);
  return (
    <Scene name="menu" beat={beat}>
      <div className="pv-file">
        <strong>{t.file}</strong>
        <IconButton label={t.more} tone="plain" tooltip={false} aria-expanded>
          <Icon icon={Ellipsis} size={20} />
        </IconButton>
      </div>
      <div className="ui-menu ui-holder">
        <div className={row} data-highlighted={lit(0)}>
          <Icon icon={Pencil} />
          {t.rename}
        </div>
        <div className={row} data-highlighted={lit(1)}>
          <Icon icon={UserPlus} />
          {t.share}
        </div>
        <div className={row} data-highlighted={lit(2)}>
          <Icon icon={Copy} />
          {t.copy}
        </div>
        <div className={`${row} ui-menu__item--danger`}>
          <Icon icon={Trash2} />
          {t.remove}
        </div>
        <MousePointer2
          className="pv-scene__pointer"
          size={24}
          style={{ translate: `0 ${(at ?? 0) * 38}px` }}
        />
      </div>
    </Scene>
  );
}
