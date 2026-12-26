import { useEffect, useState } from "react";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import {
  type VoiceCaption,
  VoiceConversation,
  type VoiceState,
} from "../../registry/ui/voice-conversation";
import { type DemoMeta, DemoSection, defineTexts, useTexts } from "../src/demo";
import { heardAfter, type HeardPiece, murmur } from "../src/voice-script";
import "./voice-conversation.css";

export const meta: DemoMeta = {
  title: { ja: "音声での会話", zh: "语音对话", en: "Voice conversation" },
  group: "agents",
  order: 21,
};

interface ConversationTexts {
  readonly scene: string;
  readonly sceneNote: string;
  readonly states: string;
  readonly statesNote: string;
  readonly names: Readonly<Record<VoiceState, string>>;
  readonly question: readonly HeardPiece[];
  readonly answer: readonly string[];
}

const texts = defineTexts<ConversationTexts>({
  ja: {
    scene: "話してたずねる",
    sceneNote:
      "話している途中でもさえぎれます。Escapeで終了します。声は録音も再生もしていません。",
    states: "状態",
    statesNote: "声と言葉はアプリから渡します。",
    names: {
      connecting: "接続中",
      listening: "聞く",
      thinking: "考える",
      speaking: "話す",
    },
    question: [
      ["納品は"],
      ["いつに", "五つに"],
      ["なり"],
      ["ますか？", "ます"],
    ],
    answer: ["1月15日", "の午前に", "お届け", "できます。"],
  },
  zh: {
    scene: "开口提问",
    sceneNote:
      "说到一半也可以打断，按 Escape 结束。这里不会录音，也不会播放声音。",
    states: "状态",
    statesNote: "音量和文字都由应用传入。",
    names: {
      connecting: "连接",
      listening: "听",
      thinking: "想",
      speaking: "说",
    },
    question: [["什么时候"], ["可以", "可一"], ["送货？"]],
    answer: ["1 月 15 日", "上午", "可以", "送到。"],
  },
  en: {
    scene: "Ask out loud",
    sceneNote:
      "You can break in while it speaks, and Escape ends it. Nothing is recorded or played here.",
    states: "States",
    statesNote: "The level and the words come from the app.",
    names: {
      connecting: "Connecting",
      listening: "Listening",
      thinking: "Thinking",
      speaking: "Speaking",
    },
    question: [["When will"], [" the order", " the older"], [" arrive?"]],
    answer: ["On the morning", " of the fifteenth", " of January."],
  },
});

const pauseMs: Readonly<Record<VoiceState, number>> = {
  connecting: 1000,
  listening: 460,
  thinking: 1500,
  speaking: 420,
};
// Steps before the first word, and after the last one.
const before = 2;
const after = 3;

function Talking() {
  const t = useTexts(texts);
  const [state, setState] = useState<VoiceState>("connecting");
  const [step, setStep] = useState(0);
  const [muted, setMuted] = useState(false);
  const words = state === "speaking" ? t.answer.length : t.question.length;
  const spoken = step - (state === "listening" ? before : 0);
  useEffect(() => {
    if (muted && state === "listening") return undefined;
    const go = (next: VoiceState) => {
      setState(next);
      setStep(0);
    };
    const timer = window.setTimeout(() => {
      if (state === "connecting") go("listening");
      else if (state === "thinking") go("speaking");
      else if (spoken < words + after) setStep(step + 1);
      else go(state === "listening" ? "thinking" : "listening");
    }, pauseMs[state]);
    return () => window.clearTimeout(timer);
  }, [state, step, spoken, words, muted]);
  const heard = heardAfter(
    t.question,
    state === "listening" ? Math.max(0, spoken) : Infinity,
  );
  const caption: VoiceCaption | undefined =
    state === "speaking"
      ? {
          id: "answer",
          from: "agent",
          text: t.answer.slice(0, step + 1).join(""),
          rest: t.answer.slice(step + 1).join(""),
        }
      : state === "thinking" || (state === "listening" && spoken > 0)
        ? { id: "question", from: "user", ...heard }
        : undefined;
  const isHeard =
    (state === "speaking" && step < words) ||
    (state === "listening" && !muted && spoken > 0 && spoken <= words);
  return (
    <VoiceConversation
      className="pv-voice-conversation"
      state={state}
      level={() => (isHeard ? murmur(performance.now()) : 0)}
      caption={caption}
      muted={muted}
      onMutedChange={setMuted}
      onInterrupt={() => {
        setState("listening");
        setStep(0);
      }}
      onEnd={() => {
        setState("connecting");
        setStep(0);
      }}
    />
  );
}

const states = ["connecting", "listening", "thinking", "speaking"] as const;

const sentence = (words: readonly string[]) => words.join("");

function States() {
  const t = useTexts(texts);
  const [state, setState] = useState<VoiceState>("speaking");
  const [muted, setMuted] = useState(false);
  return (
    <div className="pv-voice-conversation-states">
      <SegmentedControl
        label={t.states}
        value={state}
        onValueChange={setState}
        options={states.map((value) => ({ value, label: t.names[value] }))}
      />
      <VoiceConversation
        className="pv-voice-conversation"
        state={state}
        level={0.6}
        caption={
          state === "speaking"
            ? { id: "answer", from: "agent", text: sentence(t.answer) }
            : undefined
        }
        muted={muted}
        onMutedChange={setMuted}
        onInterrupt={() => setState("listening")}
        onEnd={() => setState("connecting")}
      />
    </div>
  );
}

export default function VoiceConversationDemo() {
  const t = useTexts(texts);
  return (
    <>
      <DemoSection
        title={t.scene}
        props={["state", "caption", "onInterrupt"]}
        note={t.sceneNote}
      >
        <Talking />
      </DemoSection>
      <DemoSection
        title={t.states}
        props={["level", "muted"]}
        note={t.statesNote}
      >
        <States />
      </DemoSection>
    </>
  );
}
