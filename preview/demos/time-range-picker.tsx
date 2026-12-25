import { useState } from "react";
import { Calendar } from "../../registry/ui/calendar";
import { dayOf, isoOf, parseIso } from "../../registry/ui/calendar-days";
import { DayLabel } from "../../registry/ui/day-label";
import { Separator } from "../../registry/ui/separator";
import { formatClock, formatDuration } from "../../registry/ui/time-format";
import { TimeRangePicker } from "../../registry/ui/time-range-picker";
import { type TimeRange, withStart } from "../../registry/ui/time-slots";
import { type UiLanguage, UiTextProvider } from "../../registry/ui/ui-text";
import { type DemoMeta, DemoSection } from "../src/demo";
import "./time-range-picker.css";

export const meta: DemoMeta = { title: "时间段选择", group: "时间", order: 5 };

const languages: readonly UiLanguage[] = ["ja", "zh", "en"];
const initial: TimeRange = {
  start: new Date(2026, 11, 17, 10, 0).getTime(),
  end: new Date(2026, 11, 17, 11, 30).getTime(),
};

export default function TimeRangePickerDemo() {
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
      <DemoSection
        title="语言"
        note="改开始时间，结束时间跟着移动；PageUp / PageDown 移动一小时"
      >
        <div className="pv-time-range-row">
          {languages.map((language) => (
            <UiTextProvider key={language} language={language}>
              <TimeRangePicker
                range={range}
                onChange={setRange}
                className="pv-time-range-height"
              />
            </UiTextProvider>
          ))}
        </div>
      </DemoSection>
      <DemoSection
        title="未设定"
        note="unset：只决定打开的位置，不选中任何一项"
      >
        <TimeRangePicker
          range={open ?? initial}
          unset={open === undefined}
          onChange={setOpen}
          className="pv-time-range-height"
        />
      </DemoSection>
      <DemoSection title="场景" note="会议的日期与时间">
        <div className="pv-time-range-scene">
          <header className="pv-time-range-head">
            <DayLabel at={schedule.start} />
            <span className="ui-tabular">
              {formatClock(schedule.start)}〜{formatClock(schedule.end)}
            </span>
            <span className="pv-time-range-length ui-tabular">
              {formatDuration(schedule.end - schedule.start)}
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
