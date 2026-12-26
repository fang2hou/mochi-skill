import { Checkpoint } from "../../registry/ui/checkpoint";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./checkpoint.css";

const texts = defineTexts({
  ja: {
    before: "表紙を青にしました",
    name: "初稿",
    after: ["写真を3枚足しました", "見出しを変えました"],
  },
  zh: {
    before: "封面换成了蓝色",
    name: "初稿",
    after: ["加了三张照片", "标题放大了一号"],
  },
  en: {
    before: "Made the cover blue",
    name: "First draft",
    after: ["Added three photos", "Enlarged the title"],
  },
});

const stay = () => undefined;

export default function CheckpointScene() {
  const t = useTexts(texts);
  const beat = useBeats(200, 1100);
  return (
    <Scene name="checkpoint" beat={beat}>
      <div className="pv-way-back">
        <p>{t.before}</p>
        <Checkpoint name={t.name} onReturn={stay} />
        <div className="pv-way-back__after">
          {t.after.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </div>
    </Scene>
  );
}
