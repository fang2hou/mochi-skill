import { MousePointer2 } from "lucide-react";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "../../registry/ui/menu.css";
import "./context-menu.css";

const texts = defineTexts({
  ja: {
    file: "座席表.pdf",
    open: "開く",
    copy: "コピー",
    print: "印刷",
    remove: "削除",
  },
  zh: {
    file: "座位表.pdf",
    open: "打开",
    copy: "复制",
    print: "打印",
    remove: "删除",
  },
  en: {
    file: "Seats.pdf",
    open: "Open",
    copy: "Copy",
    print: "Print",
    remove: "Delete",
  },
});

export default function ContextMenuScene() {
  const t = useTexts(texts);
  const beat = useBeats(440, 360);
  const rows = [
    [t.open, "⌘O"],
    [t.copy, "⌘C"],
    [t.print, "⌘P"],
    [t.remove, "⌫"],
  ];
  return (
    <Scene name="context-menu" beat={beat} ground="sunken">
      <div className="pv-desktop-file">
        <div>
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
        <span>{t.file}</span>
      </div>
      <div
        className="ui-menu ui-holder ui-pop"
        data-side="bottom"
        data-open={beat === 0 ? "" : undefined}
      >
        {rows.map(([name, keys]) => (
          <div key={name} className="ui-menu__item">
            {name}
            <span className="ui-menu__shortcut">{keys}</span>
          </div>
        ))}
      </div>
      <MousePointer2 className="pv-scene__pointer" size={24} />
    </Scene>
  );
}
