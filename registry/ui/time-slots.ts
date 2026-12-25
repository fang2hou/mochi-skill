export interface TimeRange {
  readonly start: number;
  readonly end: number;
}

export const slotMinutes = 15;
const dayMinutes = 24 * 60;
const longestMinutes = 12 * 60;

function midnight(epoch: number): Date {
  const date = new Date(epoch);
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function onDay(day: Date, minutes: number): number {
  return new Date(
    day.getFullYear(),
    day.getMonth(),
    day.getDate(),
    0,
    minutes,
  ).getTime();
}

function minutesIntoDay(epoch: number): number {
  const date = new Date(epoch);
  return date.getHours() * 60 + date.getMinutes();
}

function withValue(values: number[], value: number): number[] {
  return values.includes(value)
    ? values
    : [...values, value].toSorted((a, b) => a - b);
}

export function startSlots(start: number): number[] {
  const day = midnight(start);
  const grid = Array.from({ length: dayMinutes / slotMinutes }, (_, index) =>
    onDay(day, index * slotMinutes),
  );
  return withValue(grid, start);
}

export function endSlots(range: TimeRange): number[] {
  const day = midnight(range.start);
  const first =
    Math.floor(minutesIntoDay(range.start) / slotMinutes + 1) * slotMinutes;
  const last = minutesIntoDay(range.start) + longestMinutes;
  const grid: number[] = [];
  for (let minutes = first; minutes <= last; minutes += slotMinutes)
    grid.push(onDay(day, minutes));
  return withValue(
    grid.filter((value) => value > range.start),
    range.end,
  );
}

export function withStart(range: TimeRange, start: number): TimeRange {
  return { start, end: start + (range.end - range.start) };
}

export function withEnd(range: TimeRange, end: number): TimeRange | undefined {
  return end > range.start ? { start: range.start, end } : undefined;
}

const pageStep = 4;

export function movedIndex(
  key: string,
  index: number,
  length: number,
): number | undefined {
  const last = length - 1;
  switch (key) {
    case "ArrowDown":
      return Math.min(last, index + 1);
    case "ArrowUp":
      return Math.max(0, index - 1);
    case "PageDown":
      return Math.min(last, index + pageStep);
    case "PageUp":
      return Math.max(0, index - pageStep);
    case "Home":
      return 0;
    case "End":
      return last;
    default:
      return undefined;
  }
}
