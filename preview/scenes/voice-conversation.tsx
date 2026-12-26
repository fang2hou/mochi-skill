import { VoiceFace } from "../../registry/ui/voice-face";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./voice-conversation.css";

const texts = defineTexts({
  ja: ["来週の", "出張なんだけど…"],
  zh: ["下周我要", "去趟杭州……"],
  en: ["So, about ", "next week…"],
});

const voice = () => 0.35 + 0.3 * Math.sin(performance.now() / 130);

export default function VoiceConversationScene() {
  const [first, more] = useTexts(texts);
  const beat = useBeats(500, 900);
  return (
    <Scene name="voice-conversation" beat={beat}>
      <div className="pv-heard">
        <VoiceFace
          state="listening"
          level={beat === 0 ? 0 : voice}
          size={124}
        />
        <p>
          {first}
          <span>{more}</span>
        </p>
      </div>
    </Scene>
  );
}
