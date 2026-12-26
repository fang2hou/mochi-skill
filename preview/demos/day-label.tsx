import { DayLabel, WeekdayBadge } from "../../registry/ui/day-label";
import { formatClock } from "../../registry/ui/time-format";
import { UiTextProvider } from "../../registry/ui/ui-text";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "日付ラベル", zh: "日期标签", en: "Day label" },
  group: "time",
  order: 1,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    sizes: "サイズ",
    withYear: "年も表示",
    langs: "言語とサイズ",
    langsNote: "曜日は日付の隣の小さな四角に入れ、かっこでは囲みません。",
    weekday: "曜日",
    weekdayNote: "同じ言語の中では、どの曜日も同じ幅です。",
    scene: "会議の一覧",
    sceneNote: "日付と時刻はそれぞれの列にそろえます。",
    first: "新サービスの導入相談",
    second: "月次レビュー",
    third: "採用計画のすり合わせ",
    fourth: "年末のご挨拶",
  },
  zh: {
    basic: "基本用法",
    sizes: "尺寸",
    withYear: "带年份",
    langs: "语言与尺寸",
    langsNote: "星期放在日期旁的小方块里，不写进括号。",
    weekday: "星期",
    weekdayNote: "同一语言内，每个星期的宽度都相同。",
    scene: "会议列表",
    sceneNote: "日期与时间各成一列。",
    first: "新服务上线咨询",
    second: "月度回顾",
    third: "对齐招聘计划",
    fourth: "年末问候",
  },
  en: {
    basic: "Basic",
    sizes: "Sizes",
    withYear: "With the year",
    langs: "Languages and sizes",
    langsNote: "The weekday has a small tile beside the date, never brackets.",
    weekday: "Weekday",
    weekdayNote: "Within one language every weekday is equally wide.",
    scene: "List of meetings",
    sceneNote: "Date and time each have a column of their own.",
    first: "Launch of the new service",
    second: "Monthly review",
    third: "Hiring plan",
    fourth: "End-of-year greetings",
  },
});

function Basic() {
  const at = new Date(2026, 11, 7).getTime();
  return <DayLabel at={at} />;
}

function Sizes() {
  const at = new Date(2026, 11, 7).getTime();
  return (
    <Variants by="size">
      <DayLabel at={at} size="regular" />
      <DayLabel at={at} size="small" />
    </Variants>
  );
}

function WithYear() {
  const at = new Date(2026, 11, 7).getTime();
  return <DayLabel at={at} year />;
}

function Languages() {
  const at = new Date(2026, 11, 7).getTime();
  return (
    <Variants by="language">
      <UiTextProvider language="ja">
        <span lang="ja">
          <DayLabel at={at} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="zh">
        <span lang="zh">
          <DayLabel at={at} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="ko">
        <span lang="ko">
          <DayLabel at={at} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="en">
        <span lang="en">
          <DayLabel at={at} />
        </span>
      </UiTextProvider>
    </Variants>
  );
}

function Weekdays() {
  return (
    <Variants by="language" wide>
      <UiTextProvider language="ja">
        <span lang="ja" style={{ display: "flex", gap: "var(--group-gap)" }}>
          <WeekdayBadge weekday={0} />
          <WeekdayBadge weekday={1} />
          <WeekdayBadge weekday={2} />
          <WeekdayBadge weekday={3} />
          <WeekdayBadge weekday={4} />
          <WeekdayBadge weekday={5} />
          <WeekdayBadge weekday={6} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="zh">
        <span lang="zh" style={{ display: "flex", gap: "var(--group-gap)" }}>
          <WeekdayBadge weekday={0} />
          <WeekdayBadge weekday={1} />
          <WeekdayBadge weekday={2} />
          <WeekdayBadge weekday={3} />
          <WeekdayBadge weekday={4} />
          <WeekdayBadge weekday={5} />
          <WeekdayBadge weekday={6} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="ko">
        <span lang="ko" style={{ display: "flex", gap: "var(--group-gap)" }}>
          <WeekdayBadge weekday={0} />
          <WeekdayBadge weekday={1} />
          <WeekdayBadge weekday={2} />
          <WeekdayBadge weekday={3} />
          <WeekdayBadge weekday={4} />
          <WeekdayBadge weekday={5} />
          <WeekdayBadge weekday={6} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="en">
        <span lang="en" style={{ display: "flex", gap: "var(--group-gap)" }}>
          <WeekdayBadge weekday={0} />
          <WeekdayBadge weekday={1} />
          <WeekdayBadge weekday={2} />
          <WeekdayBadge weekday={3} />
          <WeekdayBadge weekday={4} />
          <WeekdayBadge weekday={5} />
          <WeekdayBadge weekday={6} />
        </span>
      </UiTextProvider>
    </Variants>
  );
}

function Meeting({
  title,
  start,
  end,
}: {
  readonly title: string;
  readonly start: number;
  readonly end: number;
}) {
  return (
    <li
      style={{
        display: "grid",
        gridTemplateColumns: "108px 108px minmax(0, 1fr)",
        alignItems: "center",
        minHeight: 45,
        borderTop: "1px solid var(--color-border)",
      }}
    >
      <DayLabel at={start} />
      <span
        className="ui-tabular"
        style={{ color: "var(--color-text-2)", fontSize: "var(--text-sm)" }}
      >
        {formatClock(start)}〜{formatClock(end)}
      </span>
      <strong>{title}</strong>
    </li>
  );
}

function Meetings() {
  const t = useTexts(texts);
  return (
    <ul style={{ width: 520, margin: 0, padding: 0, listStyle: "none" }}>
      <Meeting
        title={t.first}
        start={new Date(2026, 11, 7, 10).getTime()}
        end={new Date(2026, 11, 7, 11).getTime()}
      />
      <Meeting
        title={t.second}
        start={new Date(2026, 11, 9, 13, 30).getTime()}
        end={new Date(2026, 11, 9, 14, 15).getTime()}
      />
      <Meeting
        title={t.third}
        start={new Date(2026, 11, 11, 9, 5).getTime()}
        end={new Date(2026, 11, 11, 10).getTime()}
      />
      <Meeting
        title={t.fourth}
        start={new Date(2026, 11, 28, 16).getTime()}
        end={new Date(2026, 11, 28, 16, 30).getTime()}
      />
    </ul>
  );
}

export default function DayLabelDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.sizes} of={Sizes} />
      <Example title={t.withYear} of={WithYear} />
      <Example title={t.langs} note={t.langsNote} of={Languages} />
      <Example title={t.weekday} note={t.weekdayNote} of={Weekdays} />
      <Example title={t.scene} note={t.sceneNote} of={Meetings} />
    </Examples>
  );
}
