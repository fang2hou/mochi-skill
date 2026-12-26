"use client";

import {
  type ComponentProps,
  type KeyboardEvent,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { hasOwnWords } from "./locale";
import { classes } from "./part";
import { ScrollArea } from "./scroll-area";
import { formatClock, formatDuration, formatSpokenClock } from "./time-format";
import {
  endSlots,
  movedIndex,
  startSlots,
  type TimeRange,
  withEnd,
  withStart,
} from "./time-slots";
import { useUiLocale, useUiText } from "./ui-text";
import "./time-range-picker.css";

export interface TimeRangePickerProps extends Omit<
  ComponentProps<"div">,
  "children" | "onChange"
> {
  readonly range: TimeRange;
  // The range only says where the columns open; nothing is selected yet.
  readonly unset?: boolean;
  readonly onChange: (range: TimeRange) => void;
  readonly startLabel?: string;
  readonly endLabel?: string;
  // For a part in another language than the page; without it the language of the page holds.
  readonly locale?: string;
}

export function TimeRangePicker({
  range,
  unset = false,
  onChange,
  startLabel,
  endLabel,
  locale: givenLocale,
  className,
  ...rest
}: TimeRangePickerProps) {
  const locale = useUiLocale(givenLocale);
  const text = useUiText(
    {
      ja: {
        start: "開始",
        end: "終了",
        startTime: "開始時刻",
        endTime: "終了時刻",
        comma: "、",
      },
      zh: {
        start: "开始",
        end: "结束",
        startTime: "开始时间",
        endTime: "结束时间",
        comma: "，",
      },
      "zh-Hant": {
        start: "開始",
        end: "結束",
        startTime: "開始時間",
        endTime: "結束時間",
        comma: "，",
      },
      ko: {
        start: "시작",
        end: "종료",
        startTime: "시작 시간",
        endTime: "종료 시간",
        comma: ", ",
      },
      en: {
        start: "Start",
        end: "End",
        startTime: "Start time",
        endTime: "End time",
        comma: ", ",
      },
    },
    {
      start: startLabel,
      end: endLabel,
      startTime: startLabel,
      endTime: endLabel,
    },
    locale,
  );
  const starts = startSlots(range.start).map((value) => ({
    value,
    label: formatClock(value, locale),
    spoken: formatSpokenClock(value, locale),
  }));
  const ends = endSlots(range).map((value) => {
    const duration = formatDuration(value - range.start, locale);
    return {
      value,
      label: formatClock(value, locale),
      detail: duration,
      spoken: `${formatSpokenClock(value, locale)}${text.comma}${duration}`,
    };
  });
  return (
    <div
      lang={givenLocale}
      {...rest}
      className={classes("ui-time-range ui-chrome", className)}
      data-long-units={!hasOwnWords(locale) || undefined}
    >
      <TimeColumn
        name={text.start}
        label={text.startTime}
        className="ui-time-column--start"
        slots={starts}
        selected={unset ? undefined : range.start}
        anchor={range.start}
        onSelect={(start) => onChange(withStart(range, start))}
      />
      <TimeColumn
        name={text.end}
        label={text.endTime}
        className="ui-time-column--end"
        slots={ends}
        selected={unset ? undefined : range.end}
        anchor={range.end}
        onSelect={(end) => {
          const next = withEnd(range, end);
          if (next !== undefined) onChange(next);
        }}
      />
    </div>
  );
}

interface TimeSlotOption {
  readonly value: number;
  readonly label: string;
  readonly spoken: string;
  readonly detail?: string;
}

interface TimeColumnProps {
  readonly name: string;
  readonly label: string;
  readonly className: string;
  readonly slots: readonly TimeSlotOption[];
  readonly selected: number | undefined;
  readonly anchor: number;
  readonly onSelect: (value: number) => void;
}

function TimeColumn({
  name,
  label,
  className,
  slots,
  selected,
  anchor,
  onSelect,
}: TimeColumnProps) {
  const viewport = useRef<HTMLDivElement>(null);
  const revealed = useRef(false);
  const anchorIndex = Math.max(
    0,
    slots.findIndex((slot) => slot.value === anchor),
  );
  const [active, setActive] = useState(anchorIndex);
  const [received, setReceived] = useState(anchor);
  if (anchor !== received) {
    setReceived(anchor);
    setActive(anchorIndex);
  }
  const focusIndex = Math.min(active, slots.length - 1);

  useLayoutEffect(() => {
    const view = viewport.current;
    const option = optionAt(view, anchorIndex);
    if (view === null || option === null) return;
    reveal(view, option, revealed.current ? "nearest" : "center");
    revealed.current = true;
  }, [anchorIndex]);

  const keyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const slot = slots[focusIndex];
    if ((event.key === "Enter" || event.key === " ") && slot !== undefined) {
      event.preventDefault();
      onSelect(slot.value);
      return;
    }
    const next = movedIndex(event.key, focusIndex, slots.length);
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    const view = viewport.current;
    const option = optionAt(view, next);
    if (view === null || option === null) return;
    option.focus({ preventScroll: true });
    reveal(view, option, "nearest");
  };

  return (
    <div className={classes("ui-time-column", className)}>
      <span className="ui-time-column__name" aria-hidden>
        {name}
      </span>
      <ScrollArea
        className="ui-time-column__scroll"
        viewportRef={viewport}
        viewportClassName="ui-time-column__list"
        viewportProps={{
          role: "listbox",
          "aria-label": label,
          onKeyDown: keyDown,
        }}
      >
        {slots.map((slot, index) => (
          <div
            key={slot.value}
            role="option"
            data-index={index}
            aria-label={slot.spoken}
            aria-selected={slot.value === selected}
            tabIndex={index === focusIndex ? 0 : -1}
            className="ui-time-column__slot ui-hover-fade ui-tabular ui-touch"
            onClick={() => {
              setActive(index);
              onSelect(slot.value);
            }}
            onFocus={() => setActive(index)}
          >
            <span>{slot.label}</span>
            {slot.detail !== undefined && (
              <span className="ui-time-column__detail">{slot.detail}</span>
            )}
          </div>
        ))}
      </ScrollArea>
    </div>
  );
}

function optionAt(view: HTMLElement | null, index: number) {
  return view?.querySelector<HTMLElement>(`[data-index="${index}"]`) ?? null;
}

function reveal(
  view: HTMLElement,
  option: HTMLElement,
  mode: "center" | "nearest",
): void {
  const top = option.offsetTop;
  const bottom = top + option.offsetHeight;
  if (mode === "center") {
    view.scrollTop = top - (view.clientHeight - option.offsetHeight) / 2;
    return;
  }
  if (top < view.scrollTop) view.scrollTop = top;
  else if (bottom > view.scrollTop + view.clientHeight)
    view.scrollTop = bottom - view.clientHeight;
}
