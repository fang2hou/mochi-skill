import { Avatar } from "../../registry/ui/avatar";
import { FactList } from "../../registry/ui/facts";
import {
  PreviewCardDetail,
  PreviewCardHead,
  PreviewCardTitle,
} from "../../registry/ui/preview-card";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./preview-card.css";

const texts = defineTexts({
  ja: {
    text: ["領収書は", "田中さん", "まで。"],
    short: "田中",
    name: "田中 美咲",
    place: ["経理部", "3階"],
    phone: ["内線", "8021"],
  },
  zh: {
    text: ["发票交给", "周明", "就行。"],
    short: "周",
    name: "周明",
    place: ["财务部", "3 楼"],
    phone: ["分机", "8021"],
  },
  en: {
    text: ["Ask ", "Emma", " for the keys."],
    short: "EC",
    name: "Emma Clark",
    place: ["Front desk", "Floor 3"],
    phone: ["Phone", "8021"],
  },
});

export default function PreviewCardScene() {
  const t = useTexts(texts);
  const beat = useBeats(560);
  const [before, name, after] = t.text;
  const [label = "", number] = t.phone;
  const open = beat === 0 ? "" : undefined;
  return (
    <Scene name="preview-card" beat={beat}>
      <div className="ui-preview-card ui-pop" data-side="top" data-open={open}>
        <PreviewCardHead
          mark={
            <Avatar tone="accent" size="large">
              {t.short}
            </Avatar>
          }
        >
          <PreviewCardTitle>{t.name}</PreviewCardTitle>
          <PreviewCardDetail items={t.place} />
        </PreviewCardHead>
        <FactList items={[[label, number]]} />
      </div>
      <p className="pv-mention">
        {before}
        <span className="ui-preview-card__trigger" data-popup-open={open}>
          {name}
        </span>
        {after}
      </p>
    </Scene>
  );
}
