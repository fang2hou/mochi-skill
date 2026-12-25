# calendar

A month open on the page, in any locale: names, first day of the week and days off follow `<html lang>`, `UiTextProvider` or `locale`.

Not for: a date in a form (`date-picker`).

```sh
bunx shadcn@latest add fang2hou/mochi-skill/calendar
```

Files: `calendar.tsx`, `calendar.css`. Comes with: `button`, `calendar-days`, `icon`, `part`, `press`, `time-format`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `Calendar`: `value: string`, `onChange: (value: string) => void`, `min?: string`, `max?: string`, `clearable?: boolean`, `weekStart?: Weekday`, `locale?: string`, `dayRef?: Ref<HTMLButtonElement>`, `previousLabel?: string`, `nextLabel?: string`, `todayLabel?: string`, `clearLabel?: string`; plus the props of `<div>`
  - `value`: Dates are written "2026-12-07"; an empty string is no date.
  - `locale`: For a part in another language than the page; without it the language of the page holds.
  - `dayRef`: The one day the Tab key reaches, for whoever opens the calendar and moves the focus into it.

## Types

- `Weekday`: `0 | 1 | 2 | 3 | 4 | 5 | 6`

## Sample

```tsx
import { Calendar } from "./calendar";

<Calendar value={value} onChange={setValue} />;
```
