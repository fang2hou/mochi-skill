import { MousePointer2, Trash2 } from "lucide-react";
import { Button } from "../../registry/ui/button";
import { Icon } from "../../registry/ui/icon";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "../../registry/ui/dialog.css";
import "./alert-dialog.css";

const texts = defineTexts({
  ja: { title: "写真12枚を削除？", cancel: "やめる", remove: "削除" },
  zh: { title: "删除 12 张照片？", cancel: "取消", remove: "删除" },
  en: { title: "Delete 12 photos?", cancel: "Cancel", remove: "Delete" },
});

export default function AlertDialogScene() {
  const t = useTexts(texts);
  const beat = useBeats(1100);
  return (
    <Scene name="alert-dialog" beat={beat} ground="sunken">
      <div className="pv-photos">
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="ui-dialog__backdrop" data-open />
      <div className="ui-dialog ui-dialog--small" data-open>
        <Icon icon={Trash2} size={24} />
        <strong className="ui-dialog__title">{t.title}</strong>
        <div className="ui-dialog__footer">
          <Button tone="ghost">{t.cancel}</Button>
          <Button tone="danger">{t.remove}</Button>
        </div>
        <MousePointer2 className="pv-scene__pointer" size={22} />
      </div>
    </Scene>
  );
}
