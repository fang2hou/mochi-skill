import { useEffect, useState } from "react";
import {
  Message,
  MessageActions,
  MessageContent,
  MessageCopy,
} from "../../registry/ui/message";
import { ReadAloud, type Reading } from "../../registry/ui/read-aloud";
import {
  type DemoMeta,
  DemoRow,
  DemoSection,
  defineTexts,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "読み上げ", zh: "朗读", en: "Read aloud" },
  group: "agents",
  order: 24,
};

const texts = defineTexts({
  ja: {
    scene: "回答を聞く",
    sceneNote:
      "停止ボタンは最後に現れるので、ほかのボタンは動きません。声は流れず、6秒で読み終わります。",
    answer:
      "会議室は金曜日の15時から空いています。予約する場合は、参加する人数を教えてください。",
    states: "状態",
    disabled: "無効",
  },
  zh: {
    scene: "听回答",
    sceneNote:
      "停止按钮出现在最后，其他按钮都不会移动。这里没有声音，六秒后读完。",
    answer: "会议室周五下午三点以后有空。需要预订的话，请告诉我参加的人数。",
    states: "状态",
    disabled: "禁用",
  },
  en: {
    scene: "Listen to an answer",
    sceneNote:
      "Stop comes last in the row, so the other buttons stay where they are. There is no sound here; it ends after six seconds.",
    answer:
      "The meeting room is free on Friday from three. If you’d like to book it, tell me how many of you there will be.",
    states: "States",
    disabled: "Disabled",
  },
});

const wholeMs = 6000;
const tickMs = 100;

function Answer() {
  const t = useTexts(texts);
  const [state, setState] = useState<Reading>("stopped");
  const [read, setRead] = useState(0);
  useEffect(() => {
    if (state !== "playing") return undefined;
    const timer = window.setTimeout(() => {
      if (read + tickMs >= wholeMs) setState("stopped");
      setRead(read + tickMs >= wholeMs ? 0 : read + tickMs);
    }, tickMs);
    return () => window.clearTimeout(timer);
  }, [state, read]);
  return (
    <Message from="agent">
      <MessageContent>{t.answer}</MessageContent>
      <MessageActions>
        <MessageCopy />
        <ReadAloud
          state={state}
          onStateChange={(next) => {
            setState(next);
            if (next === "stopped") setRead(0);
          }}
        />
      </MessageActions>
    </Message>
  );
}

function State({ initial }: { readonly initial: Reading }) {
  const [state, setState] = useState(initial);
  return <ReadAloud state={state} onStateChange={setState} />;
}

export default function ReadAloudDemo() {
  const t = useTexts(texts);
  return (
    <>
      <DemoSection
        title={t.scene}
        props={["state", "onStateChange"]}
        note={t.sceneNote}
      >
        <Answer />
      </DemoSection>
      <DemoSection title={t.states} props={["disabled"]}>
        {(["stopped", "playing", "paused"] as const).map((state) => (
          <DemoRow key={state} name={state}>
            <State initial={state} />
          </DemoRow>
        ))}
        <DemoRow label={t.disabled} name="disabled">
          <ReadAloud state="stopped" onStateChange={() => undefined} disabled />
        </DemoRow>
      </DemoSection>
    </>
  );
}
