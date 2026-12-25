import {
  Bookmark,
  Check,
  CircleStop,
  FileText,
  RotateCcw,
  UserRound,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "../../registry/ui/button";
import { DayLabel } from "../../registry/ui/day-label";
import { Icon } from "../../registry/ui/icon";
import { Marker } from "../../registry/ui/marker";
import {
  Conversation,
  Message,
  MessageContent,
} from "../../registry/ui/message";
import { Spinner } from "../../registry/ui/spinner";
import { type DemoMeta, DemoSection, defineTexts, useTexts } from "../src/demo";
import "./marker.css";

export const meta: DemoMeta = {
  title: { ja: "会話の区切り", zh: "对话标记", en: "Marker" },
  group: "agents",
  order: 19,
};

const texts = defineTexts({
  ja: {
    notes: "出来事と状態",
    notesNote:
      "誰の発言でもない一行です。作業中の言葉には光が通り、読み上げでも伝わります。",
    read: "ファイルを3つ読みました",
    joined: "佐藤さんがこの会話に加わりました",
    working: "予定表を確認しています",
    condensing: "これまでの会話を要約しています",
    stopped: "回答の途中で止めました",
    again: "もう一度",
    lines: "日付と区切り",
    unread: "ここから未読です",
    saved: "ここまでを保存しました",
    scene: "会話の中で",
    question: "会議室を金曜日の14時から取れますか？",
    checking: "会議室の空きを確認しています",
    checked: "会議室の空きを確認しました",
    answer:
      "大きい会議室は埋まっていますが、2階の会議室が14時から16時まで空いています。",
  },
  zh: {
    notes: "事件与状态",
    notesNote:
      "不属于任何人发言的一行。正在进行的事会有光经过，屏幕朗读也会念出来。",
    read: "已阅读 3 个文件",
    joined: "林晓雯加入了对话",
    working: "正在查看日程表",
    condensing: "正在整理之前的对话",
    stopped: "回答中途停止了",
    again: "重新回答",
    lines: "日期与分隔",
    unread: "以下是未读内容",
    saved: "以上内容已保存",
    scene: "在对话里",
    question: "周五下午两点有空的会议室吗？",
    checking: "正在查看会议室的空闲时间",
    checked: "已查看会议室的空闲时间",
    answer: "大会议室已被预订，二楼的会议室下午两点到四点有空。",
  },
  en: {
    notes: "Events and states",
    notesNote:
      "A line that nobody has said. Light passes over what is still going on, and a screen reader says it too.",
    read: "Read 3 files",
    joined: "Emma joined the conversation",
    working: "Checking the calendar",
    condensing: "Summarising the conversation so far",
    stopped: "You stopped this answer",
    again: "Try again",
    lines: "Dates and divisions",
    unread: "New from here",
    saved: "Saved up to here",
    scene: "In a conversation",
    question: "Is there a meeting room free on Friday at 2 pm?",
    checking: "Checking the meeting rooms",
    checked: "Checked the meeting rooms",
    answer:
      "The large room is taken, but the one on the second floor is free from 2 to 4 pm.",
  },
});

const day = new Date(2026, 11, 24).getTime();
const checksMs = 4200;

export default function MarkerDemo() {
  const t = useTexts(texts);
  return (
    <>
      <DemoSection
        title={t.notes}
        props={["icon", "leading", "working", "action"]}
        note={t.notesNote}
      >
        <div className="pv-marker">
          <Marker icon={FileText}>{t.read}</Marker>
          <Marker icon={UserRound}>{t.joined}</Marker>
          <Marker working>{t.working}</Marker>
          <Marker leading={<Spinner />} role="status">
            {t.condensing}
          </Marker>
          <Marker
            icon={CircleStop}
            action={
              <Button
                tone="quiet"
                size="tiny"
                leading={<Icon icon={RotateCcw} size={14} />}
              >
                {t.again}
              </Button>
            }
          >
            {t.stopped}
          </Marker>
        </div>
      </DemoSection>
      <DemoSection title={t.lines} props={["line"]}>
        <div className="pv-marker">
          <Marker line>
            <DayLabel at={day} size="small" />
          </Marker>
          <Marker line>{t.unread}</Marker>
          <Marker line icon={Bookmark}>
            {t.saved}
          </Marker>
        </div>
      </DemoSection>
      <DemoSection title={t.scene}>
        <Scene />
      </DemoSection>
    </>
  );
}

function Scene() {
  const t = useTexts(texts);
  const [round, setRound] = useState(0);
  const [checking, setChecking] = useState(true);
  useEffect(() => {
    const timer = window.setTimeout(() => setChecking(false), checksMs);
    return () => window.clearTimeout(timer);
  }, [round]);
  return (
    <Conversation className="pv-marker">
      <Marker line>
        <DayLabel at={day} size="small" />
      </Marker>
      <Message from="user">
        <MessageContent>{t.question}</MessageContent>
      </Message>
      <Marker
        working={checking}
        icon={checking ? undefined : Check}
        action={
          checking ? undefined : (
            <Button
              tone="quiet"
              size="tiny"
              leading={<Icon icon={RotateCcw} size={14} />}
              onClick={() => {
                setChecking(true);
                setRound(round + 1);
              }}
            >
              {t.again}
            </Button>
          )
        }
      >
        {checking ? t.checking : t.checked}
      </Marker>
      {!checking && (
        <Message from="agent">
          <MessageContent>{t.answer}</MessageContent>
        </Message>
      )}
    </Conversation>
  );
}
