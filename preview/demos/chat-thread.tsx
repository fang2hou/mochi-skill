import { CornerLeftUp } from "lucide-react";
import { memo, useEffect, useRef, useState } from "react";
import { Button } from "../../registry/ui/button";
import {
  ChatThread,
  type ChatThreadActions,
  ChatThreadItem,
} from "../../registry/ui/chat-thread";
import { Composer } from "../../registry/ui/composer";
import { DayLabel } from "../../registry/ui/day-label";
import { Icon } from "../../registry/ui/icon";
import { Marker } from "../../registry/ui/marker";
import {
  Message,
  MessageActions,
  MessageContent,
  MessageCopy,
} from "../../registry/ui/message";
import { ShimmerText } from "../../registry/ui/shimmer-text";
import { type DemoMeta, DemoSection, defineTexts, useTexts } from "../src/demo";
import "./chat-thread.css";

export const meta: DemoMeta = {
  title: { ja: "会話のスレッド", zh: "对话流", en: "Chat thread" },
  group: "agents",
  order: 0,
};

interface ChatThreadTexts {
  readonly live: string;
  readonly liveNote: string;
  readonly thinking: string;
  readonly question: string;
  readonly answer: string;
  readonly draft: string;
  readonly reply: readonly string[];
  readonly long: string;
  readonly longNote: string;
  readonly first: string;
  readonly lastWeek: string;
  readonly ask: string;
  readonly report: (orders: number, more: number) => string;
  readonly remarks: readonly string[];
}

const texts = defineTexts<ChatThreadTexts>({
  ja: {
    live: "質問から回答まで",
    liveNote:
      "送った質問は上へ移り、回答はその下に伸びます。最後まで見ている間は文章を追い、少しでも上へ戻すと、その場にとどまります。",
    thinking: "考えています",
    question: "新しい取引先を登録するには、何が必要ですか？",
    answer:
      "取引先の正式な名称、住所、振込先の口座、担当者の連絡先が必要です。口座は、通帳の写しか請求書で確かめてください。",
    draft: "登録が終わるまでの流れも教えてください。",
    reply: [
      "登録は、申請、確認、承認の順に進み、早ければ3営業日で終わります。",
      "まず、申請書に取引先の情報を書き、口座を確かめた書類を付けて経理部へ出します。名称は登記のとおりに書いてください。略した名称で出すと、ほとんどの場合は差し戻しになります。",
      "次に、経理部が口座の名義と、同じ取引先がすでに登録されていないかを確かめます。ここまでに1日から2日かかります。月末の3日間は請求書の処理が重なるため、もう1日見ておくと安心です。",
      "最後に、部長が承認すると登録が終わり、申請した方へ通知が届きます。通知が届いた日から、発注書と請求書にその取引先を選べるようになります。",
      "急ぐ場合は、申請書の備考に希望日と理由を書いてください。初回の取引額が100万円を超えるときは、契約書の写しも一緒に出すと、確認が一度で済みます。",
    ],
    long: "長い会話",
    longNote:
      "上へ近づくと、以前のやり取りが読み込まれます。読んでいる行は動きません。",
    first: "読み込んだ最初の質問へ",
    lastWeek: "先週の木曜日へ",
    ask: "昨日の受注は何件でしたか？",
    report: (orders, more) =>
      more >= 0
        ? `昨日の受注は${orders}件で、前の営業日より${more}件増えました。`
        : `昨日の受注は${orders}件で、前の営業日より${-more}件減りました。`,
    remarks: [
      "出荷は予定どおり進んでいます。",
      "在庫が足りない商品が1点あり、倉庫に入荷日を確認しています。",
      "数量の変更を希望されたお客さまが2名いらっしゃいます。午前中に担当者から連絡すれば、本日の出荷に間に合います。",
      "急ぎの注文はありませんでした。",
    ],
  },
  zh: {
    live: "从提问到回答",
    liveNote:
      "发出的问题会移到上方，回答在它下面展开。停在末尾时，画面跟着文字走；只要往上翻一点，画面就停在原处。",
    thinking: "正在思考",
    question: "登记新客户需要准备什么？",
    answer:
      "需要客户的正式名称、地址、收款账户和联系人的联系方式。账户信息请对照开户证明或发票确认。",
    draft: "请再说明一下登记的流程。",
    reply: [
      "登记依次经过申请、核对和审批，最快三个工作日完成。",
      "先填写申请表，附上能证明账户的材料，提交给财务部。名称要与营业执照一致，写简称的申请多半会被退回。",
      "接着由财务部核对账户名称，并确认系统里没有重复的客户。这一步需要一到两天。月底的三天要集中处理发票，最好再多留一天。",
      "最后由部门经理审批。通过后申请人会收到通知，从当天起就可以在订单和发票里选择这位客户。",
      "如果时间紧，请在备注里写明希望完成的日期和原因。首次交易金额超过十万元时，把合同副本一起提交，核对一次就能通过。",
    ],
    long: "很长的对话",
    longNote: "接近顶部时会载入更早的对话，正在读的那一行不会移动。",
    first: "跳到已载入的第一个问题",
    lastWeek: "跳到上周四",
    ask: "昨天有多少订单？",
    report: (orders, more) =>
      more >= 0
        ? `昨天共有 ${orders} 笔订单，比前一个工作日多 ${more} 笔。`
        : `昨天共有 ${orders} 笔订单，比前一个工作日少 ${-more} 笔。`,
    remarks: [
      "发货按计划进行。",
      "有一件商品库存不足，正在向仓库确认到货日期。",
      "有两位客户希望修改数量，上午联系的话还赶得上今天发货。",
      "没有加急订单。",
    ],
  },
  en: {
    live: "From question to answer",
    liveNote:
      "The question you send moves to the top and the answer grows below it. The view follows while you are at the end, and stays where it is as soon as you scroll up.",
    thinking: "Thinking",
    question: "What do I need to register a new supplier?",
    answer:
      "You need the supplier’s registered name, address, bank details and a contact person. Please check the bank details against a statement or an invoice.",
    draft: "How does the registration work, step by step?",
    reply: [
      "A registration is requested, checked and approved. It takes three working days at best.",
      "First, fill in the request form, attach the document that confirms the bank details, and send both to accounting. Use the name exactly as it is registered; requests with a shortened name usually come back.",
      "Next, accounting checks the name on the account and makes sure the supplier is not in the system already. Allow one or two days for this, and one more during the last three days of the month, when the invoices are processed.",
      "Finally, the head of department approves the request and you get a message. From that day you can choose the supplier in orders and invoices.",
      "If it is urgent, write the date you need and the reason in the notes. When the first order is above £10,000, send a copy of the contract as well, so that one check is enough.",
    ],
    long: "A long conversation",
    longNote:
      "Earlier messages load as you come near the top, and the line you are reading stays where it is.",
    first: "To the first question loaded",
    lastWeek: "To last Thursday",
    ask: "How many orders came in yesterday?",
    report: (orders, more) =>
      more >= 0
        ? `There were ${orders} orders yesterday, ${more} more than on the working day before.`
        : `There were ${orders} orders yesterday, ${-more} fewer than on the working day before.`,
    remarks: [
      "Shipping is on schedule.",
      "One product is short in stock; the warehouse is checking when more arrives.",
      "Two customers would like to change their quantities. If someone calls them this morning, today’s shipment can still be adjusted.",
      "There were no urgent orders.",
    ],
  },
});

const lettersMs = 40;
const thinksMs = 1200;

function Live() {
  const t = useTexts(texts);
  const [draft, setDraft] = useState(t.draft);
  const [turns, setTurns] = useState<readonly string[]>([]);
  const [shown, setShown] = useState(0);
  const [writing, setWriting] = useState(false);
  const paragraphs = t.reply;
  const whole = paragraphs.join("\n");
  useEffect(() => {
    if (!writing) return undefined;
    const timer = window.setTimeout(
      () => {
        setShown(shown + 3);
        if (shown + 3 >= whole.length) setWriting(false);
      },
      shown === 0 ? thinksMs : lettersMs,
    );
    return () => window.clearTimeout(timer);
  }, [writing, shown, whole]);
  const send = (question: string) => {
    setTurns([...turns, question]);
    setDraft("");
    setShown(0);
    setWriting(true);
  };
  return (
    <ChatThread
      writing={writing}
      foot={
        <Composer
          value={draft}
          onValueChange={setDraft}
          onSend={send}
          working={writing}
          onStop={() => setWriting(false)}
          maxRows={3}
        />
      }
    >
      <ChatThreadItem message="question" startsTurn>
        <Message from="user">
          <MessageContent>{t.question}</MessageContent>
        </Message>
      </ChatThreadItem>
      <ChatThreadItem message="answer">
        <Message from="agent">
          <MessageContent>{t.answer}</MessageContent>
        </Message>
      </ChatThreadItem>
      {turns.flatMap((question, index) => {
        const isLast = index === turns.length - 1;
        const text = isLast ? whole.slice(0, shown) : whole;
        return [
          <ChatThreadItem key={`q${index}`} message={`q${index}`} startsTurn>
            <Message from="user">
              <MessageContent>{question}</MessageContent>
            </Message>
          </ChatThreadItem>,
          <ChatThreadItem key={`a${index}`} message={`a${index}`}>
            <Message from="agent" writing={isLast && writing}>
              <MessageContent>
                {text === "" ? (
                  <ShimmerText active={isLast && writing}>
                    {t.thinking}
                  </ShimmerText>
                ) : (
                  text
                    .split("\n")
                    .map((paragraph, at) => <p key={at}>{paragraph}</p>)
                )}
              </MessageContent>
              <MessageActions>
                <MessageCopy />
              </MessageActions>
            </Message>
          </ChatThreadItem>,
        ];
      })}
    </ChatThread>
  );
}

const dayMs = 86_400_000;
const today = new Date(2026, 11, 24).getTime();
const allDays = 200;
const daysAtOnce = 14;
const loadsMs = 700;

const workdays = (() => {
  const days: number[] = [];
  for (let at = today; days.length < allDays; at -= dayMs)
    if (![0, 6].includes(new Date(at).getDay())) days.push(at);
  return days;
})();

const ordersOf = (day: number) => 18 + ((day * 37) % 23);

const Day = memo(function Day({ day }: { readonly day: number }) {
  const t = useTexts(texts);
  const orders = ordersOf(day);
  return (
    <>
      <ChatThreadItem message={`date-${day}`}>
        <Marker line>
          <DayLabel at={workdays[day] ?? today} size="small" />
        </Marker>
      </ChatThreadItem>
      <ChatThreadItem message={`ask-${day}`} startsTurn>
        <Message from="user">
          <MessageContent>{t.ask}</MessageContent>
        </Message>
      </ChatThreadItem>
      <ChatThreadItem message={`report-${day}`}>
        <Message from="agent">
          <MessageContent>
            <p>{t.report(orders, orders - ordersOf(day + 1))}</p>
            <p>{t.remarks[day % t.remarks.length]}</p>
          </MessageContent>
        </Message>
      </ChatThreadItem>
    </>
  );
});

function Long() {
  const t = useTexts(texts);
  const [days, setDays] = useState(daysAtOnce);
  const [loading, setLoading] = useState(false);
  const timer = useRef<number>(undefined);
  const thread = useRef<ChatThreadActions>(null);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const load = () => {
    setLoading(true);
    timer.current = window.setTimeout(() => {
      setDays((now) => Math.min(allDays, now + daysAtOnce));
      setLoading(false);
    }, loadsMs);
  };
  return (
    <>
      <div className="pv-chat-thread-tools">
        <Button
          tone="quiet"
          size="small"
          leading={<Icon icon={CornerLeftUp} />}
          onClick={() => thread.current?.toMessage("ask-5")}
        >
          {t.lastWeek}
        </Button>
        <Button
          tone="quiet"
          size="small"
          leading={<Icon icon={CornerLeftUp} />}
          onClick={() => thread.current?.toMessage(`ask-${days - 1}`)}
        >
          {t.first}
        </Button>
      </div>
      <div className="pv-chat-thread-frame">
        <ChatThread
          actionsRef={thread}
          loadingEarlier={loading}
          onLoadEarlier={days < allDays ? load : undefined}
        >
          {Array.from({ length: days }, (_, index) => days - 1 - index).map(
            (day) => (
              <Day key={day} day={day} />
            ),
          )}
        </ChatThread>
      </div>
    </>
  );
}

export default function ChatThreadDemo() {
  const t = useTexts(texts);
  return (
    <>
      <DemoSection
        title={t.live}
        props={["startsTurn", "writing", "foot"]}
        note={t.liveNote}
      >
        <div className="pv-chat-thread-frame">
          <Live />
        </div>
      </DemoSection>
      <DemoSection
        title={t.long}
        props={["onLoadEarlier", "actionsRef"]}
        note={t.longNote}
      >
        <Long />
      </DemoSection>
    </>
  );
}
