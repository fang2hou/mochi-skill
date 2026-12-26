import { Notice } from "../../registry/ui/notice";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./notice.css";

const texts = defineTexts({
  ja: { title: "土曜は停電です", text: "帰る前にパソコンの電源を。" },
  zh: { title: "周六停电检修", text: "下班前请关好电脑。" },
  en: { title: "No power Saturday", text: "Please shut down tonight." },
});

export default function NoticeScene() {
  const t = useTexts(texts);
  const beat = useBeats(700);
  return (
    <Scene name="notice" beat={beat}>
      <Notice tone="warning" title={t.title} className="pv-power">
        {t.text}
      </Notice>
    </Scene>
  );
}
