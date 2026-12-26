import { Button } from "../../registry/ui/button";
import { ErrorBar } from "../../registry/ui/error-bar";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./error-bar.css";

const texts = defineTexts({
  ja: {
    failed: "未送信",
    again: "再送",
    lines: ["田中さま", "見積書です。", "ご確認ください。"],
  },
  zh: {
    failed: "没发出去",
    again: "重试",
    lines: ["王经理，您好：", "报价单已附上，", "方便时请您看一下。"],
  },
  en: {
    failed: "Not sent",
    again: "Retry",
    lines: ["Dear Ms Reed,", "Here is our quote.", "Let me know!"],
  },
});

export default function ErrorBarScene() {
  const t = useTexts(texts);
  const beat = useBeats(200, 1100);
  return (
    <Scene name="error-bar" beat={beat}>
      <div className="pv-mail">
        <ErrorBar
          role={undefined}
          action={
            <Button
              tone="ghost"
              size="compact"
              data-held={beat === 1 ? "" : undefined}
            >
              {t.again}
            </Button>
          }
        >
          {t.failed}
        </ErrorBar>
        {t.lines.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </Scene>
  );
}
