import { useEffect, useState } from "react";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import {
  type VoiceCaption,
  VoiceConversation,
  type VoiceState,
} from "../../registry/ui/voice-conversation";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "音声での会話", zh: "语音对话", en: "Voice conversation" },
  group: "agents",
  order: 21,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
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
    basic: "基本用法",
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
    basic: "Basic",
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

function Basic() {
  const [muted, setMuted] = useState(false);
  return (
    <VoiceConversation
      state="listening"
      level={0.5}
      muted={muted}
      onMutedChange={setMuted}
      onInterrupt={() => console.log("interrupt")}
      onEnd={() => console.log("end")}
      style={{ flex: "none", width: "100%", maxWidth: 640, height: 460 }}
    />
  );
}

function States() {
  const t = useTexts(texts);
  const [state, setState] = useState<VoiceState>("speaking");
  const [muted, setMuted] = useState(false);
  const answer = t.answer;
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: "100%",
        maxWidth: 640,
      }}
    >
      <SegmentedControl
        label={t.states}
        value={state}
        onValueChange={setState}
        options={[
          { value: "connecting", label: t.names.connecting },
          { value: "listening", label: t.names.listening },
          { value: "thinking", label: t.names.thinking },
          { value: "speaking", label: t.names.speaking },
        ]}
      />
      <VoiceConversation
        state={state}
        level={0.6}
        caption={
          state === "speaking"
            ? { id: "answer", from: "agent", text: answer.join("") }
            : undefined
        }
        muted={muted}
        onMutedChange={setMuted}
        onInterrupt={() => setState("listening")}
        onEnd={() => setState("connecting")}
        style={{ flex: "none", width: "100%", height: 460 }}
      />
    </div>
  );
}

// Words as a service recognises them: the last two may still turn out otherwise.
function heardAfter(
  pieces: readonly (readonly string[])[],
  count: number,
): { readonly text: string; readonly rest: string } {
  const words = pieces.map(([word = ""]) => word);
  if (count > pieces.length) return { text: words.join(""), rest: "" };
  const settled = Math.max(0, count - 2);
  const [word = "", guess = word] = pieces[count - 1] ?? [];
  return {
    text: words.slice(0, settled).join(""),
    rest: words.slice(settled, Math.max(0, count - 1)).join("") + guess,
  };
}

// Stands in for the level of a real voice.
function murmur() {
  return 0.2 + 0.7 * Math.abs(Math.sin(performance.now() / 90));
}

const pauseMs = {
  connecting: 1000,
  listening: 460,
  thinking: 1500,
  speaking: 420,
} as const;

function Talking() {
  const t = useTexts(texts);
  const [state, setState] = useState<VoiceState>("connecting");
  const [step, setStep] = useState(0);
  const [muted, setMuted] = useState(false);
  const answer = t.answer;
  const question = t.question;
  const words = state === "speaking" ? answer.length : question.length;
  // Two steps pass before the first word of a question, and three after the last word.
  const spoken = step - (state === "listening" ? 2 : 0);
  const go = (next: VoiceState) => {
    setState(next);
    setStep(0);
  };
  useEffect(() => {
    if (muted && state === "listening") return undefined;
    const timer = window.setTimeout(() => {
      if (state === "connecting") go("listening");
      else if (state === "thinking") go("speaking");
      else if (spoken < words + 3) setStep(step + 1);
      else go(state === "listening" ? "thinking" : "listening");
    }, pauseMs[state]);
    return () => window.clearTimeout(timer);
  }, [state, step, spoken, words, muted]);
  const heard = heardAfter(
    question,
    state === "listening" ? Math.max(0, spoken) : Infinity,
  );
  const caption: VoiceCaption | undefined =
    state === "speaking"
      ? {
          id: "answer",
          from: "agent",
          text: answer.slice(0, step + 1).join(""),
          rest: answer.slice(step + 1).join(""),
        }
      : state === "thinking" || (state === "listening" && spoken > 0)
        ? { id: "question", from: "user", ...heard }
        : undefined;
  const isHeard =
    (state === "speaking" && step < words) ||
    (state === "listening" && !muted && spoken > 0 && spoken <= words);
  return (
    <VoiceConversation
      state={state}
      level={() => (isHeard ? murmur() : 0)}
      caption={caption}
      muted={muted}
      onMutedChange={setMuted}
      onInterrupt={() => go("listening")}
      onEnd={() => go("connecting")}
      style={{ flex: "none", width: "100%", maxWidth: 640, height: 460 }}
    />
  );
}

export default function VoiceConversationDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.states} note={t.statesNote} of={States} />
      <Example title={t.scene} note={t.sceneNote} of={Talking} />
    </Examples>
  );
}
