import { DayLabel, WeekdayBadge } from "../../registry/ui/day-label";
import { formatClock } from "../../registry/ui/time-format";
import { UiTextProvider } from "../../registry/ui/ui-text";
import {
  type DemoMeta,
  DemoRow,
  DemoSection,
  defineTexts,
  useTexts,
  uiLanguages,
} from "../src/demo";
import "./day-label.css";

export const meta: DemoMeta = {
  title: { ja: "日付ラベル", zh: "日期标签", en: "Day label" },
  group: "time",
  order: 1,
};

const texts = defineTexts({
  ja: {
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

const at = (month: number, day: number, hours: number, minutes = 0) =>
  new Date(2026, month, day, hours, minutes).getTime();

export default function DayLabelDemo() {
  const t = useTexts(texts);
  const meetings: readonly (readonly [string, number, number])[] = [
    [t.first, at(11, 7, 10), at(11, 7, 11)],
    [t.second, at(11, 9, 13, 30), at(11, 9, 14, 15)],
    [t.third, at(11, 11, 9, 5), at(11, 11, 10)],
    [t.fourth, at(11, 28, 16), at(11, 28, 16, 30)],
  ];
  return (
    <>
      <DemoSection title={t.langs} note={t.langsNote}>
        {uiLanguages.map(([language, name]) => (
          <UiTextProvider key={language} language={language}>
            <DemoRow label={name} lang={language}>
              <DayLabel at={at(11, 7, 10)} />
              <DayLabel at={at(11, 7, 10)} size="small" />
              <DayLabel at={at(11, 7, 10)} year />
            </DemoRow>
          </UiTextProvider>
        ))}
      </DemoSection>
      <DemoSection
        title={t.weekday}
        props={["WeekdayBadge"]}
        note={t.weekdayNote}
      >
        {uiLanguages.map(([language, name]) => (
          <UiTextProvider key={language} language={language}>
            <DemoRow label={name} lang={language}>
              {Array.from({ length: 7 }, (_, weekday) => (
                <WeekdayBadge key={weekday} weekday={weekday} />
              ))}
            </DemoRow>
          </UiTextProvider>
        ))}
      </DemoSection>
      <DemoSection title={t.scene} note={t.sceneNote}>
        <ul className="pv-day-label-list">
          {meetings.map(([title, start, end]) => (
            <li key={title}>
              <DayLabel at={start} />
              <span className="pv-day-label-time ui-tabular">
                {formatClock(start)}〜{formatClock(end)}
              </span>
              <strong>{title}</strong>
            </li>
          ))}
        </ul>
      </DemoSection>
    </>
  );
}
