# day-label

A date in words with its weekday.

```sh
bunx shadcn@latest add fang2hou/mochi-skill/day-label
```

Files: `day-label.tsx`, `day-label.css`. Comes with: `calendar-days`, `part`, `time-format`, `ui-text`.

## Components

- `DayLabel`: `at: number`, `size?: "regular" | "small"`, `year?: boolean`; plus the props of `<time>`
- `WeekdayBadge`: `weekday: number`, `size?: "regular" | "small"`; plus the props of `<span>`
  - `weekday`: 0 is Sunday, as in `Date.getDay()`.

## Sample

```tsx
import { DayLabel } from "./day-label";

<DayLabel at={at(11, 7, 10)} />;
```
