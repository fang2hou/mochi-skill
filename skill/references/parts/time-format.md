# time-format

Clock times, durations and dates in the four languages.

```sh
bunx shadcn@latest add fang2hou/mochi-skill/time-format
```

Files: `time-format.ts`. Comes with: `ui-text`.

Also exports: `weekdayName(weekday: number, language: UiLanguage): string`, `formatClock(epochMs: number): string`, `formatSpokenClock( epochMs: number, language: UiLanguage = "ja", ): string`, `formatElapsed(ms: number): string`, `formatMinutes(ms: number, language: UiLanguage = "ja"): string`, `formatDuration( ms: number, language: UiLanguage = "ja", ): string`, `formatDate( epochMs: number, language: UiLanguage = "ja", { year = false, month = "short", weekday = false }: DateFormatOptions = {}, ): string`, `formatMonth( year: number, month: number, language: UiLanguage = "ja", ): string`.
