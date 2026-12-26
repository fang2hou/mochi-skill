import {
  CalendarDays,
  Check,
  ListChecks,
  MailQuestion,
  Wallet,
} from "lucide-react";
import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { Marker } from "../../registry/ui/marker";
import {
  Conversation,
  Message,
  MessageContent,
} from "../../registry/ui/message";
import { Suggestion, SuggestionList } from "../../registry/ui/suggestion";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "質問の候補", zh: "提问建议", en: "Suggestion" },
  group: "agents",
  order: 18,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    prompt: "長い文を送る",
    short: "経費の締め日",
    promptNote: "ボタンには短く書き、prompt の文を送れます。",
    grid: "会話のはじめに",
    gridNote: "同じ幅で並び、押すとそのまま送られます。",
    minutes: "今週の会議で決まったことをまとめてください",
    trip: "来週の出張の費用を見積もってください",
    mails: "返事がまだのお客さまを教えてください",
    expenses: "経費の締め日はいつですか？",
    sent: "送りました",
    back: "候補に戻る",
    follow: "回答のあとに",
    followNote: "送ると候補は消え、質問として会話に残ります。",
    answer:
      "経費の締め日は毎月25日です。今月は金曜日にあたるので、当日の17時までに申請してください。",
    late: "締め日を過ぎたらどうなりますか？",
    who: "誰が承認しますか？",
    remind: "前の日に知らせてください",
    disabled: "作業中",
  },
  zh: {
    basic: "基本用法",
    prompt: "发送更长的话",
    short: "报销截止日",
    promptNote: "按钮上写得简短，发送的是 prompt 里的话。",
    grid: "对话开始时",
    gridNote: "宽度一致，点一下就直接发送。",
    minutes: "请整理本周会议的决定事项",
    trip: "请估算下周出差的费用",
    mails: "哪些客户的邮件还没有回复？",
    expenses: "报销的截止日是哪天？",
    sent: "已发送",
    back: "返回建议",
    follow: "回答之后",
    followNote: "发送后建议消失，问题留在对话里。",
    answer:
      "报销的截止日是每月 25 日。这个月正好是星期五，请在当天下午五点之前提交。",
    late: "过了截止日怎么办？",
    who: "由谁审批？",
    remind: "请提前一天提醒我",
    disabled: "处理中",
  },
  en: {
    basic: "Basic",
    prompt: "Sending more than it says",
    short: "Expense deadline",
    promptNote: "The button can be short and send the words in prompt.",
    grid: "At the start of a conversation",
    gridNote: "Equally wide, and one press sends the words.",
    minutes: "Summarise what this week’s meetings decided",
    trip: "Estimate the cost of next week’s trip",
    mails: "Which customers are still waiting for a reply?",
    expenses: "When is the deadline for expenses?",
    sent: "Sent",
    back: "Back to the suggestions",
    follow: "After an answer",
    followNote:
      "Once one is sent the suggestions go, and it stays in the conversation as a question.",
    answer:
      "Expenses are due on the 25th of each month. That is a Friday this month, so please hand yours in by 5 pm that day.",
    late: "What if I miss the deadline?",
    who: "Who approves them?",
    remind: "Remind me the day before",
    disabled: "While it works",
  },
});

function Basic() {
  const t = useTexts(texts);
  const [sent, setSent] = useState<string>();
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 640 }}>
      <SuggestionList onSend={setSent}>
        <Suggestion>{t.late}</Suggestion>
        <Suggestion>{t.who}</Suggestion>
        <Suggestion>{t.remind}</Suggestion>
      </SuggestionList>
      <p style={{ margin: 0 }} aria-live="polite">
        {sent}
      </p>
    </div>
  );
}

function LongerPrompt() {
  const t = useTexts(texts);
  const [sent, setSent] = useState<string>();
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 640 }}>
      <SuggestionList onSend={setSent}>
        <Suggestion prompt={t.expenses}>{t.short}</Suggestion>
      </SuggestionList>
      <p style={{ margin: 0 }} aria-live="polite">
        {sent}
      </p>
    </div>
  );
}

function Disabled() {
  const t = useTexts(texts);
  return (
    <SuggestionList disabled>
      <Suggestion>{t.late}</Suggestion>
      <Suggestion>{t.who}</Suggestion>
    </SuggestionList>
  );
}

function ToStart() {
  const t = useTexts(texts);
  const [first, setFirst] = useState<string>();
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 640 }}>
      {first === undefined ? (
        <SuggestionList layout="grid" onSend={setFirst}>
          <Suggestion icon={ListChecks}>{t.minutes}</Suggestion>
          <Suggestion icon={CalendarDays}>{t.trip}</Suggestion>
          <Suggestion icon={MailQuestion}>{t.mails}</Suggestion>
          <Suggestion icon={Wallet}>{t.expenses}</Suggestion>
        </SuggestionList>
      ) : (
        <Conversation>
          <Message from="user">
            <MessageContent>{first}</MessageContent>
          </Message>
          <Marker
            icon={Check}
            action={
              <Button
                tone="quiet"
                size="tiny"
                onClick={() => setFirst(undefined)}
              >
                {t.back}
              </Button>
            }
          >
            {t.sent}
          </Marker>
        </Conversation>
      )}
    </div>
  );
}

function FollowUp() {
  const t = useTexts(texts);
  const [asked, setAsked] = useState<string>();
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 640 }}>
      <Conversation>
        <Message from="user">
          <MessageContent>{t.expenses}</MessageContent>
        </Message>
        <Message from="agent">
          <MessageContent>{t.answer}</MessageContent>
        </Message>
        {asked !== undefined && (
          <Message from="user">
            <MessageContent>{asked}</MessageContent>
          </Message>
        )}
      </Conversation>
      {asked === undefined && (
        <SuggestionList onSend={setAsked}>
          <Suggestion>{t.late}</Suggestion>
          <Suggestion>{t.who}</Suggestion>
          <Suggestion>{t.remind}</Suggestion>
        </SuggestionList>
      )}
    </div>
  );
}

export default function SuggestionDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.prompt} note={t.promptNote} of={LongerPrompt} />
      <Example title={t.disabled} of={Disabled} />
      <Example title={t.grid} note={t.gridNote} of={ToStart} />
      <Example title={t.follow} note={t.followNote} of={FollowUp} />
    </Examples>
  );
}
