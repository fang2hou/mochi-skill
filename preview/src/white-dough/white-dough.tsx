import { type ComponentType, useLayoutEffect, useRef, useState } from "react";
import { SegmentedControl } from "../../../registry/ui/segmented-control";
import { mochi, mochiHeight, pathOf } from "../../../registry/ui/soft-shape";
import {
  VoiceFace,
  type VoiceFaceProps,
  type VoiceState,
} from "../../../registry/ui/voice-face";
import { defineTexts, useTexts } from "../language";
import { DoughBefore } from "./dough-before";
import "./white-dough.css";

const texts = defineTexts({
  ja: {
    states: "状態",
    connecting: "接続中",
    listening: "聞く",
    thinking: "考える",
    speaking: "話す",
    today: "今の白",
    crescent: "1　三日月の影",
    edge: "2　縁に沿う影",
    gloss: "3　小さなつや",
  },
  zh: {
    states: "状态",
    connecting: "连接",
    listening: "听",
    thinking: "想",
    speaking: "说",
    today: "现在的白色",
    crescent: "1　月牙形阴影",
    edge: "2　贴边的阴影",
    gloss: "3　一点高光",
  },
  en: {
    states: "States",
    connecting: "Rest",
    listening: "Listen",
    thinking: "Think",
    speaking: "Speak",
    today: "Today’s white",
    crescent: "1  Crescent shade",
    edge: "2  Shade along the edge",
    gloss: "3  Small gloss",
  },
});

const grounds = ["surface", "sunken"] as const;
const smallSizes = [96, 48, 32] as const;

const litNearEdge = mochi({ wide: 0.945, tall: 1 - 8.2 / mochiHeight, out: 0 });
const edgePath = `M-20 -20H120V88H-20Z${pathOf((turn) => {
  const { x, y } = litNearEdge(turn);
  return { x: x - 0.3, y: y - 6 };
}, 40)}`;

// The part has one drawing. This try has another shape for its shade, and all else from the part.
function EdgeShade(props: VoiceFaceProps) {
  const own = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const face = own.current;
    face?.querySelector(".ui-voice-face__shade")?.setAttribute("d", edgePath);
    face?.querySelector("feGaussianBlur")?.setAttribute("stdDeviation", "2.2");
  }, []);
  return <VoiceFace ref={own} className="pv-white-dough__edge" {...props} />;
}

const SmallGloss = (props: VoiceFaceProps) => (
  <VoiceFace className="pv-white-dough__gloss" {...props} />
);

const versions: readonly {
  readonly name: "today" | "crescent" | "edge" | "gloss";
  readonly Face: ComponentType<VoiceFaceProps>;
}[] = [
  { name: "today", Face: DoughBefore },
  { name: "crescent", Face: VoiceFace },
  { name: "edge", Face: EdgeShade },
  { name: "gloss", Face: SmallGloss },
];

// Stands in for the level of a real voice: a while of syllables, then a pause.
function voice() {
  const now = performance.now();
  return now % 3600 < 2400 ? 0.2 + 0.7 * Math.abs(Math.sin(now / 90)) : 0;
}

export default function WhiteDough() {
  const t = useTexts(texts);
  const [state, setState] = useState<VoiceState>("listening");
  return (
    <div className="pv-white-dough">
      <div className="pv-white-dough__states">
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
      <div className="pv-white-dough__grounds">
        {grounds.map((ground) => (
          <div
            key={ground}
            className="pv-white-dough__ground"
            data-ground={ground}
          >
            {versions.map(({ name, Face }) => (
              <section key={name} className="pv-white-dough__version">
                <h2 className="pv-white-dough__name">{t[name]}</h2>
                <Face state={state} level={voice} />
                <div className="pv-white-dough__small">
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
