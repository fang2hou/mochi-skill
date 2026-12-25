import { useState } from "react";
import { Calendar } from "../../registry/ui/calendar";
import { dayOf, isoOf, parseIso } from "../../registry/ui/calendar-days";
import { DayLabel } from "../../registry/ui/day-label";
import { Separator } from "../../registry/ui/separator";
import { formatClock, formatDuration } from "../../registry/ui/time-format";
import { TimeRangePicker } from "../../registry/ui/time-range-picker";
import { type TimeRange, withStart } from "../../registry/ui/time-slots";
import { UiTextProvider } from "../../registry/ui/ui-text";
import {
  type DemoMeta,
  DemoSection,
  defineTexts,
  useTexts,
  uiLanguages,
  useLanguage,
} from "../src/demo";
import "./time-range-picker.css";

export const meta: DemoMeta = {
  title: { ja: "時間帯の選択", zh: "时间段选择", en: "Time range picker" },
  group: "time",
  order: 5,
};

const texts = defineTexts({
  ja: {
    langs: "言語",
    langsNote:
      "開始を変えると、終了も同じ長さのまま動きます。PageUp と PageDown で一時間ずつ進みます。",
    unset: "まだ決まっていない",
    unsetNote: "開く位置だけが決まり、何も選ばれていません。",
    scene: "会議の日時",
    sceneNote: "日付と時間帯を一つの面で決めます。",
  },
  zh: {
    langs: "语言",
    langsNote:
      "改变开始时间，结束时间会跟着移动。PageUp 与 PageDown 一次移动一小时。",
    unset: "未设定",
    unsetNote: "只决定打开的位置，不选中任何一项。",
    scene: "会议的日期与时间",
    sceneNote: "在同一个面板里选定日期与时间段。",
  },
  en: {
    langs: "Languages",
    langsNote:
      "Change the start and the end moves along. PageUp and PageDown go by an hour.",
    unset: "Not set yet",
    unsetNote: "It only decides where the columns open; nothing is chosen.",
    scene: "Date and time of a meeting",
    sceneNote: "One panel for the day and the hours.",
  },
});

const initial: TimeRange = {
  start: new Date(2026, 11, 17, 10, 0).getTime(),
  end: new Date(2026, 11, 17, 11, 30).getTime(),
};

export default function TimeRangePickerDemo() {
  const t = useTexts(texts);
  const language = useLanguage();
  const [range, setRange] = useState(initial);
  const [open, setOpen] = useState<TimeRange>();
  const [schedule, setSchedule] = useState(initial);

  const pickDay = (iso: string) => {
    const day = parseIso(iso);
    if (day === undefined) return;
    const clock = new Date(schedule.start);
    setSchedule(
      withStart(
        schedule,
        new Date(
          day.year,
          day.month,
          day.day,
          clock.getHours(),
          clock.getMinutes(),
        ).getTime(),
      ),
    );
  };

  return (
    <>
      <DemoSection title={t.langs} note={t.langsNote}>
        <div className="pv-time-range-row">
          {uiLanguages.map(([language]) => (
            <UiTextProvider key={language} language={language}>
              <TimeRangePicker
                range={range}
                onChange={setRange}
                lang={language}
                className="pv-time-range-height"
              />
            </UiTextProvider>
          ))}
        </div>
      </DemoSection>
      <DemoSection title={t.unset} props={["unset"]} note={t.unsetNote}>
        <TimeRangePicker
          range={open ?? initial}
          unset={open === undefined}
          onChange={setOpen}
          className="pv-time-range-height"
        />
      </DemoSection>
      <DemoSection title={t.scene} note={t.sceneNote}>
        <div className="pv-time-range-scene">
          <header className="pv-time-range-head">
            <DayLabel at={schedule.start} />
            <span className="ui-tabular">
              {formatClock(schedule.start)}〜{formatClock(schedule.end)}
            </span>
            <span className="pv-time-range-length ui-tabular">
              {formatDuration(schedule.end - schedule.start, language)}
            </span>
          </header>
          <div className="pv-time-range-panel">
            <Calendar
              value={isoOf(dayOf(new Date(schedule.start)))}
              onChange={pickDay}
              clearable={false}
              className="pv-time-range-calendar"
            />
            <Separator orientation="vertical" />
            <TimeRangePicker range={schedule} onChange={setSchedule} />
          </div>
        </div>
      </DemoSection>
    </>
  );
}
