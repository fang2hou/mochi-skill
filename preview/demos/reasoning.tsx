import { useState } from "react";
import { Reasoning } from "../../registry/ui/reasoning";
import {
  type DemoMeta,
  DemoRow,
  DemoSection,
  defineTexts,
  useTexts,
} from "../src/demo";
import { Replay, useStage } from "../src/replay";

export const meta: DemoMeta = {
  title: { ja: "考えの過程", zh: "思考过程", en: "Reasoning" },
  group: "agents",
  order: 8,
};

const texts = defineTexts({
  ja: {
    scene: "考え始めてから、まとまるまで",
    sceneNote:
      "考えているあいだは開いていて、新しい行を追いかけます。終わると1行に畳まれ、押せば読み返せます。",
    states: "状態",
    thinking: "考えている途中",
    nothing: "まだ言葉がないとき",
    done: "考え終わった後",
    thought:
      "会議室の希望は、来週の火曜か水曜の午後で、8人が入れる部屋。\n\n火曜の午後は、大会議室が15時まで営業部の研修で埋まっている。第2会議室は空いているが、定員は6人なので足りない。\n\n水曜は、大会議室が13時から17時まで空いている。ただし田村さんは14時まで外出の予定が入っている。\n\nそうすると、水曜の14時半からなら全員がそろう。移動の時間を考えても、30分あれば間に合うはず。\n\n念のため、木曜の午前も候補として添えておく。",
  },
  zh: {
    scene: "从开始思考到得出结论",
    sceneNote:
      "思考时保持展开，并跟着最新的一行滚动；结束后收成一行，点开可以重看。",
    states: "状态",
    thinking: "正在思考",
    nothing: "还没有内容时",
    done: "思考结束后",
    thought:
      "会议室的要求是下周二或周三下午，能坐下 8 个人。\n\n周二下午，大会议室到 15 点之前都被销售部的培训占用。第二会议室空着，但只能坐 6 个人，不够。\n\n周三大会议室 13 点到 17 点都空着，不过陈立群 14 点之前在外面拜访客户。\n\n这样看来，周三 14 点半开始，所有人都能到。算上路上的时间，留半小时应该来得及。\n\n保险起见，再把周四上午作为备选一起列出来。",
  },
  en: {
    scene: "From the first thought to the last",
    sceneNote:
      "It is open while it thinks and follows the newest line. Afterwards it closes to one line that can be opened again.",
    states: "States",
    thinking: "Still thinking",
    nothing: "Before the first word",
    done: "Afterwards",
    thought:
      "They want a room for eight people on Tuesday or Wednesday afternoon next week.\n\nOn Tuesday the large room is taken by the sales training until three. The second room is free, but it only seats six.\n\nOn Wednesday the large room is free from one to five. James is out with a customer until two, though.\n\nSo from half past two on Wednesday everyone can be there, and half an hour should be enough for the way back.\n\nI’ll add Thursday morning as a second choice, just in case.",
  },
});

const lettersEach = 4;

function Thought() {
  const { thought } = useTexts(texts);
  const last = Math.ceil(thought.length / lettersEach) + 12;
  const stage = useStage(last, 60);
  const [since] = useState(() => Date.now());
  const thinking = stage < last;
  return (
    <Reasoning
      thinking={thinking}
      since={since}
      tookMs={thinking ? undefined : last * 60}
    >
      {thought.slice(0, Math.max(0, stage - 12) * lettersEach)}
    </Reasoning>
  );
}

export default function ReasoningDemo() {
  const t = useTexts(texts);
  const { thought } = t;
  const begun = thought.split("\n\n").slice(0, 2).join("\n\n");
  const [since] = useState(() => Date.now() - 7000);
  return (
    <>
      <DemoSection
        title={t.scene}
        props={["thinking", "since", "tookMs"]}
        note={t.sceneNote}
      >
        <Replay>
          <Thought />
        </Replay>
      </DemoSection>
      <DemoSection title={t.states} props={["thinking"]}>
        <DemoRow label={t.nothing}>
          <Reasoning thinking />
        </DemoRow>
        <DemoRow label={t.thinking}>
          <Reasoning thinking since={since}>
            {begun}
          </Reasoning>
        </DemoRow>
        <DemoRow label={t.done}>
          <Reasoning tookMs={11_800}>{thought}</Reasoning>
        </DemoRow>
      </DemoSection>
    </>
  );
}
