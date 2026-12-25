import {
  type Answers,
  type Question,
  Questionnaire,
} from "../../registry/ui/questionnaire";
import { type DemoMeta, DemoSection, defineTexts, useTexts } from "../src/demo";
import { Replay } from "../src/replay";

export const meta: DemoMeta = {
  title: { ja: "確認の質問", zh: "提问确认", en: "Questionnaire" },
  group: "agents",
  order: 14,
};

interface QuestionTexts {
  readonly scene: string;
  readonly sceneNote: string;
  readonly single: string;
  readonly singleNote: string;
  readonly filled: string;
  readonly filledNote: string;
  readonly trip: readonly Question[];
  readonly format: readonly Question[];
  readonly given: Answers;
}

const texts = defineTexts<QuestionTexts>({
  ja: {
    scene: "出張を手配する前に",
    sceneNote:
      "1問ずつ答え、最後に全部を見直してから送ります。キーボードだけでも答えられます。",
    single: "質問が1つだけのとき",
    singleNote: "見直しの画面を挟まず、そのまま送ります。",
    filled: "答えが分かっているとき",
    filledNote:
      "エージェントが分かっている答えを先に入れておけば、確かめるだけで済みます。",
    trip: [
      {
        id: "transport",
        question: "大阪までの移動はどうしますか？",
        note: "会議は木曜の13時に始まります。",
        kind: "single",
        options: [
          {
            value: "morning",
            label: "当日の朝の新幹線",
            note: "8時30分発、11時には大阪に着きます。",
          },
          {
            value: "evening",
            label: "前日の夜の新幹線",
            note: "ホテルにもう1泊します。",
          },
          { value: "plane", label: "当日の朝の飛行機" },
        ],
      },
      {
        id: "hotel",
        question: "ホテルに求めることを教えてください",
        kind: "multiple",
        allowsOther: true,
        placeholder: "例：大浴場がある",
        options: [
          { value: "near", label: "会議の場所から歩いて行ける" },
          { value: "breakfast", label: "朝食が付いている" },
          { value: "quiet", label: "部屋で落ち着いて仕事ができる" },
        ],
      },
      {
        id: "wishes",
        question: "ほかに伝えておきたいことはありますか？",
        kind: "text",
        optional: true,
        placeholder: "例：金曜の15時までに東京へ戻りたい",
      },
    ],
    format: [
      {
        id: "format",
        question: "報告書はどの形で作りますか？",
        kind: "single",
        options: [
          { value: "page", label: "1ページの要約" },
          { value: "slides", label: "会議で映すスライド" },
          { value: "full", label: "根拠まで載せた詳しい報告書" },
        ],
      },
    ],
    given: {
      transport: { chosen: ["evening"], text: "" },
      hotel: { chosen: ["near", "quiet"], text: "" },
    },
  },
  zh: {
    scene: "安排出差之前",
    sceneNote: "一次回答一个问题，最后全部看一遍再提交。只用键盘也可以完成。",
    single: "只有一个问题时",
    singleNote: "不用再核对一遍，直接提交。",
    filled: "已经知道答案时",
    filledNote: "智能体把已经知道的答案先填好，用户只要确认就行。",
    trip: [
      {
        id: "transport",
        question: "去上海打算怎么走？",
        note: "会议周四 13 点开始。",
        kind: "single",
        options: [
          {
            value: "morning",
            label: "当天早上坐高铁",
            note: "7 点发车，11 点半到上海。",
          },
          {
            value: "evening",
            label: "前一天晚上坐高铁",
            note: "需要多住一晚酒店。",
          },
          { value: "plane", label: "当天早上坐飞机" },
        ],
      },
      {
        id: "hotel",
        question: "对酒店有什么要求？",
        kind: "multiple",
        allowsOther: true,
        placeholder: "例如：有健身房",
        options: [
          { value: "near", label: "走路就能到开会的地方" },
          { value: "breakfast", label: "含早餐" },
          { value: "quiet", label: "房间安静，方便办公" },
        ],
      },
      {
        id: "wishes",
        question: "还有什么需要提前说明的吗？",
        kind: "text",
        optional: true,
        placeholder: "例如：周五 15 点前要回到北京",
      },
    ],
    format: [
      {
        id: "format",
        question: "报告做成哪种形式？",
        kind: "single",
        options: [
          { value: "page", label: "一页纸的摘要" },
          { value: "slides", label: "开会时投影用的幻灯片" },
          { value: "full", label: "附上依据的详细报告" },
        ],
      },
    ],
    given: {
      transport: { chosen: ["evening"], text: "" },
      hotel: { chosen: ["near", "quiet"], text: "" },
    },
  },
  en: {
    scene: "Before it books the trip",
    sceneNote:
      "One question at a time, and everything once more before it is sent. The keyboard alone is enough.",
    single: "Only one question",
    singleNote:
      "There is nothing to look over, so the answer is sent straight away.",
    filled: "When it already knows",
    filledNote:
      "The agent can fill in what it knows, so there is nothing left to do but check.",
    trip: [
      {
        id: "transport",
        question: "How would you like to get to Edinburgh?",
        note: "The meeting starts at one on Thursday.",
        kind: "single",
        options: [
          {
            value: "morning",
            label: "By train that morning",
            note: "Leaves at 7:00 and arrives at 11:20.",
          },
          {
            value: "evening",
            label: "By train the evening before",
            note: "You would need the hotel for one more night.",
          },
          { value: "plane", label: "By plane that morning" },
        ],
      },
      {
        id: "hotel",
        question: "What should the hotel have?",
        kind: "multiple",
        allowsOther: true,
        placeholder: "For example, a gym",
        options: [
          { value: "near", label: "Close enough to walk to the meeting" },
          { value: "breakfast", label: "Breakfast included" },
          { value: "quiet", label: "A quiet room to work in" },
        ],
      },
      {
        id: "wishes",
        question: "Is there anything else I should know?",
        kind: "text",
        optional: true,
        placeholder: "For example, back in London by three on Friday",
      },
    ],
    format: [
      {
        id: "format",
        question: "What kind of report do you need?",
        kind: "single",
        options: [
          { value: "page", label: "A summary on one page" },
          { value: "slides", label: "Slides for the meeting" },
          { value: "full", label: "A full report with the evidence" },
        ],
      },
    ],
    given: {
      transport: { chosen: ["evening"], text: "" },
      hotel: { chosen: ["near", "quiet"], text: "" },
    },
  },
});

export default function QuestionnaireDemo() {
  const t = useTexts(texts);
  return (
    <>
      <DemoSection
        title={t.scene}
        props={["questions", "onSubmit"]}
        note={t.sceneNote}
      >
        <Replay>
          <Questionnaire questions={t.trip} onSubmit={() => undefined} />
        </Replay>
      </DemoSection>
      <DemoSection
        title={t.filled}
        props={["defaultAnswers"]}
        note={t.filledNote}
      >
        <Questionnaire
          questions={t.trip}
          defaultAnswers={t.given}
          onSubmit={() => undefined}
        />
      </DemoSection>
      <DemoSection title={t.single} note={t.singleNote}>
        <Questionnaire questions={t.format} onSubmit={() => undefined} />
      </DemoSection>
    </>
  );
}
