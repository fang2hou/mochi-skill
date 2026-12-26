import { Marker } from "../../registry/ui/marker";
import { Message, MessageContent } from "../../registry/ui/message";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./marker.css";

const texts = defineTexts({
  ja: { before: "また明日！", day: "今日", after: "おはよう！" },
  zh: { before: "明天见！", day: "今天", after: "早上好！" },
  en: { before: "See you tomorrow!", day: "Today", after: "Good morning!" },
});

export default function MarkerScene() {
  const t = useTexts(texts);
  const beat = useBeats(420, 900);
  return (
    <Scene name="marker" beat={beat}>
      <div className="pv-next-day">
        <Message from="user">
          <MessageContent>{t.before}</MessageContent>
        </Message>
        <Marker line>{t.day}</Marker>
        <Message from="user">
          <MessageContent>{t.after}</MessageContent>
        </Message>
      </div>
    </Scene>
  );
}
