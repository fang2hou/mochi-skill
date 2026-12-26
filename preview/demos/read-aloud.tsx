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
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "読み上げ", zh: "朗读", en: "Read aloud" },
  group: "agents",
  order: 24,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    scene: "回答を聞く",
    sceneNote:
      "停止ボタンは最後に現れるので、ほかのボタンは動きません。声は流れず、6秒で読み終わります。",
    answer:
      "会議室は金曜日の15時から空いています。予約する場合は、参加する人数を教えてください。",
    states: "状態",
    disabled: "無効",
  },
  zh: {
    basic: "基本用法",
    scene: "听回答",
    sceneNote:
      "停止按钮出现在最后，其他按钮都不会移动。这里没有声音，六秒后读完。",
    answer: "会议室周五下午三点以后有空。需要预订的话，请告诉我参加的人数。",
    states: "状态",
    disabled: "禁用",
  },
  en: {
    basic: "Basic",
    scene: "Listen to an answer",
    sceneNote:
      "Stop comes last in the row, so the other buttons stay where they are. There is no sound here; it ends after six seconds.",
    answer:
      "The meeting room is free on Friday from three. If you’d like to book it, tell me how many of you there will be.",
    states: "States",
    disabled: "Disabled",
  },
});

function Basic() {
  const [state, setState] = useState<Reading>("stopped");
  return <ReadAloud state={state} onStateChange={setState} />;
}

function States() {
  const [first, setFirst] = useState<Reading>("stopped");
  const [second, setSecond] = useState<Reading>("playing");
  const [third, setThird] = useState<Reading>("paused");
  return (
    <Variants by="state">
      <ReadAloud state={first} onStateChange={setFirst} />
      <ReadAloud state={second} onStateChange={setSecond} />
      <ReadAloud state={third} onStateChange={setThird} />
    </Variants>
  );
}

function Disabled() {
  return <ReadAloud state="stopped" onStateChange={() => undefined} disabled />;
}

function Answer() {
  const t = useTexts(texts);
  const [state, setState] = useState<Reading>("stopped");
  const [read, setRead] = useState(0);
  useEffect(() => {
    if (state !== "playing") return undefined;
    // There is no sound here: a reading takes six seconds.
    const timer = window.setTimeout(() => {
      if (read < 59) setRead(read + 1);
      else {
        setState("stopped");
        setRead(0);
      }
    }, 100);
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

export default function ReadAloudDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.states} of={States} />
      <Example title={t.disabled} of={Disabled} />
      <Example title={t.scene} note={t.sceneNote} of={Answer} />
    </Examples>
  );
}
