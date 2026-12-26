# time-range-picker

A start and an end within a day.

```sh
bunx shadcn@latest add fang2hou/mochi/time-range-picker
```

Files: `time-range-picker.tsx`, `time-range-picker.css`. Comes with: `locale`, `part`, `scroll-area`, `time-format`, `time-slots`, `ui-text`.

## Components

- `TimeRangePicker`: `range: TimeRange`, `unset?: boolean`, `onChange: (range: TimeRange) => void`, `startLabel?: string`, `endLabel?: string`, `locale?: string`; plus the props of `<div>`
  - `unset`: The range only says where the columns open; nothing is selected yet.
  - `locale`: For a part in another language than the page; without it the language of the page holds.

## Types

- `TimeRange`: `{ start: number; end: number }`

## Sample

```tsx
import { TimeRangePicker } from "./time-range-picker";

<TimeRangePicker range={range} onChange={setRange} style={{ height: 280 }} />;
```
