import { useState } from "react";
import { Slider } from "../../registry/ui/slider";
import { Toggle } from "../../registry/ui/toggle";
import { VoiceLevel } from "../../registry/ui/voice-level";
import {
  type DemoMeta,
  DemoRow,
  DemoSection,
  defineTexts,
  useTexts,
} from "../src/demo";
import { murmur } from "../src/voice-script";
import "./voice-level.css";

export const meta: DemoMeta = {
  title: { ja: "声の大きさ", zh: "音量波形", en: "Voice level" },
  group: "agents",
  order: 22,
};

const texts = defineTexts({
  ja: {
    scene: "声に合わせて動く",
    sceneNote:
      "声は中央から外へ広がります。黙っている間は点のまま動きません。動きを減らす設定では、1本の棒になります。",
    speak: "話す",
    states: "大きさ",
    level: "声の大きさ",
  },
  zh: {
    scene: "随声音起伏",
    sceneNote:
      "声音从中间向两边传开，没人说话时只是一排静止的点。开启减弱动态效果后，会变成一根横条。",
    speak: "说话",
    states: "音量",
    level: "音量",
  },
  en: {
    scene: "Moves with a voice",
    sceneNote:
      "The voice spreads from the middle, and the points stand still while nobody speaks. Under reduced motion it is one plain bar.",
    speak: "Speak",
    states: "Level",
    level: "Level",
  },
});

export default function VoiceLevelDemo() {
  const t = useTexts(texts);
  const [speaks, setSpeaks] = useState(true);
  const [level, setLevel] = useState(0.6);
  return (
    <>
      <DemoSection title={t.scene} props={["level"]} note={t.sceneNote}>
        <div className="pv-voice-level">
          <VoiceLevel level={() => (speaks ? murmur(performance.now()) : 0)} />
          <Toggle pressed={speaks} onPressedChange={setSpeaks}>
            {t.speak}
          </Toggle>
        </div>
      </DemoSection>
      <DemoSection title={t.states}>
        {[0, 0.3, 1].map((each) => (
          <DemoRow key={each} name={String(each)}>
            <VoiceLevel level={each} />
          </DemoRow>
        ))}
        <DemoRow>
          <div className="pv-voice-level">
            <VoiceLevel level={level} />
            <Slider
              label={t.level}
              showValue
              min={0}
              max={1}
              step={0.05}
              value={level}
              onValueChange={setLevel}
            />
          </div>
        </DemoRow>
      </DemoSection>
    </>
  );
}
