import { useState } from "react";
import { Slider } from "../../registry/ui/slider";
import { Toggle } from "../../registry/ui/toggle";
import { VoiceLevel } from "../../registry/ui/voice-level";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "声の大きさ", zh: "音量波形", en: "Voice level" },
  group: "agents",
  order: 22,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    silent: "無音",
    quiet: "小さな声",
    loud: "大きな声",
    slider: "値を変える",
    scene: "声に合わせて動く",
    sceneNote:
      "声は中央から外へ広がります。黙っている間は点のまま動きません。動きを減らす設定では、1本の棒になります。",
    speak: "話す",
    states: "大きさ",
    level: "声の大きさ",
  },
  zh: {
    basic: "基本用法",
    silent: "静音时",
    quiet: "小声",
    loud: "大声",
    slider: "改变数值",
    scene: "随声音起伏",
    sceneNote:
      "声音从中间向两边传开，没人说话时只是一排静止的点。开启减弱动态效果后，会变成一根横条。",
    speak: "说话",
    states: "音量",
    level: "音量",
  },
  en: {
    basic: "Basic",
    silent: "Silence",
    quiet: "A quiet voice",
    loud: "A loud voice",
    slider: "Changing the value",
    scene: "Moves with a voice",
    sceneNote:
      "The voice spreads from the middle, and the points stand still while nobody speaks. Under reduced motion it is one plain bar.",
    speak: "Speak",
    states: "Level",
    level: "Level",
  },
});

function Basic() {
  return <VoiceLevel level={0.6} style={{ width: 160 }} />;
}

function Silent() {
  return (
    <Variants by="level">
      <VoiceLevel level={0} style={{ width: 160 }} />
    </Variants>
  );
}

function Quiet() {
  return (
    <Variants by="level">
      <VoiceLevel level={0.3} style={{ width: 160 }} />
    </Variants>
  );
}

function Loud() {
  return (
    <Variants by="level">
      <VoiceLevel level={1} style={{ width: 160 }} />
    </Variants>
  );
}

function WithSlider() {
  const t = useTexts(texts);
  const [level, setLevel] = useState(0.6);
  return (
    <div
      style={{
        display: "grid",
        justifyItems: "center",
        gap: "var(--space-8)",
        width: 320,
      }}
    >
      <VoiceLevel level={level} style={{ width: 160 }} />
      <Slider
        label={t.level}
        showValue
        min={0}
        max={1}
        step={0.05}
        value={level}
        onValueChange={setLevel}
        style={{ width: "100%" }}
      />
    </div>
  );
}

// Stands in for the level of a real voice.
function murmur() {
  return 0.2 + 0.7 * Math.abs(Math.sin(performance.now() / 90));
}

function Speaking() {
  const t = useTexts(texts);
  const [speaks, setSpeaks] = useState(true);
  return (
    <div
      style={{
        display: "grid",
        justifyItems: "center",
        gap: "var(--space-8)",
      }}
    >
      <VoiceLevel
        level={() => (speaks ? murmur() : 0)}
        style={{ width: 160 }}
      />
      <Toggle pressed={speaks} onPressedChange={setSpeaks}>
        {t.speak}
      </Toggle>
    </div>
  );
}

export default function VoiceLevelDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.silent} of={Silent} />
      <Example title={t.quiet} of={Quiet} />
      <Example title={t.loud} of={Loud} />
      <Example title={t.slider} of={WithSlider} />
      <Example title={t.scene} note={t.sceneNote} of={Speaking} />
    </Examples>
  );
}
