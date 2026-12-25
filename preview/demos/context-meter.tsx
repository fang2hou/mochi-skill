import { ContextMeter } from "../../registry/ui/context-meter";
import {
  type DemoMeta,
  DemoRow,
  DemoSection,
  defineTexts,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "会話の残り容量", zh: "对话空间", en: "Context meter" },
  group: "agents",
  order: 4,
};

interface MeterTexts {
  readonly states: string;
  readonly statesNote: string;
  readonly enough: string;
  readonly low: string;
  readonly full: string;
  readonly conversation: string;
  readonly files: string;
  readonly instructions: string;
  readonly lowNote: string;
  readonly fullNote: string;
}

const texts = defineTexts<MeterTexts>({
  ja: {
    states: "残りの量",
    statesNote:
      "重ねるか押すと内訳が開きます。80%で琥珀色、95%で赤に変わります。",
    enough: "余裕があるとき",
    low: "残りが少ないとき",
    full: "ほとんど残っていないとき",
    conversation: "これまでの会話",
    files: "添付ファイル",
    instructions: "あらかじめ決めた指示",
    lowNote: "使い終わったファイルを外すと、会話を長く続けられます。",
    fullNote:
      "次の返事から、古いやり取りは要約に置き換わります。大事な内容は新しい会話に移してください。",
  },
  zh: {
    states: "剩余空间",
    statesNote: "悬停或点击可以看到明细。用到 80% 变成琥珀色，95% 变成红色。",
    enough: "还很充足",
    low: "剩余不多",
    full: "快用完了",
    conversation: "此前的对话",
    files: "附件",
    instructions: "预设的要求",
    lowNote: "移除不再需要的文件，可以聊得更久。",
    fullNote:
      "从下一次回复起，较早的内容会被压缩成摘要。重要的内容请放到新对话里。",
  },
  en: {
    states: "How much is left",
    statesNote:
      "Hover or press to see what takes the room. It turns amber at 80% and red at 95%.",
    enough: "Plenty of room",
    low: "Not much left",
    full: "Almost full",
    conversation: "The conversation so far",
    files: "Attached files",
    instructions: "Standing instructions",
    lowNote:
      "Remove files you no longer need to keep the conversation going longer.",
    fullNote:
      "From the next reply on, older turns are replaced by a summary. Take what matters into a new conversation.",
  },
});

export default function ContextMeterDemo() {
  const t = useTexts(texts);
  const partsOf = (conversation: number, files: number) =>
    [
      [t.conversation, conversation],
      [t.files, files],
      [t.instructions, 6000],
    ] as const;
  return (
    <DemoSection
      title={t.states}
      props={["used", "limit", "parts", "note"]}
      note={t.statesNote}
    >
      <DemoRow label={t.enough}>
        <ContextMeter
          align="start"
          used={84_000}
          limit={200_000}
          parts={partsOf(46_000, 32_000)}
        />
      </DemoRow>
      <DemoRow label={t.low}>
        <ContextMeter
          align="start"
          used={168_000}
          limit={200_000}
          parts={partsOf(71_000, 91_000)}
          note={t.lowNote}
        />
      </DemoRow>
      <DemoRow label={t.full}>
        <ContextMeter
          align="start"
          used={194_000}
          limit={200_000}
          parts={partsOf(97_000, 91_000)}
          note={t.fullNote}
        />
      </DemoRow>
    </DemoSection>
  );
}
