import { useState } from "react";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { VoiceFace, type VoiceState } from "../../registry/ui/voice-face";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "声の顔", zh: "语音形象", en: "Voice face" },
  group: "agents",
  order: 23,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    scene: "聞く、考える、話す",
    sceneNote:
      "白く背を伸ばしているときは聞き、上を見ているときは考え、色づいて口があるときは話しています。",
    connecting: "接続中",
    listening: "聞く",
    thinking: "考える",
    speaking: "話す",
    states: "状態",
    muted: "ミュート中",
    atRest: "静止",
    sizes: "大きさ",
  },
  zh: {
    basic: "基本用法",
    scene: "听、想、说",
    sceneNote: "洁白挺立时在听，抬眼向上时在想，染上颜色、露出嘴巴时在说。",
    connecting: "连接",
    listening: "听",
    thinking: "想",
    speaking: "说",
    states: "状态",
    muted: "已静音",
    atRest: "静止",
    sizes: "大小",
  },
  en: {
    basic: "Basic",
    scene: "It listens, thinks and speaks",
    sceneNote:
      "White and upright, it listens. Looking up, it thinks. In colour, with a mouth, it speaks.",
    connecting: "Connecting",
    listening: "Listening",
    thinking: "Thinking",
    speaking: "Speaking",
    states: "States",
    muted: "Muted",
    atRest: "At rest",
    sizes: "Sizes",
  },
});

function Basic() {
  return (
    <VoiceFace state="listening" size={96} style={{ margin: "20px 28px" }} />
  );
}

function States() {
  return (
    <Variants by="state">
      <VoiceFace
        state="connecting"
        level={0.4}
        size={96}
        style={{ margin: "20px 28px" }}
      />
      <VoiceFace
        state="listening"
        level={0.4}
        size={96}
        style={{ margin: "20px 28px" }}
      />
      <VoiceFace
        state="thinking"
        level={0.4}
        size={96}
        style={{ margin: "20px 28px" }}
      />
      <VoiceFace
        state="speaking"
        level={0.4}
        size={96}
        style={{ margin: "20px 28px" }}
      />
    </Variants>
  );
}

function Muted() {
  return (
    <VoiceFace
      state="listening"
      muted
      size={96}
      style={{ margin: "20px 28px" }}
    />
  );
}

function AtRest() {
  return (
    <VoiceFace
      state="speaking"
      atRest
      size={96}
      style={{ margin: "20px 28px" }}
    />
  );
}

function Sizes() {
  return (
    <Variants by="size">
      <VoiceFace
        state="speaking"
        level={0.5}
        size={40}
        style={{ margin: "12px 16px" }}
      />
      <VoiceFace
        state="speaking"
        level={0.5}
        size={72}
        style={{ margin: "20px 28px" }}
      />
      <VoiceFace
        state="speaking"
        level={0.5}
        size={140}
        style={{ margin: "32px 40px" }}
      />
    </Variants>
  );
}

// Stands in for the level of a real voice: a while of syllables, then a pause.
function voice() {
  const now = performance.now();
  return now % 3600 < 2400 ? 0.2 + 0.7 * Math.abs(Math.sin(now / 90)) : 0;
}

function Talking() {
  const t = useTexts(texts);
  const [state, setState] = useState<VoiceState>("listening");
  return (
    <div
      style={{
        display: "grid",
        justifyItems: "center",
        gap: 56,
        paddingBlockStart: 40,
      }}
    >
      <VoiceFace state={state} level={voice} />
      <SegmentedControl
        label={t.states}
        value={state}
        onValueChange={setState}
        options={[
          { value: "connecting", label: t.connecting },
          { value: "listening", label: t.listening },
          { value: "thinking", label: t.thinking },
          { value: "speaking", label: t.speaking },
        ]}
      />
    </div>
  );
}

export default function VoiceFaceDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.states} of={States} />
      <Example title={t.muted} of={Muted} />
      <Example title={t.atRest} of={AtRest} />
      <Example title={t.sizes} of={Sizes} />
      <Example title={t.scene} note={t.sceneNote} of={Talking} />
    </Examples>
  );
}
