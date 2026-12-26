import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "../../registry/ui/panel-line.css";
import "../../registry/ui/resizable.css";
import "./resizable.css";

const texts = defineTexts({
  ja: {
    notes: ["花さんの誕生日会", "備品の追加注文", "新しい座席表"],
    note: "7時に屋上で。本人には内緒です。",
  },
  zh: {
    notes: ["给小雨的生日惊喜", "补订办公用品", "新的座位安排"],
    note: "蛋糕订好了。七点楼顶见，千万别说漏嘴。",
  },
  en: {
    notes: ["Lily’s birthday", "Printer paper", "New desk plan"],
    note: "Roof at seven. Not a word to Lily!",
  },
});

export default function ResizableScene() {
  const t = useTexts(texts);
  const beat = useBeats(240, 1300, 300);
  return (
    <Scene name="resizable" beat={beat}>
      <div className="ui-resizable pv-split">
        <div className="pv-split__notes">
          {t.notes.map((note) => (
            <span key={note}>{note}</span>
          ))}
        </div>
        <div
          className="ui-panel-line"
          data-ruled=""
          data-drawn={beat === 1 || beat === 2 ? "" : undefined}
        >
          <div className="ui-panel-line__grip" />
        </div>
        <p className="pv-split__note">{t.note}</p>
      </div>
    </Scene>
  );
}
