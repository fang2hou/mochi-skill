import { useEffect, useState } from "react";
import { Composer } from "../../registry/ui/composer";
import {
  Dictation,
  DictationButton,
  type DictationPhase,
} from "../../registry/ui/dictation";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "音声入力", zh: "语音输入", en: "Dictation" },
  group: "agents",
  order: 20,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    asking: "マイクの許可を待つ",
    listening: "聞き取り中",
    refused: "許可されなかった",
    silent: "何も聞こえない",
    broken: "途中で切れた",
    sample: "会議室を予約してください。",
    scene: "話して書く",
    sceneNote:
      "まだ確定していない言葉は薄く表示します。確定した文章は、送る前に直せます。録音はしていません。",
    pieces: [
      ["金曜日の"],
      ["午後に", "五号に"],
      ["空いている"],
      ["会議室を"],
      ["探して", "さがして"],
      ["ください。"],
    ],
    states: "状態",
    statesNote: "途中で切れても、それまでの言葉は残せます。",
    heard: "言葉が届いている",
  },
  zh: {
    basic: "基本用法",
    asking: "等待麦克风许可",
    listening: "正在聆听",
    refused: "没有获得许可",
    silent: "什么都没听到",
    broken: "中途断开",
    sample: "请帮我预订会议室。",
    scene: "用说话代替打字",
    sceneNote:
      "还没有确定的字词颜色较浅，确定后的文字可以先修改再发送。这里不会录音。",
    pieces: [
      ["请找一间"],
      ["周五下午"],
      ["有空的", "有孔的"],
      ["会议室"],
      ["。"],
    ],
    states: "状态",
    statesNote: "即使中途断开，已经识别出来的文字也可以保留。",
    heard: "已有文字",
  },
  en: {
    basic: "Basic",
    asking: "Asking for the microphone",
    listening: "Listening",
    refused: "Refused",
    silent: "Nothing heard",
    broken: "Broken off",
    sample: "Please book a meeting room.",
    scene: "Speak instead of typing",
    sceneNote:
      "Words that may still change are quieter. What has settled can be edited before you send it. Nothing is recorded here.",
    pieces: [
      ["Find a"],
      [" meeting room", " meeting rum"],
      [" that’s free"],
      [" on Friday"],
      [" afternoon."],
    ],
    states: "States",
    statesNote: "If it breaks off, the words that came until then can be kept.",
    heard: "Words have come",
  },
});

const room = { display: "flex", width: "100%", maxWidth: 420 } as const;

function Basic() {
  const t = useTexts(texts);
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);
  return (
    <Composer
      value={text}
      onValueChange={setText}
      onSend={() => setText("")}
      voice={<DictationButton onClick={() => setOpen(true)} />}
      row={
        open && (
          <Dictation
            phase="listening"
            level={0.5}
            onCancel={() => setOpen(false)}
            onRetry={() => setOpen(true)}
            onAccept={() => {
              setText(text + t.sample);
              setOpen(false);
            }}
          />
        )
      }
      style={{ width: 640 }}
    />
  );
}

function Asking() {
  return (
    <div style={room}>
      <Dictation
        phase="asking"
        onAccept={() => console.log("accept")}
        onCancel={() => console.log("cancel")}
        onRetry={() => console.log("retry")}
      />
    </div>
  );
}

function Listening() {
  const [since] = useState(() => Date.now() - 7000);
  return (
    <div style={room}>
      <Dictation
        phase="listening"
        since={since}
        level={0.5}
        onAccept={() => console.log("accept")}
        onCancel={() => console.log("cancel")}
        onRetry={() => console.log("retry")}
      />
    </div>
  );
}

function Refused() {
  const [phase, setPhase] = useState<DictationPhase>("refused");
  return (
    <div style={room}>
      <Dictation
        phase={phase}
        onAccept={() => console.log("accept")}
        onCancel={() => setPhase("refused")}
        onRetry={() => setPhase("asking")}
      />
    </div>
  );
}

function Silent() {
  const [phase, setPhase] = useState<DictationPhase>("silent");
  return (
    <div style={room}>
      <Dictation
        phase={phase}
        onAccept={() => console.log("accept")}
        onCancel={() => setPhase("silent")}
        onRetry={() => setPhase("asking")}
      />
    </div>
  );
}

function Broken() {
  const [phase, setPhase] = useState<DictationPhase>("broken");
  return (
    <div style={room}>
      <Dictation
        phase={phase}
        onAccept={() => console.log("accept")}
        onCancel={() => setPhase("broken")}
        onRetry={() => setPhase("asking")}
      />
    </div>
  );
}

function BrokenWithWords() {
  const [phase, setPhase] = useState<DictationPhase>("broken");
  return (
    <div style={room}>
      <Dictation
        phase={phase}
        heard
        onAccept={() => console.log("accept")}
        onCancel={() => setPhase("broken")}
        onRetry={() => setPhase("asking")}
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

function Speaking() {
  const t = useTexts(texts);
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<DictationPhase>();
  const [count, setCount] = useState(0);
  const [since, setSince] = useState<number>();
  const start = () => {
    setPhase("asking");
    setCount(0);
    setSince(undefined);
  };
  const speaks = phase === "listening" && count <= t.pieces.length;
  useEffect(() => {
    if (phase !== "asking" && !speaks) return undefined;
    const timer = window.setTimeout(
      () => {
        if (phase === "asking") {
          setPhase("listening");
          setSince(Date.now());
        } else setCount(count + 1);
      },
      phase === "asking" ? 900 : 520,
    );
    return () => window.clearTimeout(timer);
  }, [phase, speaks, count]);
  const heard = heardAfter(t.pieces, count);
  return (
    <Composer
      value={phase === undefined ? text : text + heard.text}
      onValueChange={setText}
      onSend={() => setText("")}
      uncertain={heard.rest}
      voice={<DictationButton onClick={start} />}
      row={
        phase !== undefined && (
          <Dictation
            phase={phase}
            since={since}
            level={() => (speaks && count > 0 ? murmur() : 0)}
            onCancel={() => setPhase(undefined)}
            onRetry={start}
            onAccept={() => {
              setText(text + heard.text + heard.rest);
              setPhase(undefined);
            }}
          />
        )
      }
      style={{ width: 640 }}
    />
  );
}

export default function DictationDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.asking} of={Asking} />
      <Example title={t.listening} of={Listening} />
      <Example title={t.refused} of={Refused} />
      <Example title={t.silent} of={Silent} />
      <Example title={t.broken} of={Broken} />
      <Example title={t.heard} note={t.statesNote} of={BrokenWithWords} />
      <Example title={t.scene} note={t.sceneNote} of={Speaking} />
    </Examples>
  );
}
