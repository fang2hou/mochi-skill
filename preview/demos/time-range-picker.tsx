import { useState } from "react";
import { Calendar } from "../../registry/ui/calendar";
import { dayOf, isoOf, parseIso } from "../../registry/ui/calendar-days";
import { DayLabel } from "../../registry/ui/day-label";
import { formatClock, formatDuration } from "../../registry/ui/time-format";
import { TimeRangePicker } from "../../registry/ui/time-range-picker";
import { type TimeRange, withStart } from "../../registry/ui/time-slots";
import { UiTextProvider } from "../../registry/ui/ui-text";
import {
  Example,
  Examples,
  defineTexts,
  type DemoMeta,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "時間帯の選択", zh: "时间段选择", en: "Time range picker" },
  group: "time",
  order: 5,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    lang: "ja",
    langs: "言語",
    langsNote:
      "開始を変えると、終了も同じ長さのまま動きます。PageUp と PageDown で一時間ずつ進みます。",
    unset: "まだ決まっていない",
    unsetNote: "開く位置だけが決まり、何も選ばれていません。",
    scene: "会議の日時",
    sceneNote: "日付と時間帯を一つの面で決めます。",
  },
  zh: {
    basic: "基本用法",
    lang: "zh",
    langs: "语言",
    langsNote:
      "改变开始时间，结束时间会跟着移动。PageUp 与 PageDown 一次移动一小时。",
    unset: "未设定",
    unsetNote: "只决定打开的位置，不选中任何一项。",
    scene: "会议的日期与时间",
    sceneNote: "在同一个面板里选定日期与时间段。",
  },
  en: {
    basic: "Basic",
    lang: "en",
    langs: "Languages",
    langsNote:
      "Change the start and the end moves along. PageUp and PageDown go by an hour.",
    unset: "Not set yet",
    unsetNote: "It only decides where the columns open; nothing is chosen.",
    scene: "Date and time of a meeting",
    sceneNote: "One panel for the day and the hours.",
  },
});

function Basic() {
  const [range, setRange] = useState({
    start: new Date(2026, 11, 17, 10, 0).getTime(),
    end: new Date(2026, 11, 17, 11, 30).getTime(),
  });
  return (
    <TimeRangePicker
      range={range}
      onChange={setRange}
      style={{ height: 280 }}
    />
  );
}

function Unset() {
  const [range, setRange] = useState<TimeRange>();
  return (
    <TimeRangePicker
      range={
        range ?? {
          start: new Date(2026, 11, 17, 10, 0).getTime(),
          end: new Date(2026, 11, 17, 11, 30).getTime(),
        }
      }
      unset={range === undefined}
      onChange={setRange}
      style={{ height: 280 }}
    />
  );
}

function Languages() {
  const [range, setRange] = useState({
    start: new Date(2026, 11, 17, 10, 0).getTime(),
    end: new Date(2026, 11, 17, 11, 30).getTime(),
  });
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "var(--space-12)",
      }}
    >
      <UiTextProvider language="ja">
        <TimeRangePicker
          range={range}
          onChange={setRange}
          lang="ja"
          style={{ height: 280 }}
        />
      </UiTextProvider>
      <UiTextProvider language="zh">
        <TimeRangePicker
          range={range}
          onChange={setRange}
          lang="zh"
          style={{ height: 280 }}
        />
      </UiTextProvider>
      <UiTextProvider language="ko">
        <TimeRangePicker
          range={range}
          onChange={setRange}
          lang="ko"
          style={{ height: 280 }}
        />
      </UiTextProvider>
      <UiTextProvider language="en">
        <TimeRangePicker
          range={range}
          onChange={setRange}
          lang="en"
          style={{ height: 280 }}
        />
      </UiTextProvider>
    </div>
  );
}

function DayAndTime() {
  const t = useTexts(texts);
  const [schedule, setSchedule] = useState({
    start: new Date(2026, 11, 17, 10, 0).getTime(),
    end: new Date(2026, 11, 17, 11, 30).getTime(),
  });
  const pickDay = (iso: string) => {
    const day = parseIso(iso);
    if (day === undefined) return;
    const clock = new Date(schedule.start);
    const start = new Date(
      day.year,
      day.month,
      day.day,
      clock.getHours(),
      clock.getMinutes(),
    ).getTime();
    setSchedule(withStart(schedule, start));
  };
  return (
    <div style={{ display: "grid", gap: "var(--space-6)" }}>
      <header
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: "var(--space-6)",
        }}
      >
        <DayLabel at={schedule.start} />
        <span className="ui-tabular">
          {formatClock(schedule.start)}〜{formatClock(schedule.end)}
        </span>
        <span
          className="ui-tabular"
          style={{ color: "var(--color-text-3)", fontSize: "var(--text-sm)" }}
        >
          {formatDuration(schedule.end - schedule.start, t.lang)}
        </span>
      </header>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "var(--space-8)",
          padding: "var(--space-4)",
          border: "1px solid var(--color-border)",
          borderRadius: "var(--surface-radius-control)",
          cornerShape: "squircle",
        }}
      >
        <Calendar
          value={isoOf(dayOf(new Date(schedule.start)))}
          onChange={pickDay}
          clearable={false}
          style={{ width: 252, padding: 0 }}
        />
        <TimeRangePicker
          range={schedule}
          onChange={setSchedule}
          style={{ height: 280 }}
        />
      </div>
    </div>
  );
}
export default function TimeRangePickerDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.langsNote} of={Basic} />
      <Example title={t.unset} note={t.unsetNote} of={Unset} />
      <Example title={t.langs} of={Languages} />
      <Example title={t.scene} note={t.sceneNote} of={DayAndTime} />
    </Examples>
  );
}
