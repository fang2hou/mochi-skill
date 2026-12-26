import { useEffect, useRef, useState } from "react";
import { Attachment, AttachmentList } from "../../registry/ui/attachment";
import { ChatThread, ChatThreadItem } from "../../registry/ui/chat-thread";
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
import { RunSteps } from "../../registry/ui/run-steps";
import { SourceList, SourceMark } from "../../registry/ui/source";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "メッセージ", zh: "消息", en: "Message" },
  group: "agents",
  order: 1,
};

const texts = defineTexts({
  ja: {
    withActions: "回答の操作",
    writing: "作成中",
    withFile: "ファイルを添える",
    withSources: "手順と出典",
    turns: "依頼と回答",
    turnsNote:
      "自分の発言は右側の吹き出しに、エージェントの回答は幅いっぱいの文章になります。",
    file: "12月22日_企画会議_議事録.docx",
    ask: "この議事録を読んで、来週までにやることを教えてください。",
    answer: "決まったことは5つあり、来週までに必要なのは次の2つです。",
    point1: "見積もりの再提出",
    rest1:
      "は佐藤さんの担当です。保守の費用を分けて、12月29日までに先方へ送ります。",
    point2: "会場の仮予約",
    rest2: "は中村さんの担当です。定員80名の部屋を2日分押さえます。",
    close:
      "会場は年末の休業前に電話で確かめておくと安心です。残りの3つは1月の会議までで間に合います。",
    step1: "議事録を最後まで読みました",
    step2: "参加者の予定表で担当を確かめました",
    step3: "会場の年末の営業日を調べました",
    minutesTitle: "12月22日 企画会議 議事録",
    minutesPlace: "添付されたファイル",
    minutesExcerpt:
      "見積もりは保守を別立てにして、29日までに佐藤が再提出する。",
    venueTitle: "会場利用の手引き",
    venuePlace: "総務部の共有フォルダ",
    venueExcerpt: "仮予約は電話で受け付けます。年末は28日が最終営業日です。",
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
    withActions: "回答的操作",
    writing: "正在撰写",
    withFile: "附带文件",
    withSources: "步骤和来源",
    turns: "提问与回答",
    turnsNote: "自己说的话放在右侧的气泡里，智能体的回答是通栏的正文。",
    file: "12月22日_策划会_会议纪要.docx",
    ask: "请看一下这份纪要，告诉我下周之前要做哪些事。",
    answer: "会上一共定了五件事，下周之前要完成的是这两件：",
    point1: "重新提交报价",
    rest1: "，由王建国负责。维护费用要单独列出，12 月 29 日前发给客户。",
    point2: "预订会场",
    rest2: "，由李思敏负责。需要能容纳 80 人的房间，一共两天。",
    close:
      "会场年底会提前放假，最好先打电话确认。另外三件事在 1 月的会议之前完成就可以。",
    step1: "读完了整份会议纪要",
    step2: "对照日程确认了负责人",
    step3: "查了会场年底的营业时间",
    minutesTitle: "12 月 22 日策划会会议纪要",
    minutesPlace: "你添加的文件",
    minutesExcerpt: "报价中维护费用单列，由王建国在 29 日前重新提交。",
    venueTitle: "会场使用说明",
    venuePlace: "行政部共享文件夹",
    venueExcerpt: "预订请致电前台。年底营业到 28 日为止。",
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
    withActions: "Actions on an answer",
    writing: "While it writes",
    withFile: "With a file",
    withSources: "Steps and sources",
    turns: "A question and its answer",
    turnsNote:
      "What you say stands in a bubble at the right; the agent answers in plain text over the full width.",
    file: "Planning meeting 22 December minutes.docx",
    ask: "Could you read these minutes and tell me what has to be done by next week?",
    answer:
      "The meeting settled five things. These two have to be done by next week:",
    point1: "Send the revised quote.",
    rest1:
      " Emma is doing this. Maintenance is listed separately, and the customer needs it by 29 December.",
    point2: "Hold the venue.",
    rest2: " James is doing this. You need a room for 80 people on both days.",
    close:
      "The venue closes early for the holidays, so it’s worth calling them first. The other three can wait until the January meeting.",
    step1: "Read the minutes from start to finish",
    step2: "Checked the calendar to see who is responsible",
    step3: "Looked up when the venue is open in December",
    minutesTitle: "Planning meeting, 22 December",
    minutesPlace: "The file you attached",
    minutesExcerpt:
      "Emma to resubmit the quote by the 29th, with maintenance as a separate item.",
    venueTitle: "Using the venue",
    venuePlace: "Office shared folder",
    venueExcerpt:
      "Call us to hold a room. Our last working day this year is 28 December.",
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

function Basic() {
  const t = useTexts(texts);
  return (
    <Conversation style={{ width: "100%", maxWidth: 640 }}>
      <Message from="user">
        <MessageContent>{t.question}</MessageContent>
      </Message>
      <Message from="agent">
        <MessageContent>{t.reply}</MessageContent>
      </Message>
    </Conversation>
  );
}

function WithActions() {
  const t = useTexts(texts);
  const [rating, setRating] = useState<Rating>();
  return (
    <Message from="agent" style={{ width: "100%", maxWidth: 640 }}>
      <MessageContent>{t.reply}</MessageContent>
      <MessageActions>
        <MessageCopy />
        <MessageRetry onClick={() => setRating(undefined)} />
        <MessageRating value={rating} onValueChange={setRating} />
      </MessageActions>
    </Message>
  );
}

function Writing() {
  return (
    <Message from="agent" writing style={{ width: "100%", maxWidth: 640 }}>
      <MessageContent />
    </Message>
  );
}

function WithFile() {
  const t = useTexts(texts);
  return (
    <Message from="user" style={{ width: "100%", maxWidth: 640 }}>
      <AttachmentList>
        <Attachment name={t.file} bytes={96_000} />
      </AttachmentList>
      <MessageContent>{t.ask}</MessageContent>
    </Message>
  );
}

function WithSources() {
  const t = useTexts(texts);
  const minutes = {
    title: t.minutesTitle,
    place: t.minutesPlace,
    excerpt: t.minutesExcerpt,
  };
  const venue = {
    title: t.venueTitle,
    place: t.venuePlace,
    excerpt: t.venueExcerpt,
    href: "#message",
  };
  return (
    <Message from="agent" style={{ width: "100%", maxWidth: 640 }}>
      <RunSteps
        steps={[
          { id: "read", text: t.step1, state: "done" },
          { id: "calendar", text: t.step2, state: "done" },
          { id: "venue", text: t.step3, state: "done" },
        ]}
        tookMs={12_400}
      />
      <MessageContent>
        <p>
          {t.answer}
          <SourceMark number={1} source={minutes} />
        </p>
        <ul>
          <li>
            <strong>{t.point1}</strong>
            {t.rest1}
          </li>
          <li>
            <strong>{t.point2}</strong>
            {t.rest2}
          </li>
        </ul>
        <p>
          {t.close}
          <SourceMark number={2} source={venue} />
        </p>
      </MessageContent>
      <SourceList sources={[minutes, venue]} />
    </Message>
  );
}

// Stands in for the answer of a server, a few letters at a time.
function useReply() {
  const [shown, setShown] = useState(0);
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
    const from = Date.now() + 1200;
    timer.current = window.setInterval(() => {
      const next = Math.max(0, Math.floor((Date.now() - from) / 90) * 3);
      setShown(next);
      if (next >= whole) stop();
    }, 90);
  };
  return { shown, writing, start, stop };
}

function CarryingOn() {
  const t = useTexts(texts);
  const [asked, setAsked] = useState<string>();
  const [text, setText] = useState(t.nextQuestion);
  const reply = useReply();
  const answer = t.nextReply;
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        maxWidth: 640,
        height: 440,
      }}
    >
      <ChatThread
        writing={reply.writing}
        foot={
          <Composer
            value={text}
            onValueChange={setText}
            working={reply.writing}
            onStop={reply.stop}
            onSend={(value) => {
              setAsked(value);
              setText("");
              reply.start(answer.length);
            }}
          />
        }
      >
        <ChatThreadItem message="question" startsTurn>
          <Message from="user">
            <MessageContent>{t.question}</MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="reply">
          <Message from="agent">
            <MessageContent>{t.reply}</MessageContent>
          </Message>
        </ChatThreadItem>
        {asked !== undefined && (
          <>
            <ChatThreadItem message="next-question" startsTurn>
              <Message from="user">
                <MessageContent>{asked}</MessageContent>
              </Message>
            </ChatThreadItem>
            <ChatThreadItem message="next-reply">
              <Message from="agent" writing={reply.writing}>
                <MessageContent>{answer.slice(0, reply.shown)}</MessageContent>
                <MessageActions>
                  <MessageCopy />
                  <MessageRetry onClick={() => reply.start(answer.length)} />
                </MessageActions>
              </Message>
            </ChatThreadItem>
          </>
        )}
      </ChatThread>
    </div>
  );
}

export default function MessageDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.turns} note={t.turnsNote} of={Basic} />
      <Example title={t.withActions} of={WithActions} />
      <Example title={t.writing} of={Writing} />
      <Example title={t.withFile} of={WithFile} />
      <Example title={t.withSources} of={WithSources} />
      <Example title={t.scene} note={t.sceneNote} of={CarryingOn} />
    </Examples>
  );
}
