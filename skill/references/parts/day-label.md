# day-label

A date in words with its weekday.

```sh
bunx shadcn@latest add fang2hou/mochi-skill/day-label
```

Files: `day-label.tsx`, `day-label.css`. Comes with: `calendar-days`, `part`, `time-format`, `ui-text`.

## Components

- `DayLabel`: `at: number`, `size?: "regular" | "small"`, `year?: boolean`, `locale?: string`; plus the props of `<time>`
  - `locale`: For a part in another language than the page; without it the language of the page holds.
- `WeekdayBadge`: `weekday: number`, `size?: "regular" | "small"`, `locale?: string`; plus the props of `<span>`
  - `weekday`: 0 is Sunday, as in `Date.getDay()`.
  - `locale`: For a part in another language than the page; without it the language of the page holds.

## Sample

```tsx
import { DayLabel } from "./day-label";

<DayLabel at={at(11, 7, 10)} />;
```
