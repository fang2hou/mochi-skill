import { FeedbackButton } from "../../registry/ui/feedback";
import { Icon } from "../../registry/ui/icon";
import { Send } from "lucide-react";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./feedback.css";

const texts = defineTexts({
  ja: "申請する",
  zh: "提交申请",
  en: "Send request",
});

const states = ["done", "idle", "working"] as const;

export default function FeedbackScene() {
  const label = useTexts(texts);
  const beat = useBeats(700, 1100);
  return (
    <Scene name="feedback" beat={beat} ground="sunken">
      <FeedbackButton
        tone="primary"
        feedback={states[beat] ?? "done"}
        leading={<Icon icon={Send} />}
      >
        {label}
      </FeedbackButton>
    </Scene>
  );
}
