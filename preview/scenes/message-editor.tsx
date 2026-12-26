import { Button } from "../../registry/ui/button";
import { ChangingText } from "../../registry/ui/changing-text";
import { FieldBox } from "../../registry/ui/field-box";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./message-editor.css";

const texts = defineTexts({
  ja: {
    words: ["会議は", "木曜", "金曜", ""],
    cancel: "やめる",
    send: "送信",
  },
  zh: { words: ["改到", "周四", "周五", "开会"], cancel: "取消", send: "发送" },
  en: {
    words: ["Meet", "Monday", "Friday", ""],
    cancel: "Cancel",
    send: "Send",
  },
});

export default function MessageEditorScene() {
  const t = useTexts(texts);
  const beat = useBeats(1500);
  const [before, old, changed, after] = t.words;
  return (
    <Scene name="message-editor" beat={beat} ground="sunken">
      <FieldBox className="pv-rewritten">
        <p>
          {before}
          <ChangingText text={(beat === 1 ? changed : old) ?? ""} />
          {after}
        </p>
        <div>
          <Button tone="plain" size="small">
            {t.cancel}
          </Button>
          <Button tone="secondary" size="small">
            {t.send}
          </Button>
        </div>
      </FieldBox>
    </Scene>
  );
}
