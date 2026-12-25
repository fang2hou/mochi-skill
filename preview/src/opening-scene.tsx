import { CalendarClock, MapPin, Send, Video } from "lucide-react";
import { useState } from "react";
import { Avatar, AvatarGroup } from "../../registry/ui/avatar";
import { Badge, type BadgeTone } from "../../registry/ui/badge";
import { Button } from "../../registry/ui/button";
import {
  Card,
  CardActions,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../registry/ui/card";
import { CheckBox } from "../../registry/ui/check-box";
import { Choice } from "../../registry/ui/choice";
import { DatePicker } from "../../registry/ui/date-picker";
import { FeedbackButton, useFeedback } from "../../registry/ui/feedback";
import { Icon } from "../../registry/ui/icon";
import { List, ListItem, ListRow, ListText } from "../../registry/ui/list";
import {
  ProgressBar,
  ProgressLabel,
  ProgressValue,
} from "../../registry/ui/progress-bar";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { Slider } from "../../registry/ui/slider";
import { Switch } from "../../registry/ui/switch";
import { defineTexts, useTexts } from "./language";
import "./opening-scene.css";

type Status = "ready" | "open" | "draft";

interface Meeting {
  readonly time: string;
  readonly title: string;
  readonly place: string;
  readonly status: Status;
  readonly people: readonly string[];
}

const texts = defineTexts({
  ja: {
    today: "今日の予定",
    weekday: "金曜日",
    meetings: [
      {
        time: "10:00",
        title: "週次ミーティング",
        place: "会議室 青",
        status: "ready",
        people: ["佐藤 美咲", "鈴木 健", "田中 葵"],
      },
      {
        time: "13:30",
        title: "新機能のデザイン確認",
        place: "オンライン",
        status: "open",
        people: ["高橋 蓮", "佐藤 美咲"],
      },
      {
        time: "16:00",
        title: "採用面談",
        place: "会議室 緑",
        status: "draft",
        people: ["伊藤 結衣", "渡辺 陸", "田中 葵"],
      },
    ] as readonly Meeting[],
    status: { ready: "準備完了", open: "確認待ち", draft: "下書き" },
    date: "日付",
    way: "開催方法",
    room: "対面",
    online: "オンライン",
    length: "所要時間",
    minutes: (count: number) => `${count}分`,
    record: "録音して議事録を残す",
    later: "あとで送る",
    send: "招待を送る",
    sending: "送信中",
    sent: "送信しました",
    preparation: "準備",
    left: (count: number) => (count === 0 ? "完了" : `あと${count}つ`),
    steps: [
      "議題を決める",
      "資料を共有する",
      "参加者に確認する",
      "部屋を予約する",
    ],
  },
  zh: {
    today: "今日日程",
    weekday: "星期五",
    meetings: [
      {
        time: "10:00",
        title: "每周例会",
        place: "蓝色会议室",
        status: "ready",
        people: ["林 晓雯", "陈 宇", "王 思远"],
      },
      {
        time: "13:30",
        title: "新功能设计评审",
        place: "线上",
        status: "open",
        people: ["赵 一帆", "林 晓雯"],
      },
      {
        time: "16:00",
        title: "候选人面试",
        place: "绿色会议室",
        status: "draft",
        people: ["周 可欣", "吴 磊", "王 思远"],
      },
    ],
    status: { ready: "已就绪", open: "待确认", draft: "草稿" },
    date: "日期",
    way: "会议方式",
    room: "现场",
    online: "线上",
    length: "时长",
    minutes: (count: number) => `${count} 分钟`,
    record: "录音并生成会议纪要",
    later: "稍后发送",
    send: "发送邀请",
    sending: "正在发送",
    sent: "已发送",
    preparation: "准备工作",
    left: (count: number) => (count === 0 ? "已完成" : `还剩 ${count} 项`),
    steps: ["确定议题", "共享资料", "确认参会人", "预订会议室"],
  },
  en: {
    today: "Today",
    weekday: "Friday",
    meetings: [
      {
        time: "10:00",
        title: "Weekly check-in",
        place: "Blue room",
        status: "ready",
        people: ["Maya Reed", "Owen Clarke", "Ines Duarte"],
      },
      {
        time: "13:30",
        title: "Design review",
        place: "Online",
        status: "open",
        people: ["Theo Lang", "Maya Reed"],
      },
      {
        time: "16:00",
        title: "Interview",
        place: "Green room",
        status: "draft",
        people: ["Ruth Okoye", "Sam Weber", "Ines Duarte"],
      },
    ],
    status: { ready: "Ready", open: "To confirm", draft: "Draft" },
    date: "Date",
    way: "Where",
    room: "In person",
    online: "Online",
    length: "Length",
    minutes: (count: number) => `${count} min`,
    record: "Record it and keep minutes",
    later: "Send later",
    send: "Send invites",
    sending: "Sending",
    sent: "Sent",
    preparation: "Preparation",
    left: (count: number) => (count === 0 ? "All done" : `${count} left`),
    steps: [
      "Set the agenda",
      "Share the files",
      "Confirm the guests",
      "Book the room",
    ],
  },
});

const toneOf: Readonly<Record<Status, BadgeTone>> = {
  ready: "success",
  open: "warning",
  draft: "neutral",
};

const wait = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

export function OpeningScene() {
  const t = useTexts(texts);
  const [chosen, setChosen] = useState(1);
  const [way, setWay] = useState<"room" | "online">("online");
  const [day, setDay] = useState("2026-12-25");
  const [minutes, setMinutes] = useState(45);
  const [record, setRecord] = useState(true);
  const [done, setDone] = useState<ReadonlySet<number>>(new Set([0, 1]));
  const sending = useFeedback();
  const meeting = t.meetings[chosen] ?? t.meetings[0];
  if (meeting === undefined) return null;
  return (
    <div className="pv-scene">
      <Card className="pv-scene__day">
        <CardHeader>
          <CardTitle>{t.today}</CardTitle>
          <CardDescription>{t.weekday}</CardDescription>
        </CardHeader>
        <List>
          {t.meetings.map((each, index) => (
            <ListItem key={each.time}>
              <ListRow
                selected={index === chosen}
                onClick={() => setChosen(index)}
              >
                <span className="pv-scene__time ui-tabular">{each.time}</span>
                <ListText title={each.title} description={each.place} />
              </ListRow>
            </ListItem>
          ))}
        </List>
        <div className="pv-scene__steps">
          <ProgressBar value={done.size} max={t.steps.length} tone="accent">
            <ProgressLabel>{t.preparation}</ProgressLabel>
            <ProgressValue>
              {() => t.left(t.steps.length - done.size)}
            </ProgressValue>
          </ProgressBar>
          <div className="pv-scene__checks">
            {t.steps.map((step, index) => (
              <Choice
                key={step}
                control={
                  <CheckBox
                    checked={done.has(index)}
                    onCheckedChange={(checked) =>
                      setDone((now) => {
                        const next = new Set(now);
                        if (checked) next.add(index);
                        else next.delete(index);
                        return next;
                      })
                    }
                  />
                }
              >
                {step}
              </Choice>
            ))}
          </div>
        </div>
      </Card>

      <Card className="pv-scene__meeting">
        <CardHeader>
          <CardTitle
            trailing={
              <Badge size="row" tone={toneOf[meeting.status]}>
                {t.status[meeting.status]}
              </Badge>
            }
          >
            {meeting.title}
          </CardTitle>
          <CardActions>
            <AvatarGroup>
              {meeting.people.map((name) => (
                <Avatar key={name} name={name} size="small" />
              ))}
            </AvatarGroup>
          </CardActions>
        </CardHeader>
        <dl className="pv-scene__fields">
          <dt>{t.date}</dt>
          <dd>
            <DatePicker label={t.date} value={day} onChange={setDay} />
          </dd>
          <dt>{t.way}</dt>
          <dd>
            <SegmentedControl
              label={t.way}
              options={[
                { value: "room", label: t.room, icon: MapPin },
                { value: "online", label: t.online, icon: Video },
              ]}
              value={way}
              onValueChange={setWay}
            />
          </dd>
          <dt>{t.length}</dt>
          <dd className="pv-scene__length">
            <Slider
              aria-label={t.length}
              min={15}
              max={90}
              step={15}
              value={minutes}
              onValueChange={setMinutes}
            />
            <span className="ui-tabular">{t.minutes(minutes)}</span>
          </dd>
        </dl>
        <Choice
          card
          controlAtEnd
          control={<Switch checked={record} onCheckedChange={setRecord} />}
        >
          {t.record}
        </Choice>
        <CardFooter>
          <Button
            tone="ghost"
            leading={<Icon icon={CalendarClock} size={16} />}
          >
            {t.later}
          </Button>
          <FeedbackButton
            tone="primary"
            feedback={sending.state}
            workingLabel={t.sending}
            doneLabel={t.sent}
            leading={<Icon icon={Send} size={16} />}
            onClick={() => void sending.run(() => wait(1200))}
          >
            {t.send}
          </FeedbackButton>
        </CardFooter>
      </Card>
    </div>
  );
}
