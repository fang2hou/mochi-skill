import { Button } from "../../registry/ui/button";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "../../registry/ui/dialog.css";
import "./dialog.css";

const texts = defineTexts({
  ja: {
    title: "全員に送りますか？",
    text: "128名にメールが届きます。",
    cancel: "やめる",
    send: "送信",
  },
  zh: {
    title: "发给所有人吗？",
    text: "128 位同事会收到邮件。",
    cancel: "取消",
    send: "发送",
  },
  en: {
    title: "Send to everyone?",
    text: "128 people get an email.",
    cancel: "Cancel",
    send: "Send",
  },
});

export default function DialogScene() {
  const t = useTexts(texts);
  const beat = useBeats(520, 700);
  const open = beat === 1 ? undefined : "";
  return (
    <Scene name="dialog" beat={beat}>
      <div className="pv-letter">
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="ui-dialog__backdrop" data-open={open} />
      <div className="ui-dialog ui-dialog--small" data-open={open}>
        <div className="ui-dialog__header">
          <strong className="ui-dialog__title">{t.title}</strong>
          <span className="ui-dialog__description">{t.text}</span>
        </div>
        <div className="ui-dialog__footer">
          <Button tone="ghost">{t.cancel}</Button>
          <Button tone="primary">{t.send}</Button>
        </div>
      </div>
    </Scene>
  );
}
