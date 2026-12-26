import { FileText } from "lucide-react";
import { ChangingText } from "../../registry/ui/changing-text";
import { Icon } from "../../registry/ui/icon";
import { ProgressBar } from "../../registry/ui/progress-bar";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./progress-bar.css";

const texts = defineTexts({
  ja: { file: "四半期報告.pdf", left: ["残り40秒", "残り25秒", "残り10秒"] },
  zh: {
    file: "季度报告.pdf",
    left: ["还剩 40 秒", "还剩 25 秒", "还剩 10 秒"],
  },
  en: { file: "Q3 report.pdf", left: ["40 s left", "25 s left", "10 s left"] },
});

export default function ProgressBarScene() {
  const t = useTexts(texts);
  const beat = useBeats(500, 1000);
  const share = [64, 78, 91][beat] ?? 64;
  return (
    <Scene name="progress-bar" beat={beat}>
      <div className="pv-upload">
        <Icon icon={FileText} size={24} />
        <strong>{t.file}</strong>
        <ChangingText className="ui-tabular" text={`${share}%`} />
        <ProgressBar value={share} />
        <ChangingText className="pv-upload__left" text={t.left[beat] ?? ""} />
      </div>
    </Scene>
  );
}
