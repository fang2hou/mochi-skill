import { ChangingText } from "../../registry/ui/changing-text";
import { StatTile } from "../../registry/ui/stat-tile";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./stat-tile.css";

const texts = defineTexts({
  ja: { label: "新しいお客様", unit: "社", note: "先月より＋12" },
  zh: { label: "新客户", unit: "家", note: "比上月 +12" },
  en: { label: "New customers", unit: "firms", note: "+12 on last month" },
});

export default function StatTileScene() {
  const t = useTexts(texts);
  const beat = useBeats(900);
  return (
    <Scene name="stat-tile" beat={beat} ground="gold">
      <StatTile
        main
        className="pv-customers"
        label={t.label}
        note={t.note}
        value={<ChangingText text={beat === 1 ? "42" : "48"} />}
        unit={t.unit}
        render={<dl />}
      />
      <svg
        className="pv-customers__line"
        viewBox="0 0 300 70"
        preserveAspectRatio="none"
      >
        <path d="M0 62C40 60 60 48 92 50S150 40 180 36S236 26 300 4" />
      </svg>
    </Scene>
  );
}
