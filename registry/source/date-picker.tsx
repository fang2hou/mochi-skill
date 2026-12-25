import { Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import { type KeyboardEvent, useRef, useState } from "react";
import { Button, IconButton } from "./button.tsx";
import { FloatingPanel } from "./floating-panel.tsx";
import { Icon } from "./icon.tsx";

export interface Month {
  readonly year: number;
  readonly month: number;
}

const weekdays = ["日", "月", "火", "水", "木", "金", "土"] as const;
const dayStep: Readonly<Record<string, number>> = {
  ArrowLeft: -1,
  ArrowRight: 1,
  ArrowUp: -7,
  ArrowDown: 7,
};
const isoPattern = /^(\d{4})-(\d{2})-(\d{2})$/;

export function isoDate(year: number, month: number, day: number): string {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function parseIso(
  value: string,
): { year: number; month: number; day: number } | undefined {
  const match = isoPattern.exec(value);
  if (match === null) return undefined;
  return {
    year: Number(match[1]),
    month: Number(match[2]) - 1,
    day: Number(match[3]),
  };
}

function today(): { year: number; month: number; day: number } {
  const now = new Date();
  return { year: now.getFullYear(), month: now.getMonth(), day: now.getDate() };
}

export function shiftMonth({ year, month }: Month, delta: number): Month {
  const shifted = new Date(year, month + delta, 1);
  return { year: shifted.getFullYear(), month: shifted.getMonth() };
}

function dayLabel(year: number, month: number, day: number): string {
  return `${year}年${month + 1}月${day}日`;
}

interface DatePickerProps {
  readonly label: string;
  readonly value: string;
  readonly onChange: (value: string) => void;
}

export function DatePicker({ label, value, onChange }: DatePickerProps) {
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState<Month>(() => parseIso(value) ?? today());
  const trigger = useRef<HTMLButtonElement>(null);
  const selected = parseIso(value);

  const toggle = () => {
    if (!open) setShown(selected ?? today());
    setOpen(!open);
  };

  const pick = (iso: string) => {
    onChange(iso);
    setOpen(false);
    trigger.current?.focus();
  };

  return (
    <>
      <button
        ref={trigger}
        type="button"
        className="select-trigger date-trigger hover-fade surface"
        aria-label={label}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={toggle}
      >
        <span
          className={
            selected === undefined
              ? "select-trigger__value select-trigger__placeholder"
              : "select-trigger__value tabular"
          }
        >
          {selected === undefined
            ? "日付を選択"
            : dayLabel(selected.year, selected.month, selected.day)}
        </span>
        <Icon icon={Calendar} />
      </button>
      <FloatingPanel
        open={open}
        anchor={trigger}
        onClose={() => setOpen(false)}
        role="dialog"
        label={`${label}のカレンダー`}
        className="calendar"
      >
        <CalendarMonth
          shown={shown}
          selected={selected}
          onShift={(delta) => setShown(shiftMonth(shown, delta))}
          onPick={pick}
          onClear={() => pick("")}
        />
      </FloatingPanel>
    </>
  );
}

export interface CalendarMonthProps {
  readonly shown: Month;
  readonly selected: { year: number; month: number; day: number } | undefined;
  readonly onShift: (delta: number) => void;
  readonly onPick: (iso: string) => void;
  readonly onClear: () => void;
}

export function CalendarMonth({
  shown,
  selected,
  onShift,
  onPick,
  onClear,
}: CalendarMonthProps) {
  const { year, month } = shown;
  const leading = new Date(year, month, 1).getDay();
  const days = new Date(year, month + 1, 0).getDate();
  const now = today();
  const isSelected = (day: number) =>
    selected?.year === year && selected.month === month && selected.day === day;
  const isToday = (day: number) =>
    now.year === year && now.month === month && now.day === day;
  const grid = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<
    { month: Month; day: number } | undefined
  >(undefined);
  const restingDay =
    selected?.year === year && selected.month === month
      ? selected.day
      : now.year === year && now.month === month
        ? now.day
        : 1;
  const focusDay =
    active !== undefined &&
    active.month.year === year &&
    active.month.month === month
      ? active.day
      : restingDay;

  const moveFocus = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = dayStep[event.key];
    if (step === undefined) return;
    event.preventDefault();
    const next = Math.min(days, Math.max(1, focusDay + step));
    setActive({ month: shown, day: next });
    grid.current?.querySelector<HTMLElement>(`[data-day="${next}"]`)?.focus();
  };

  return (
    <>
      <div className="calendar__head">
        <IconButton
          label="前の月"
          size="compact"
          tone="plain"
          onClick={() => onShift(-1)}
        >
          <Icon icon={ChevronLeft} />
        </IconButton>
        <strong className="calendar__title tabular" aria-live="polite">
          {year}年{month + 1}月
        </strong>
        <IconButton
          label="次の月"
          size="compact"
          tone="plain"
          tooltipAlign="end"
          onClick={() => onShift(1)}
        >
          <Icon icon={ChevronRight} />
        </IconButton>
      </div>
      <div ref={grid} className="calendar__grid" onKeyDown={moveFocus}>
        {weekdays.map((weekday) => (
          <span
            key={weekday}
            className="calendar__weekday"
            data-sunday={weekday === "日" || undefined}
            aria-hidden
          >
            {weekday}
          </span>
        ))}
        {Array.from({ length: leading }, (_, index) => (
          <span key={`blank-${index}`} aria-hidden />
        ))}
        {Array.from({ length: days }, (_, index) => {
          const day = index + 1;
          return (
            <button
              key={day}
              type="button"
              className="calendar__day hover-fade tabular"
              aria-label={dayLabel(year, month, day)}
              aria-pressed={isSelected(day)}
              tabIndex={day === focusDay ? 0 : -1}
              data-day={day}
              data-today={isToday(day) || undefined}
              data-sunday={(leading + index) % 7 === 0 || undefined}
              onClick={() => onPick(isoDate(year, month, day))}
              onFocus={() => setActive({ month: shown, day })}
            >
              {day}
            </button>
          );
        })}
      </div>
      <div className="calendar__foot">
        <Button
          tone="plain"
          size="compact"
          onClick={() => onPick(isoDate(now.year, now.month, now.day))}
        >
          今日
        </Button>
        <Button tone="plain" size="compact" onClick={onClear}>
          クリア
        </Button>
      </div>
    </>
  );
}
