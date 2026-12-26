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
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "戻れる地点", zh: "检查点", en: "Checkpoint" },
  group: "agents",
  order: 16,
};

const texts = defineTexts({
  ja: {
    withReturn: "戻れる形",
    scene: "会話の途中に戻る",
    sceneNote: "確認の画面を挟まずにすぐ戻し、取り消せるようにしておきます。",
    plain: "目印だけ",
    long: "長い名前",
    name: "表を部署別に直す前",
    longName:
      "10月から12月までの売上を部署別の表に組み替える前の、全社の合計だけを載せていた時点",
    returned: "「表を部署別に直す前」に戻りました",
    undo: "元に戻す",
    ask1: "10月から12月までの売上を表にしてください。",
    answer1:
      "月ごとの売上を1つの表にまとめました。12月がいちばん多く、10月より14%増えています。",
    ask2: "部署別に分けた表に直してもらえますか。",
    answer2:
      "部署別の表に直しました。伸びているのは営業一部で、増えた分の半分以上を占めています。",
  },
  zh: {
    withReturn: "可以返回",
    scene: "回到对话中的某一处",
    sceneNote: "不弹出确认窗口，直接返回，同时留下撤销的机会。",
    plain: "只作标记",
    long: "较长的名称",
    name: "表格改成按部门统计之前",
    longName:
      "把 10 月到 12 月的销售额改成按部门统计之前，表里只有全公司合计的那一版",
    returned: "已回到“表格改成按部门统计之前”",
    undo: "撤销",
    ask1: "请把 10 月到 12 月的销售额做成表格。",
    answer1: "每个月的销售额都放进了一张表里。12 月最高，比 10 月增加了 14%。",
    ask2: "能改成按部门统计的表吗？",
    answer2:
      "已经改成按部门统计。增长主要来自销售一部，占了增加部分的一半以上。",
  },
  en: {
    withReturn: "With a way back",
    scene: "Going back in a conversation",
    sceneNote:
      "It returns at once without asking, and leaves the chance to undo it.",
    plain: "A mark only",
    long: "A long name",
    name: "Before the table was split by department",
    longName:
      "Before the sales from October to December were split by department, when the table only had the total for the whole company",
    returned: "Back to before the table was split by department",
    undo: "Undo",
    ask1: "Please put the sales from October to December in a table.",
    answer1:
      "Here are the sales for each month in one table. December was the best month, up 14% on October.",
    ask2: "Could you split the table by department?",
    answer2:
      "The table is now split by department. More than half of the growth comes from the first sales team.",
  },
});

function Basic() {
  const t = useTexts(texts);
  return <Checkpoint name={t.name} at="14:32" />;
}

function WithReturn() {
  const t = useTexts(texts);
  return (
    <Checkpoint
      name={t.name}
      at="14:32"
      onReturn={() => console.log("14:32")}
    />
  );
}

function LongName() {
  const t = useTexts(texts);
  return (
    <Checkpoint name={t.longName} onReturn={() => console.log("return")} />
  );
}

function GoingBack() {
  return (
    <ToastProvider>
      <Turns />
    </ToastProvider>
  );
}

function Turns() {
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
    <Conversation style={{ width: 640 }}>
      <Message from="user">
        <MessageContent>{t.ask1}</MessageContent>
      </Message>
      <Message from="agent">
        <MessageContent>{t.answer1}</MessageContent>
      </Message>
      <Checkpoint
        name={t.name}
        at="14:32"
        onReturn={returned ? undefined : goBack}
      />
      {!returned && (
        <>
          <Message from="user">
            <MessageContent>{t.ask2}</MessageContent>
          </Message>
          <Message from="agent">
            <MessageContent>{t.answer2}</MessageContent>
          </Message>
        </>
      )}
    </Conversation>
  );
}

export default function CheckpointDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.plain} of={Basic} />
      <Example title={t.withReturn} of={WithReturn} />
      <Example title={t.long} of={LongName} />
      <Example title={t.scene} note={t.sceneNote} of={GoingBack} />
    </Examples>
  );
}
