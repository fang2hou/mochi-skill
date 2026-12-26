// A CSS time in milliseconds. A minifier writes 150ms as .15s.
export const timeInMs = (time: string): number =>
  Math.round(Number.parseFloat(time) * (time.trim().endsWith("ms") ? 1 : 1000));
