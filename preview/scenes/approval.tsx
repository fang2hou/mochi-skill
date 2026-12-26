import { Approval } from "../../registry/ui/approval";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./approval.css";

const texts = defineTexts({
  ja: {
    ask: "請求書を送りますか？",
    yes: "送る",
    no: "やめる",
    done: "送信しました",
  },
  zh: { ask: "把发票寄出去吗？", yes: "寄出", no: "先不寄", done: "已寄出" },
  en: { ask: "Send the invoice?", yes: "Send", no: "Not yet", done: "Sent" },
});

export default function ApprovalScene() {
  const t = useTexts(texts);
  const beat = useBeats(200, 1500);
  return (
    <Scene name="approval" beat={beat} ground="gold">
      <Approval
        withoutWords
        request={t.ask}
        allowLabel={t.yes}
        refuseLabel={t.no}
        allowedText={t.done}
        decision={beat === 2 ? "allowed" : undefined}
      />
    </Scene>
  );
}
