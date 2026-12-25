import { DayLabel, WeekdayBadge } from "../../registry/ui/day-label";
import { formatClock } from "../../registry/ui/time-format";
import { type UiLanguage, UiTextProvider } from "../../registry/ui/ui-text";
import { type DemoMeta, DemoRow, DemoSection } from "../src/demo";
import "./day-label.css";

export const meta: DemoMeta = { title: "日期标签", group: "时间", order: 1 };

const languages: readonly UiLanguage[] = ["ja", "zh", "en"];
const at = (month: number, day: number, hours: number, minutes = 0) =>
  new Date(2026, month, day, hours, minutes).getTime();
const meetings: readonly (readonly [string, number, number])[] = [
  ["新サービスの導入相談", at(11, 7, 10), at(11, 7, 11)],
  ["月次レビュー", at(11, 9, 13, 30), at(11, 9, 14, 15)],
  ["採用計画のすり合わせ", at(11, 11, 9, 5), at(11, 11, 10)],
  ["年末のご挨拶", at(11, 28, 16), at(11, 28, 16, 30)],
];

export default function DayLabelDemo() {
  return (
    <>
      <DemoSection title="语言与尺寸" note="星期是日期旁的小方块，从不写进括号">
        {languages.map((language) => (
          <UiTextProvider key={language} language={language}>
            <DemoRow label={language}>
              <DayLabel at={at(11, 7, 10)} />
              <DayLabel at={at(11, 7, 10)} size="small" />
              <DayLabel at={at(11, 7, 10)} year />
            </DemoRow>
          </UiTextProvider>
        ))}
      </DemoSection>
      <DemoSection title="星期" note="WeekdayBadge，同一语言内宽度相同">
        {languages.map((language) => (
          <UiTextProvider key={language} language={language}>
            <DemoRow label={language}>
              {Array.from({ length: 7 }, (_, weekday) => (
                <WeekdayBadge key={weekday} weekday={weekday} />
              ))}
            </DemoRow>
          </UiTextProvider>
        ))}
      </DemoSection>
      <DemoSection title="场景" note="会议列表：日期、时间各成一列">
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
