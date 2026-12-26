import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { ChatThread, ChatThreadItem } from "../../registry/ui/chat-thread";
import { Composer } from "../../registry/ui/composer";
import { Questionnaire } from "../../registry/ui/questionnaire";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "確認の質問", zh: "提问确认", en: "Questionnaire" },
  group: "agents",
  order: 14,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    basicNote: "質問が1つだけなら、見直しを挟まずそのまま送ります。",
    multiple: "いくつでも選ぶ",
    text: "自由に書く",
    several: "続けて質問する",
    severalNote: "1問ずつ答え、最後に全部を見直してから送ります。",
    filled: "答えを先に入れる",
    filledNote: "分かっている答えを入れておけば、確かめるだけで済みます。",
    only: "選択肢だけで答える",
    onlyNote: "決まった答えが必要な質問では、自由に書く行を外します。",
    closed: "質問の外の返事",
    closedNote:
      "下の入力欄から送った内容を答えとして受け取り、質問を閉じます。",
    again: "もう一度見る",
    format: "報告書はどの形で作りますか？",
    page: "1ページの要約",
    slides: "会議で映すスライド",
    full: "根拠まで載せた詳しい報告書",
    transport: "大阪までの移動はどうしますか？",
    transportNote: "会議は木曜の13時に始まります。",
    morning: "当日の朝の新幹線",
    morningNote: "8時30分発、11時には大阪に着きます。",
    evening: "前日の夜の新幹線",
    eveningNote: "ホテルにもう1泊します。",
    plane: "当日の朝の飛行機",
    hotel: "ホテルに求めることを教えてください",
    hotelMore: "ほかの希望（例：大浴場がある）",
    near: "会議の場所から歩いて行ける",
    breakfast: "朝食が付いている",
    quiet: "部屋で落ち着いて仕事ができる",
    wishes: "ほかに伝えておきたいことはありますか？",
    wishesExample: "例：金曜の15時までに東京へ戻りたい",
    terms: "このホテルを予約してもよろしいですか？",
    termsNote: "予約したあとに取り消すと、宿泊費の全額がかかります。",
    yes: "条件に同意して予約する",
    no: "予約しない",
    gym: "大浴場がある",
    message: "オンラインで参加するので、出張の手配は取りやめてください",
  },
  zh: {
    basic: "基本用法",
    basicNote: "只有一个问题时不用再核对，直接提交。",
    multiple: "可以多选",
    text: "自由填写",
    several: "接连提问",
    severalNote: "一次回答一个问题，最后全部看一遍再提交。",
    filled: "预先填好答案",
    filledNote: "已经知道的答案先填好，只要确认就行。",
    only: "只能选选项",
    onlyNote: "必须给出明确答复的问题，可以去掉自己填写的那一行。",
    closed: "问题之外的回复",
    closedNote: "从下面输入框发出的内容就是回答，问题随之关闭。",
    again: "再看一遍",
    format: "报告做成哪种形式？",
    page: "一页纸的摘要",
    slides: "开会时投影用的幻灯片",
    full: "附上依据的详细报告",
    transport: "去上海打算怎么走？",
    transportNote: "会议周四 13 点开始。",
    morning: "当天早上坐高铁",
    morningNote: "7 点发车，11 点半到上海。",
    evening: "前一天晚上坐高铁",
    eveningNote: "需要多住一晚酒店。",
    plane: "当天早上坐飞机",
    hotel: "对酒店有什么要求？",
    hotelMore: "其他要求，例如有健身房",
    near: "走路就能到开会的地方",
    breakfast: "含早餐",
    quiet: "房间安静，方便办公",
    wishes: "还有什么需要提前说明的吗？",
    wishesExample: "例如：周五 15 点前要回到北京",
    terms: "要预订这家酒店吗？",
    termsNote: "预订后取消，将收取全部房费。",
    yes: "同意条款并预订",
    no: "不预订",
    gym: "有健身房",
    message: "我改为线上参会，出差不用安排了",
  },
  en: {
    basic: "Basic",
    basicNote:
      "With only one question there is nothing to look over, so the answer is sent straight away.",
    multiple: "Several choices",
    text: "In your own words",
    several: "One after another",
    severalNote:
      "One question at a time, and everything once more before it is sent.",
    filled: "Filled in already",
    filledNote:
      "The agent can fill in what it knows, so there is nothing left to do but check.",
    only: "Only the options",
    onlyNote:
      "Where a definite answer is needed, leave out the row for your own words.",
    closed: "A reply beside the questions",
    closedNote:
      "What you send in the box below is taken as the answer, and the questions close.",
    again: "Play again",
    format: "What kind of report do you need?",
    page: "A summary on one page",
    slides: "Slides for the meeting",
    full: "A full report with the evidence",
    transport: "How would you like to get to Edinburgh?",
    transportNote: "The meeting starts at one on Thursday.",
    morning: "By train that morning",
    morningNote: "Leaves at 7:00 and arrives at 11:20.",
    evening: "By train the evening before",
    eveningNote: "You would need the hotel for one more night.",
    plane: "By plane that morning",
    hotel: "What should the hotel have?",
    hotelMore: "Something else, such as a gym",
    near: "Close enough to walk to the meeting",
    breakfast: "Breakfast included",
    quiet: "A quiet room to work in",
    wishes: "Is there anything else I should know?",
    wishesExample: "For example, back in London by three on Friday",
    terms: "Shall I book this hotel?",
    termsNote: "If you cancel after booking, you pay the full price.",
    yes: "Agree to the conditions and book",
    no: "Don’t book",
    gym: "A gym that opens early",
    message: "I’ll join the meeting online, so there’s no trip to book",
  },
});

function Basic() {
  const t = useTexts(texts);
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "format",
          question: t.format,
          kind: "single",
          options: [
            { value: "page", label: t.page },
            { value: "slides", label: t.slides },
            { value: "full", label: t.full },
          ],
        },
      ]}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}

function Multiple() {
  const t = useTexts(texts);
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "hotel",
          question: t.hotel,
          kind: "multiple",
          placeholder: t.hotelMore,
          options: [
            { value: "near", label: t.near },
            { value: "breakfast", label: t.breakfast },
            { value: "quiet", label: t.quiet },
          ],
        },
      ]}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}

function OwnWords() {
  const t = useTexts(texts);
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "wishes",
          question: t.wishes,
          kind: "text",
          optional: true,
          placeholder: t.wishesExample,
        },
      ]}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}

function Several() {
  const t = useTexts(texts);
  const [round, setRound] = useState(0);
  return (
    <div
      style={{
        display: "grid",
        gap: "var(--space-5)",
        justifyItems: "start",
        width: 560,
      }}
    >
      <Questionnaire
        key={round}
        style={{ justifySelf: "stretch" }}
        questions={[
          {
            id: "transport",
            question: t.transport,
            note: t.transportNote,
            kind: "single",
            options: [
              { value: "morning", label: t.morning, note: t.morningNote },
              { value: "evening", label: t.evening, note: t.eveningNote },
              { value: "plane", label: t.plane },
            ],
          },
          {
            id: "hotel",
            question: t.hotel,
            kind: "multiple",
            placeholder: t.hotelMore,
            options: [
              { value: "near", label: t.near },
              { value: "breakfast", label: t.breakfast },
              { value: "quiet", label: t.quiet },
            ],
          },
          {
            id: "wishes",
            question: t.wishes,
            kind: "text",
            optional: true,
            placeholder: t.wishesExample,
          },
        ]}
        onSubmit={(answers) => console.log(answers)}
      />
      <Button tone="quiet" size="compact" onClick={() => setRound(round + 1)}>
        {t.again}
      </Button>
    </div>
  );
}

function Filled() {
  const t = useTexts(texts);
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "transport",
          question: t.transport,
          note: t.transportNote,
          kind: "single",
          options: [
            { value: "morning", label: t.morning, note: t.morningNote },
            { value: "evening", label: t.evening, note: t.eveningNote },
            { value: "plane", label: t.plane },
          ],
        },
        {
          id: "hotel",
          question: t.hotel,
          kind: "multiple",
          placeholder: t.hotelMore,
          options: [
            { value: "near", label: t.near },
            { value: "breakfast", label: t.breakfast },
            { value: "quiet", label: t.quiet },
          ],
        },
      ]}
      defaultAnswers={{
        transport: { chosen: ["evening"], text: "" },
        hotel: { chosen: ["near", "quiet"], text: t.gym },
      }}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}

function OnlyOptions() {
  const t = useTexts(texts);
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "terms",
          question: t.terms,
          note: t.termsNote,
          kind: "single",
          onlyOptions: true,
          options: [
            { value: "yes", label: t.yes },
            { value: "no", label: t.no },
          ],
        },
      ]}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}

function AnsweredBelow() {
  const t = useTexts(texts);
  const [round, setRound] = useState(0);
  const [closed, setClosed] = useState(false);
  const [message, setMessage] = useState(t.message);
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: 592,
        height: 560,
      }}
    >
      <Button
        tone="quiet"
        size="compact"
        onClick={() => {
          setRound(round + 1);
          setClosed(false);
          setMessage(t.message);
        }}
      >
        {t.again}
      </Button>
      <ChatThread
        style={{ alignSelf: "stretch" }}
        foot={
          <Composer
            value={message}
            onValueChange={setMessage}
            onSend={() => {
              setClosed(true);
              setMessage("");
            }}
          />
        }
      >
        <ChatThreadItem message="questions">
          <Questionnaire
            key={round}
            closed={closed}
            questions={[
              {
                id: "transport",
                question: t.transport,
                note: t.transportNote,
                kind: "single",
                options: [
                  { value: "morning", label: t.morning, note: t.morningNote },
                  { value: "evening", label: t.evening, note: t.eveningNote },
                  { value: "plane", label: t.plane },
                ],
              },
            ]}
            onSubmit={(answers) => console.log(answers)}
          />
        </ChatThreadItem>
      </ChatThread>
    </div>
  );
}

export default function QuestionnaireDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.basicNote} of={Basic} />
      <Example title={t.multiple} of={Multiple} />
      <Example title={t.text} of={OwnWords} />
      <Example title={t.several} note={t.severalNote} of={Several} />
      <Example title={t.filled} note={t.filledNote} of={Filled} />
      <Example title={t.only} note={t.onlyNote} of={OnlyOptions} />
      <Example title={t.closed} note={t.closedNote} of={AnsweredBelow} />
    </Examples>
  );
}
