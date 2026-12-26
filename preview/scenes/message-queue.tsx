import { MessageQueue } from "../../registry/ui/message-queue";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./message-queue.css";

const texts = defineTexts({
  ja: ["参加者にメールする", "お弁当を頼む", "会議室を取る"],
  zh: ["给大家发通知", "订十份盒饭", "借一间会议室"],
  en: ["Email everyone", "Order lunch", "Book a room"],
});

const stay = () => undefined;

export default function MessageQueueScene() {
  const orders = useTexts(texts);
  const beat = useBeats(1500);
  return (
    <Scene name="message-queue" beat={beat} ground="desk">
      <MessageQueue
        className="pv-errands"
        messages={orders
          .map((text) => ({ id: text, text }))
          .slice(beat === 1 ? 1 : 0)}
        onEdit={stay}
        onRemove={stay}
        onSendNow={stay}
      />
    </Scene>
  );
}
