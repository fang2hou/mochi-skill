import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "../../registry/ui/drawer.css";
import "./drawer.css";

const texts = defineTexts({
  ja: {
    title: "出張の経費",
    items: [
      ["新幹線", "¥13,870"],
      ["ホテル", "¥9,200"],
    ],
    total: ["合計", "¥23,070"],
  },
  zh: {
    title: "出差报销",
    items: [
      ["高铁", "¥553"],
      ["酒店", "¥420"],
    ],
    total: ["合计", "¥973"],
  },
  en: {
    title: "Trip to Leeds",
    items: [
      ["Train", "$84"],
      ["Hotel", "$126"],
    ],
    total: ["Total", "$210"],
  },
});

export default function DrawerScene() {
  const t = useTexts(texts);
  const beat = useBeats(700, 500);
  const away = beat === 1 ? "" : undefined;
  return (
    <Scene name="drawer" beat={beat}>
      <div className="pv-expenses">
        <i />
        <i />
        <i />
        <i />
      </div>
      <div
        className="ui-drawer__backdrop"
        data-open={away === undefined ? "" : undefined}
      />
      <div
        className="ui-drawer ui-drawer--right ui-lined"
        data-starting-style={away}
      >
        <strong className="ui-drawer__title">{t.title}</strong>
        <dl className="ui-tabular">
          {[...t.items, t.total].map(([name, sum]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{sum}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Scene>
  );
}
