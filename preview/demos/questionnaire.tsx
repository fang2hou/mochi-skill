import { useState } from "react";
import { Composer } from "../../registry/ui/composer";
import {
  type Answers,
  type Question,
  Questionnaire,
} from "../../registry/ui/questionnaire";
import { type DemoMeta, DemoSection, defineTexts, useTexts } from "../src/demo";
import { Replay } from "../src/replay";
import "./questionnaire.css";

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
  readonly conditions: string;
  readonly conditionsNote: string;
  readonly closed: string;
  readonly closedNote: string;
  readonly message: string;
  readonly trip: readonly Question[];
  readonly format: readonly Question[];
  readonly terms: readonly Question[];
  readonly given: Answers;
}

const texts = defineTexts<QuestionTexts>({
  ja: {
    scene: "出張を手配する前に",
    sceneNote:
      "1問ずつ答え、最後に全部を見直してから送ります。当てはまる選択肢がなければ、最後の行に自分の言葉で書けます。",
    single: "質問が1つだけのとき",
    singleNote: "見直しの画面を挟まず、そのまま送ります。",
    filled: "答えが分かっているとき",
    filledNote:
      "エージェントが分かっている答えを先に入れておけば、確かめるだけで済みます。",
    conditions: "選択肢だけで答えるとき",
    conditionsNote:
      "条件への同意のように、決まった答えでなければ先へ進めない質問では、自由に書く行を外します。",
    closed: "質問に当てはまらない希望があるとき",
    closedNote:
      "質問が開いている間も、下の入力欄は使えます。そこから送った内容を答えとして受け取り、質問を閉じます。",
    message: "オンラインで参加するので、出張の手配は取りやめてください",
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
        placeholder: "ほかの希望（例：大浴場がある）",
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
    terms: [
      {
        id: "terms",
        question: "このホテルを予約してもよろしいですか？",
        note: "予約したあとに取り消すと、宿泊費の全額がかかります。",
        kind: "single",
        onlyOptions: true,
        options: [
          { value: "yes", label: "条件に同意して予約する" },
          { value: "no", label: "予約しない" },
        ],
      },
    ],
    given: {
      transport: { chosen: ["evening"], text: "" },
      hotel: { chosen: ["near", "quiet"], text: "大浴場がある" },
    },
  },
  zh: {
    scene: "安排出差之前",
    sceneNote:
      "一次回答一个问题，最后全部看一遍再提交。没有合适的选项时，可以在最后一行自己填写。",
    single: "只有一个问题时",
    singleNote: "不用再核对一遍，直接提交。",
    filled: "已经知道答案时",
    filledNote: "智能体把已经知道的答案先填好，用户只要确认就行。",
    conditions: "只能从选项中选择时",
    conditionsNote:
      "像同意条款这样，必须给出明确答复才能继续的问题，可以去掉自己填写的那一行。",
    closed: "想说的不在问题里时",
    closedNote:
      "问题还没回答时，下面的输入框照常可用。从那里发出的内容就是回答，问题随之关闭。",
    message: "我改为线上参会，出差不用安排了",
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
        placeholder: "其他要求，例如有健身房",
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
    terms: [
      {
        id: "terms",
        question: "要预订这家酒店吗？",
        note: "预订后取消，将收取全部房费。",
        kind: "single",
        onlyOptions: true,
        options: [
          { value: "yes", label: "同意条款并预订" },
          { value: "no", label: "不预订" },
        ],
      },
    ],
    given: {
      transport: { chosen: ["evening"], text: "" },
      hotel: { chosen: ["near", "quiet"], text: "有健身房" },
    },
  },
  en: {
    scene: "Before it books the trip",
    sceneNote:
      "One question at a time, and everything once more before it is sent. If no option fits, the last row takes your own words.",
    single: "Only one question",
    singleNote:
      "There is nothing to look over, so the answer is sent straight away.",
    filled: "When it already knows",
    filledNote:
      "The agent can fill in what it knows, so there is nothing left to do but check.",
    conditions: "Only the options",
    conditionsNote:
      "Some questions need a definite answer, such as agreeing to conditions. They leave out the row for your own words.",
    closed: "When none of the questions fit",
    closedNote:
      "The box below stays usable while questions are open. What you send there is taken as the answer, and the questions close.",
    message: "I’ll join the meeting online, so there’s no trip to book",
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
        placeholder: "Something else, such as a gym",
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
    terms: [
      {
        id: "terms",
        question: "Shall I book this hotel?",
        note: "If you cancel after booking, you pay the full price.",
        kind: "single",
        onlyOptions: true,
        options: [
          { value: "yes", label: "Agree to the conditions and book" },
          { value: "no", label: "Don’t book" },
        ],
      },
    ],
    given: {
      transport: { chosen: ["evening"], text: "" },
      hotel: { chosen: ["near", "quiet"], text: "A gym that opens early" },
    },
  },
});

function AnsweredBelow() {
  const t = useTexts(texts);
  const [closed, setClosed] = useState(false);
  const [message, setMessage] = useState(t.message);
  return (
    <div className="pv-questionnaire-chat">
      <Questionnaire
        questions={t.trip}
        closed={closed}
        onSubmit={() => undefined}
      />
      <Composer
        value={message}
        onValueChange={setMessage}
        onSend={() => {
          setClosed(true);
          setMessage("");
        }}
      />
    </div>
  );
}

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
      <DemoSection title={t.closed} props={["closed"]} note={t.closedNote}>
        <Replay>
          <AnsweredBelow />
        </Replay>
      </DemoSection>
      <DemoSection
        title={t.conditions}
        props={["questions"]}
        note={t.conditionsNote}
      >
        <Questionnaire questions={t.terms} onSubmit={() => undefined} />
      </DemoSection>
    </>
  );
}
