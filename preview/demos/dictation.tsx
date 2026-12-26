import { useEffect, useRef, useState } from "react";
import { Composer } from "../../registry/ui/composer";
import {
  Dictation,
  DictationButton,
  type DictationPhase,
} from "../../registry/ui/dictation";
import {
  type DemoMeta,
  DemoRow,
  DemoSection,
  defineTexts,
  useTexts,
} from "../src/demo";
import { heardAfter, type HeardPiece, murmur } from "../src/voice-script";
import "./dictation.css";

export const meta: DemoMeta = {
  title: { ja: "音声入力", zh: "语音输入", en: "Dictation" },
  group: "agents",
  order: 20,
};

interface DictationTexts {
  readonly scene: string;
  readonly sceneNote: string;
  readonly pieces: readonly HeardPiece[];
  readonly states: string;
  readonly statesNote: string;
  readonly heard: string;
}

const texts = defineTexts<DictationTexts>({
  ja: {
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

const askingMs = 900;
const wordMs = 520;

function Speaking() {
  const { pieces } = useTexts(texts);
  const field = useRef<HTMLTextAreaElement>(null);
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<DictationPhase>();
  const [count, setCount] = useState(0);
  const [since, setSince] = useState<number>();
  const start = () => {
    setPhase("asking");
    setCount(0);
    setSince(undefined);
  };
  const speaks = phase === "listening" && count <= pieces.length;
  useEffect(() => {
    if (phase !== "asking" && !speaks) return undefined;
    const timer = window.setTimeout(
      () => {
        if (phase === "asking") {
          setPhase("listening");
          setSince(Date.now());
        } else setCount(count + 1);
      },
      phase === "asking" ? askingMs : wordMs,
    );
    return () => window.clearTimeout(timer);
  }, [phase, speaks, count]);
  const heard = heardAfter(pieces, count);
  return (
    <Composer
      ref={field}
      className="pv-dictation"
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
            level={() => (speaks && count > 0 ? murmur(performance.now()) : 0)}
            onCancel={() => setPhase(undefined)}
            onRetry={start}
            onAccept={() => {
              setText(text + heard.text + heard.rest);
              setPhase(undefined);
            }}
          />
        )
      }
    />
  );
}

const phases = ["asking", "listening", "refused", "silent", "broken"] as const;

function State({
  phase,
  heard = false,
}: {
  readonly phase: DictationPhase;
  readonly heard?: boolean;
}) {
  const [now, setNow] = useState(phase);
  const [since] = useState(() => Date.now() - 7000);
  return (
    <div className="pv-dictation-row">
      <Dictation
        phase={now}
        since={now === "listening" ? since : undefined}
        level={0.5}
        heard={heard}
        onAccept={() => undefined}
        onCancel={() => setNow(phase)}
        onRetry={() => setNow("asking")}
      />
    </div>
  );
}

export default function DictationDemo() {
  const t = useTexts(texts);
  return (
    <>
      <DemoSection
        title={t.scene}
        props={["voice", "row", "uncertain"]}
        note={t.sceneNote}
      >
        <Speaking />
      </DemoSection>
      <DemoSection
        title={t.states}
        props={["phase", "heard"]}
        note={t.statesNote}
      >
        {phases.map((phase) => (
          <DemoRow key={phase} name={phase}>
            <State phase={phase} />
          </DemoRow>
        ))}
        <DemoRow name={["broken", "heard"]} label={t.heard}>
          <State phase="broken" heard />
        </DemoRow>
      </DemoSection>
    </>
  );
}
