import { useState } from "react";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { VoiceFace, type VoiceState } from "../../registry/ui/voice-face";
import {
  type DemoMeta,
  DemoRow,
  DemoSection,
  defineTexts,
  useTexts,
} from "../src/demo";
import { murmur } from "../src/voice-script";
import "./voice-face.css";

export const meta: DemoMeta = {
  title: { ja: "声の顔", zh: "语音形象", en: "Voice face" },
  group: "agents",
  order: 23,
};

const texts = defineTexts({
  ja: {
    scene: "聞く、考える、話す",
    sceneNote:
      "白く背を伸ばしているときは聞き、上を見ているときは考え、きなこ色で口があるときは話しています。",
    connecting: "接続中",
    listening: "聞く",
    thinking: "考える",
    speaking: "話す",
    states: "状態",
    muted: "ミュート中",
    sizes: "大きさ",
  },
  zh: {
    scene: "听、想、说",
    sceneNote: "洁白挺立时在听，抬眼向上时在想，裹上豆粉、露出嘴巴时在说。",
    connecting: "连接",
    listening: "听",
    thinking: "想",
    speaking: "说",
    states: "状态",
    muted: "已静音",
    sizes: "大小",
  },
  en: {
    scene: "It listens, thinks and speaks",
    sceneNote:
      "White and upright, it listens. Looking up, it thinks. Golden, with a mouth, it speaks.",
    connecting: "Connecting",
    listening: "Listening",
    thinking: "Thinking",
    speaking: "Speaking",
    states: "States",
    muted: "Muted",
    sizes: "Sizes",
  },
});

const states = ["connecting", "listening", "thinking", "speaking"] as const;

const voice = () => {
  const now = performance.now();
  return now % 3600 < 2400 ? murmur(now) : 0;
};

export default function VoiceFaceDemo() {
  const t = useTexts(texts);
  const [state, setState] = useState<VoiceState>("listening");
  return (
    <>
      <DemoSection
        title={t.scene}
        props={["state", "level"]}
        note={t.sceneNote}
      >
        <div className="pv-voice-face">
          <VoiceFace state={state} level={voice} />
          <SegmentedControl
            label={t.states}
            value={state}
            onValueChange={setState}
            options={states.map((value) => ({ value, label: t[value] }))}
          />
        </div>
      </DemoSection>
      <DemoSection title={t.states} props={["muted"]}>
        {states.map((each) => (
          <DemoRow key={each} name={each}>
            <span className="pv-voice-face-room">
              <VoiceFace state={each} level={0.4} size={96} />
            </span>
          </DemoRow>
        ))}
        <DemoRow name="muted" label={t.muted}>
          <span className="pv-voice-face-room">
            <VoiceFace state="listening" muted size={96} />
          </span>
        </DemoRow>
      </DemoSection>
      <DemoSection title={t.sizes} props={["size"]}>
        {[40, 72, 140].map((size) => (
          <DemoRow key={size} measure={`${size}px`}>
            <span className="pv-voice-face-room">
              <VoiceFace state="speaking" level={0.5} size={size} />
            </span>
          </DemoRow>
        ))}
      </DemoSection>
    </>
  );
}
