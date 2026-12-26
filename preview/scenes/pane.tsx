import { Button } from "../../registry/ui/button";
import { Card } from "../../registry/ui/card";
import { ErrorBar } from "../../registry/ui/error-bar";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./pane.css";

const texts = defineTexts({
  ja: { today: "今日", time: "14:00", what: "歯医者", retry: "再試行" },
  zh: { today: "今天", time: "14:00", what: "看牙医", retry: "重试" },
  en: { today: "Today", time: "14:00", what: "Dentist", retry: "Try again" },
});

export default function PaneScene() {
  const t = useTexts(texts);
  const beat = useBeats(160, 1300);
  return (
    <Scene name="pane" beat={beat} ground="sunken">
      <div className="pv-panes">
        <Card>
          <span>{t.today}</span>
          <strong>{t.time}</strong>
          <span>{t.what}</span>
        </Card>
        <Card>
          <div className="pv-panes__chart">
            <i />
            <i />
            <i />
            <i />
          </div>
          <ErrorBar
            action={
              <Button
                tone="ghost"
                size="small"
                data-held={beat === 1 ? "" : undefined}
              >
                {t.retry}
              </Button>
            }
          />
        </Card>
      </div>
    </Scene>
  );
}
