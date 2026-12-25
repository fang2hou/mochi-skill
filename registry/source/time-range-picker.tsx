import { type KeyboardEvent, useLayoutEffect, useRef, useState } from "react";
import { ScrollArea } from "./scroll-area.tsx";
import {
  clockLabel,
  durationLabel,
  endSlots,
  movedIndex,
  spokenClock,
  startSlots,
  type TimeRange,
  withEnd,
  withStart,
} from "./time-slots.ts";

interface TimeRangePickerProps {
  readonly range: TimeRange;
  readonly unset?: boolean;
  readonly onChange: (range: TimeRange) => void;
}

export function TimeRangePicker({
  range,
  unset = false,
  onChange,
}: TimeRangePickerProps) {
  const starts = startSlots(range.start).map((value) => ({
    value,
    label: clockLabel(value),
    spoken: spokenClock(value),
  }));
  const ends = endSlots(range).map((value) => {
    const duration = durationLabel(value - range.start);
    return {
      value,
      label: clockLabel(value),
      detail: duration,
      spoken: `${spokenClock(value)}、${duration}`,
    };
  });
  return (
    <div className="time-range">
      <TimeColumn
        name="開始"
        label="開始時刻"
        className="time-column--start"
        slots={starts}
        selected={unset ? undefined : range.start}
        anchor={range.start}
        onSelect={(start) => onChange(withStart(range, start))}
      />
      <TimeColumn
        name="終了"
        label="終了時刻"
        className="time-column--end"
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
    const option = view?.querySelector<HTMLElement>(
      `[data-index="${anchorIndex}"]`,
    );
    if (
      view === null ||
      view === undefined ||
      option === null ||
      option === undefined
    )
      return;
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
    const option = view?.querySelector<HTMLElement>(`[data-index="${next}"]`);
    if (
      view === null ||
      view === undefined ||
      option === null ||
      option === undefined
    )
      return;
    option.focus({ preventScroll: true });
    reveal(view, option, "nearest");
  };

  return (
    <div className={`time-column ${className}`}>
      <span className="time-column__name" aria-hidden>
        {name}
      </span>
      <ScrollArea
        className="time-column__scroll"
        viewportRef={viewport}
        viewportClassName="time-column__list"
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
            className="time-column__slot hover-fade tabular"
            onClick={() => {
              setActive(index);
              onSelect(slot.value);
            }}
            onFocus={() => setActive(index)}
          >
            <span className="time-column__time">{slot.label}</span>
            {slot.detail !== undefined && (
              <span className="time-column__detail">{slot.detail}</span>
            )}
          </div>
        ))}
      </ScrollArea>
    </div>
  );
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
