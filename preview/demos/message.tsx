import { useEffect, useRef, useState } from "react";
import { Attachment, AttachmentList } from "../../registry/ui/attachment";
import { Composer } from "../../registry/ui/composer";
import {
  Conversation,
  Message,
  MessageActions,
  MessageContent,
  MessageCopy,
  MessageRating,
  MessageRetry,
  type Rating,
} from "../../registry/ui/message";
import { type RunStep, RunSteps } from "../../registry/ui/run-steps";
import { type Source, SourceList, SourceMark } from "../../registry/ui/source";
import { type DemoMeta, DemoSection, defineTexts, useTexts } from "../src/demo";
import "./message.css";

export const meta: DemoMeta = {
  title: { ja: "メッセージ", zh: "消息", en: "Message" },
  group: "agents",
  order: 1,
};

interface MessageTexts {
  readonly turns: string;
  readonly turnsNote: string;
  readonly file: string;
  readonly ask: string;
  readonly answer: string;
  readonly points: readonly (readonly [name: string, rest: string])[];
  readonly close: string;
  readonly steps: readonly string[];
  readonly sources: readonly [Source, Source];
  readonly scene: string;
  readonly sceneNote: string;
  readonly question: string;
  readonly reply: string;
  readonly nextQuestion: string;
  readonly nextReply: string;
}

const texts = defineTexts<MessageTexts>({
  ja: {
    turns: "依頼と回答",
    turnsNote:
      "自分の発言は右側の吹き出しに、エージェントの回答は幅いっぱいの文章になります。",
    file: "12月22日_企画会議_議事録.docx",
    ask: "この議事録を読んで、来週までにやることを教えてください。",
    answer: "決まったことは5つあり、来週までに必要なのは次の2つです。",
    points: [
      [
        "見積もりの再提出",
        "は佐藤さんの担当です。保守の費用を分けて、12月29日までに先方へ送ります。",
      ],
      [
        "会場の仮予約",
        "は中村さんの担当です。定員80名の部屋を2日分押さえます。",
      ],
    ],
    close:
      "会場は年末の休業前に電話で確かめておくと安心です。残りの3つは1月の会議までで間に合います。",
    steps: [
      "議事録を最後まで読みました",
      "参加者の予定表で担当を確かめました",
      "会場の年末の営業日を調べました",
    ],
    sources: [
      {
        title: "12月22日 企画会議 議事録",
        place: "添付されたファイル",
        excerpt: "見積もりは保守を別立てにして、29日までに佐藤が再提出する。",
      },
      {
        title: "会場利用の手引き",
        place: "総務部の共有フォルダ",
        excerpt: "仮予約は電話で受け付けます。年末は28日が最終営業日です。",
        href: "#message",
      },
    ],
    scene: "やり取りを続ける",
    sceneNote:
      "送ると回答が少しずつ現れます。書き終わるまでボタンの場所は空けてあり、下の内容は動きません。",
    question: "出張の精算は、いつまでに出せばよいですか？",
    reply:
      "出張から戻った日を含めて10日以内に出してください。領収書は写真でかまいませんが、日付と金額が読めることを確かめてください。月末に近い出張は、その月の締め日が先に来るので、早めに出すと翌月の給与に間に合います。",
    nextQuestion: "領収書をなくしてしまった場合は、どうすればよいですか？",
    nextReply:
      "まずお店に再発行を頼んでみてください。難しいときは、支払日、金額、お店の名前と理由を書いた届けを、上司の確認を受けてから経理部に出せば精算できます。カードで払った場合は、利用明細も付けると確認が早く済みます。",
  },
  zh: {
    turns: "提问与回答",
    turnsNote: "自己说的话放在右侧的气泡里，智能体的回答是通栏的正文。",
    file: "12月22日_策划会_会议纪要.docx",
    ask: "请看一下这份纪要，告诉我下周之前要做哪些事。",
    answer: "会上一共定了五件事，下周之前要完成的是这两件：",
    points: [
      [
        "重新提交报价",
        "，由王建国负责。维护费用要单独列出，12 月 29 日前发给客户。",
      ],
      ["预订会场", "，由李思敏负责。需要能容纳 80 人的房间，一共两天。"],
    ],
    close:
      "会场年底会提前放假，最好先打电话确认。另外三件事在 1 月的会议之前完成就可以。",
    steps: [
      "读完了整份会议纪要",
      "对照日程确认了负责人",
      "查了会场年底的营业时间",
    ],
    sources: [
      {
        title: "12 月 22 日策划会会议纪要",
        place: "你添加的文件",
        excerpt: "报价中维护费用单列，由王建国在 29 日前重新提交。",
      },
      {
        title: "会场使用说明",
        place: "行政部共享文件夹",
        excerpt: "预订请致电前台。年底营业到 28 日为止。",
        href: "#message",
      },
    ],
    scene: "继续对话",
    sceneNote:
      "发送后，回答会一点点出现。写完之前按钮的位置一直留着，下面的内容不会移动。",
    question: "出差的费用最晚什么时候报销？",
    reply:
      "请在出差回来后的 10 天之内提交。发票可以拍照上传，但要确认日期和金额看得清楚。如果出差时间靠近月底，当月的结算日会先到，早点提交就能赶上下个月的工资一起发放。",
    nextQuestion: "发票丢了怎么办？",
    nextReply:
      "先联系商家，看能不能补开。补不了的话，写一份说明，注明付款日期、金额、商家名称和原因，请上级签字后交给财务部，也可以报销。如果是刷卡付的，附上消费记录会处理得更快。",
  },
  en: {
    turns: "A question and its answer",
    turnsNote:
      "What you say stands in a bubble at the right; the agent answers in plain text over the full width.",
    file: "Planning meeting 22 December minutes.docx",
    ask: "Could you read these minutes and tell me what has to be done by next week?",
    answer:
      "The meeting settled five things. These two have to be done by next week:",
    points: [
      [
        "Send the revised quote.",
        " Emma is doing this. Maintenance is listed separately, and the customer needs it by 29 December.",
      ],
      [
        "Hold the venue.",
        " James is doing this. You need a room for 80 people on both days.",
      ],
    ],
    close:
      "The venue closes early for the holidays, so it’s worth calling them first. The other three can wait until the January meeting.",
    steps: [
      "Read the minutes from start to finish",
      "Checked the calendar to see who is responsible",
      "Looked up when the venue is open in December",
    ],
    sources: [
      {
        title: "Planning meeting, 22 December",
        place: "The file you attached",
        excerpt:
          "Emma to resubmit the quote by the 29th, with maintenance as a separate item.",
      },
      {
        title: "Using the venue",
        place: "Office shared folder",
        excerpt:
          "Call us to hold a room. Our last working day this year is 28 December.",
        href: "#message",
      },
    ],
    scene: "Carrying on",
    sceneNote:
      "Send it, and the answer appears bit by bit. The buttons keep their place until it is finished, so nothing below moves.",
    question: "When do I have to hand in my travel expenses?",
    reply:
      "Hand them in within ten days of coming back. Photos of the receipts are fine, as long as the date and the amount can be read. If you travel near the end of the month, the monthly closing date comes first, so send them early to be paid back with your next salary.",
    nextQuestion: "What if I’ve lost a receipt?",
    nextReply:
      "Ask the shop for a copy first. If they can’t give you one, write a short note with the date, the amount, the name of the shop and what happened, have your manager sign it, and send it to accounting. If you paid by card, add the statement and it will go faster.",
  },
});

const stepsOf = (sentences: readonly string[]): readonly RunStep[] =>
  sentences.map((text) => ({ id: text, text, state: "done" }));

function Actions({ onRetry }: { readonly onRetry?: () => void }) {
  const [rating, setRating] = useState<Rating>();
  return (
    <MessageActions>
      <MessageCopy />
      <MessageRetry onClick={onRetry} />
      <MessageRating value={rating} onValueChange={setRating} />
    </MessageActions>
  );
}

const lettersEach = 90;
const lettersAtOnce = 3;
const thinksMs = 1200;

// Stands in for the answer of a server, a few letters at a time.
function useReply(length: number) {
  const [shown, setShown] = useState(length);
  const [writing, setWriting] = useState(false);
  const timer = useRef<number>(undefined);
  const stop = () => {
    window.clearInterval(timer.current);
    setWriting(false);
  };
  useEffect(() => () => window.clearInterval(timer.current), []);
  const start = (whole: number) => {
    window.clearInterval(timer.current);
    setShown(0);
    setWriting(true);
    const from = Date.now() + thinksMs;
    timer.current = window.setInterval(() => {
      const ticks = Math.floor((Date.now() - from) / lettersEach);
      const next = Math.max(0, ticks * lettersAtOnce);
      setShown(next);
      if (next >= whole) stop();
    }, lettersEach);
  };
  return { shown, writing, start, stop };
}

function Talk() {
  const t = useTexts(texts);
  const [asked, setAsked] = useState<string>();
  const [text, setText] = useState(t.nextQuestion);
  const reply = useReply(0);
  const answer = () => reply.start(t.nextReply.length);
  return (
    <div className="pv-message-talk">
      <Conversation className="pv-message-turns">
        <Message from="user">
          <MessageContent>{t.question}</MessageContent>
        </Message>
        <Message from="agent">
          <MessageContent>{t.reply}</MessageContent>
          <Actions />
        </Message>
        {asked !== undefined && (
          <>
            <Message from="user">
              <MessageContent>{asked}</MessageContent>
            </Message>
            <Message from="agent" writing={reply.writing}>
              <MessageContent>
                {t.nextReply.slice(0, reply.shown)}
              </MessageContent>
              <Actions onRetry={answer} />
            </Message>
          </>
        )}
      </Conversation>
      <Composer
        value={text}
        onValueChange={setText}
        working={reply.writing}
        onStop={reply.stop}
        onSend={(value) => {
          setAsked(value);
          setText("");
          answer();
        }}
      />
    </div>
  );
}

export default function MessageDemo() {
  const t = useTexts(texts);
  const [minutes, venue] = t.sources;
  return (
    <>
      <DemoSection title={t.turns} props={["from"]} note={t.turnsNote}>
        <Conversation className="pv-message">
          <Message from="user">
            <AttachmentList>
              <Attachment name={t.file} bytes={96_000} />
            </AttachmentList>
            <MessageContent>{t.ask}</MessageContent>
          </Message>
          <Message from="agent">
            <RunSteps steps={stepsOf(t.steps)} tookMs={12_400} />
            <MessageContent>
              <p>
                {t.answer}
                <SourceMark number={1} source={minutes} />
              </p>
              <ul>
                {t.points.map(([name, rest]) => (
                  <li key={name}>
                    <strong>{name}</strong>
                    {rest}
                  </li>
                ))}
              </ul>
              <p>
                {t.close}
                <SourceMark number={2} source={venue} />
              </p>
            </MessageContent>
            <SourceList sources={t.sources} />
            <Actions />
          </Message>
        </Conversation>
      </DemoSection>
      <DemoSection
        title={t.scene}
        props={["writing", "MessageActions"]}
        note={t.sceneNote}
      >
        <Talk />
      </DemoSection>
    </>
  );
}
