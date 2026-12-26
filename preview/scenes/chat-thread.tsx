import { Message, MessageContent } from "../../registry/ui/message";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./chat-thread.css";

const texts = defineTexts({
  ja: {
    before: "開店は11時半です。",
    question: "雨でも行ける？",
    answer: "はい、地下道から",
    more: "そのまま行けます。",
  },
  zh: {
    before: "面馆十一点半开门。",
    question: "下雨也方便吗？",
    answer: "方便，走地下通道",
    more: "直接就能到。",
  },
  en: {
    before: "It opens at 11:30.",
    question: "Even in the rain?",
    answer: "Yes, by the tunnel",
    more: "you stay dry.",
  },
});

export default function ChatThreadScene() {
  const t = useTexts(texts);
  const beat = useBeats(500, 1500);
  return (
    <Scene name="chat-thread" beat={beat}>
      <div className="pv-rainy">
        <Message from="agent">
          <MessageContent>{t.before}</MessageContent>
        </Message>
        <Message from="user">
          <MessageContent>{t.question}</MessageContent>
        </Message>
        <div className="pv-rainy__answer">
          <p>
            {t.answer}
            <i />
          </p>
          <p>
            {t.more}
            <i />
          </p>
        </div>
      </div>
    </Scene>
  );
}
