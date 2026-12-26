import { type ComponentType, useState } from "react";
import { SegmentedControl } from "../../../registry/ui/segmented-control";
import {
  VoiceFace,
  type VoiceFaceProps,
  type VoiceState,
} from "../../../registry/ui/voice-face";
import { defineTexts, useTexts } from "../language";
import { GoldNow } from "./gold-now";
import "./gold-dough.css";

const texts = defineTexts({
  ja: {
    states: "状態",
    connecting: "接続中",
    listening: "聞く",
    thinking: "考える",
    speaking: "話す",
    now: "今の金色",
    plain: "A　つやなし",
    crisp: "B　くっきりしたつや",
    quiet: "C　控えめなつや",
  },
  zh: {
    states: "状态",
    connecting: "连接",
    listening: "听",
    thinking: "想",
    speaking: "说",
    now: "现在的金色",
    plain: "A　没有高光",
    crisp: "B　清晰的高光",
    quiet: "C　淡淡的高光",
  },
  en: {
    states: "States",
    connecting: "Rest",
    listening: "Listen",
    thinking: "Think",
    speaking: "Speak",
    now: "Today’s gold",
    plain: "A  No gloss",
    crisp: "B  Crisp gloss",
    quiet: "C  Quiet gloss",
  },
});

const grounds = ["surface", "sunken"] as const;
const smallSizes = [96, 48, 32] as const;

const Plain = (props: VoiceFaceProps) => (
  <VoiceFace className="pv-gold-dough__plain" {...props} />
);

const Quiet = (props: VoiceFaceProps) => (
  <VoiceFace className="pv-gold-dough__quiet" {...props} />
);

const versions: readonly {
  readonly name: "now" | "plain" | "crisp" | "quiet";
  readonly Face: ComponentType<VoiceFaceProps>;
}[] = [
  { name: "now", Face: GoldNow },
  { name: "plain", Face: Plain },
  { name: "crisp", Face: VoiceFace },
  { name: "quiet", Face: Quiet },
];

// Stands in for the level of a real voice: a while of syllables, then a pause.
function voice() {
  const now = performance.now();
  return now % 3600 < 2400 ? 0.2 + 0.7 * Math.abs(Math.sin(now / 90)) : 0;
}

export default function GoldDough() {
  const t = useTexts(texts);
  const [state, setState] = useState<VoiceState>("speaking");
  return (
    <div className="pv-gold-dough">
      <div className="pv-gold-dough__states">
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
      <div className="pv-gold-dough__grounds">
        {grounds.map((ground) => (
          <div
            key={ground}
            className="pv-gold-dough__ground"
            data-ground={ground}
          >
            {versions.map(({ name, Face }) => (
              <section key={name} className="pv-gold-dough__version">
                <h2 className="pv-gold-dough__name">{t[name]}</h2>
                <Face state={state} level={voice} />
                <div className="pv-gold-dough__small">
                  {smallSizes.map((size) => (
                    <Face key={size} state={state} level={voice} size={size} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
