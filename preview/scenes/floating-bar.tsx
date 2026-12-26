import { Archive, Trash2 } from "lucide-react";
import { IconButton } from "../../registry/ui/button";
import { CheckBox } from "../../registry/ui/check-box";
import { Choice } from "../../registry/ui/choice";
import { FloatingBar, FloatingBarText } from "../../registry/ui/floating-bar";
import { Icon } from "../../registry/ui/icon";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./floating-bar.css";

const texts = defineTexts({
  ja: {
    rows: ["経費の精算", "名刺の追加", "備品の注文", "郵便の受け取り"],
    dates: ["12月8日", "12月5日", "12月4日", "12月1日"],
    chosen: "2件を選択中",
    archive: "アーカイブ",
    remove: "削除",
  },
  zh: {
    rows: ["报销车费", "加印名片", "订办公用品", "取快递"],
    dates: ["12 月 8 日", "12 月 5 日", "12 月 4 日", "12 月 1 日"],
    chosen: "已选 2 项",
    archive: "归档",
    remove: "删除",
  },
  en: {
    rows: ["Travel costs", "Business cards", "Office supplies", "Parcels"],
    dates: ["8 Dec", "5 Dec", "4 Dec", "1 Dec"],
    chosen: "2 selected",
    archive: "Archive",
    remove: "Delete",
  },
});

export default function FloatingBarScene() {
  const t = useTexts(texts);
  const beat = useBeats(600, 300);
  return (
    <Scene name="floating-bar" beat={beat}>
      <div className="pv-requests">
        {t.rows.map((name, index) => (
          <div key={name}>
            <Choice
              control={
                <CheckBox
                  checked={
                    (index === 0 && beat !== 1) || (index === 1 && beat === 0)
                  }
                />
              }
            >
              {name}
            </Choice>
            <span>{t.dates[index]}</span>
          </div>
        ))}
      </div>
      <FloatingBar framed open={beat === 0}>
        <FloatingBarText>{t.chosen}</FloatingBarText>
        <IconButton label={t.archive} size="small" tone="plain" tooltip={false}>
          <Icon icon={Archive} />
        </IconButton>
        <IconButton label={t.remove} size="small" tone="plain" tooltip={false}>
          <Icon icon={Trash2} />
        </IconButton>
      </FloatingBar>
    </Scene>
  );
}
