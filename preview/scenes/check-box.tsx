import { CheckBox } from "../../registry/ui/check-box";
import { Choice } from "../../registry/ui/choice";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./check-box.css";

const texts = defineTexts({
  ja: { room: "会議室の予約", slides: "資料の印刷", invite: "案内を送る" },
  zh: { room: "订会议室", slides: "打印资料", invite: "发出邀请" },
  en: { room: "Book the room", slides: "Print slides", invite: "Send invites" },
});

export default function CheckBoxScene() {
  const t = useTexts(texts);
  const beat = useBeats(160, 1300);
  return (
    <Scene name="check-box" beat={beat}>
      <div className="pv-to-do">
        <Choice control={<CheckBox checked />}>{t.room}</Choice>
        <Choice control={<CheckBox checked />}>{t.slides}</Choice>
        <Choice
          className="pv-to-do__next"
          control={
            <CheckBox
              checked={beat === 2}
              data-held={beat === 1 ? "" : undefined}
            />
          }
        >
          {t.invite}
        </Choice>
      </div>
    </Scene>
  );
}
