import { useState } from "react";
import { Checkpoint } from "../../registry/ui/checkpoint";
import {
  Conversation,
  Message,
  MessageContent,
} from "../../registry/ui/message";
import { ToastProvider, useToast } from "../../registry/ui/toast";
import {
  type DemoMeta,
  DemoRow,
  DemoSection,
  defineTexts,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "戻れる地点", zh: "检查点", en: "Checkpoint" },
  group: "agents",
  order: 16,
};

interface Turn {
  readonly from: "user" | "agent";
  readonly text: string;
}

interface CheckpointTexts {
  readonly scene: string;
  readonly sceneNote: string;
  readonly forms: string;
  readonly plain: string;
  readonly long: string;
  readonly name: string;
  readonly longName: string;
  readonly returned: string;
  readonly undo: string;
  readonly before: readonly Turn[];
  readonly after: readonly Turn[];
}

const texts = defineTexts<CheckpointTexts>({
  ja: {
    scene: "会話の途中に戻る",
    sceneNote: "確認の画面を挟まずにすぐ戻し、取り消せるようにしておきます。",
    forms: "いろいろな形",
    plain: "目印だけ",
    long: "長い名前",
    name: "表を部署別に直す前",
    longName:
      "10月から12月までの売上を部署別の表に組み替える前の、全社の合計だけを載せていた時点",
    returned: "「表を部署別に直す前」に戻りました",
    undo: "元に戻す",
    before: [
      { from: "user", text: "10月から12月までの売上を表にしてください。" },
      {
        from: "agent",
        text: "月ごとの売上を1つの表にまとめました。12月がいちばん多く、10月より14%増えています。",
      },
    ],
    after: [
      { from: "user", text: "部署別に分けた表に直してもらえますか。" },
      {
        from: "agent",
        text: "部署別の表に直しました。伸びているのは営業一部で、増えた分の半分以上を占めています。",
      },
    ],
  },
  zh: {
    scene: "回到对话中的某一处",
    sceneNote: "不弹出确认窗口，直接返回，同时留下撤销的机会。",
    forms: "不同的形式",
    plain: "只作标记",
    long: "较长的名称",
    name: "表格改成按部门统计之前",
    longName:
      "把 10 月到 12 月的销售额改成按部门统计之前，表里只有全公司合计的那一版",
    returned: "已回到“表格改成按部门统计之前”",
    undo: "撤销",
    before: [
      { from: "user", text: "请把 10 月到 12 月的销售额做成表格。" },
      {
        from: "agent",
        text: "每个月的销售额都放进了一张表里。12 月最高，比 10 月增加了 14%。",
      },
    ],
    after: [
      { from: "user", text: "能改成按部门统计的表吗？" },
      {
        from: "agent",
        text: "已经改成按部门统计。增长主要来自销售一部，占了增加部分的一半以上。",
      },
    ],
  },
  en: {
    scene: "Going back in a conversation",
    sceneNote:
      "It returns at once without asking, and leaves the chance to undo it.",
    forms: "Other forms",
    plain: "A mark only",
    long: "A long name",
    name: "Before the table was split by department",
    longName:
      "Before the sales from October to December were split by department, when the table only had the total for the whole company",
    returned: "Back to before the table was split by department",
    undo: "Undo",
    before: [
      {
        from: "user",
        text: "Please put the sales from October to December in a table.",
      },
      {
        from: "agent",
        text: "Here are the sales for each month in one table. December was the best month, up 14% on October.",
      },
    ],
    after: [
      { from: "user", text: "Could you split the table by department?" },
      {
        from: "agent",
        text: "The table is now split by department. More than half of the growth comes from the first sales team.",
      },
    ],
  },
});

function Turns({ turns }: { readonly turns: readonly Turn[] }) {
  return turns.map(({ from, text }) => (
    <Message key={text} from={from}>
      <MessageContent>{text}</MessageContent>
    </Message>
  ));
}

function Scene() {
  const t = useTexts(texts);
  const toast = useToast();
  const [returned, setReturned] = useState(false);
  const goBack = () => {
    setReturned(true);
    const id = toast.add({
      description: t.returned,
      actionProps: {
        children: t.undo,
        onClick: () => {
          toast.close(id);
          setReturned(false);
        },
      },
    });
  };
  return (
    <Conversation>
      <Turns turns={t.before} />
      <Checkpoint
        name={t.name}
        at="14:32"
        onReturn={returned ? undefined : goBack}
      />
      {!returned && <Turns turns={t.after} />}
    </Conversation>
  );
}

export default function CheckpointDemo() {
  const t = useTexts(texts);
  return (
    <ToastProvider>
      <DemoSection
        title={t.scene}
        props={["name", "at", "onReturn"]}
        note={t.sceneNote}
      >
        <Scene />
      </DemoSection>
      <DemoSection title={t.forms} props={["onReturn"]}>
        <DemoRow label={t.plain}>
          <Checkpoint name={t.name} at="14:32" />
        </DemoRow>
        <DemoRow label={t.long}>
          <Checkpoint name={t.longName} onReturn={() => undefined} />
        </DemoRow>
      </DemoSection>
    </ToastProvider>
  );
}
