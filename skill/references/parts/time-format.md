# time-format

Clock times, durations and dates in any locale.

```sh
bunx shadcn@latest add fang2hou/mochi-skill/time-format
```

Files: `time-format.ts`. Comes with: `locale`.

Also exports: `formatDigits(value: number, locale: string, width = 1): string`, `weekdayName(weekday: number, locale: string): string`, `weekdayLetters(locale: string): number`, `formatClock(epochMs: number, locale = "en"): string`, `formatSpokenClock(epochMs: number, locale = "ja"): string`, `formatElapsed(ms: number, locale = "en"): string`, `formatMinutes(ms: number, locale = "ja"): string`, `formatDuration(ms: number, locale = "ja"): string`, `formatSeconds(ms: number, locale = "ja"): string`, `formatDate( epochMs: number, locale = "ja", { year = false, month = "short", weekday = false }: DateFormatOptions = {}, ): string`, `formatMonth( year: number, month: number, locale = "ja", ): string`.
