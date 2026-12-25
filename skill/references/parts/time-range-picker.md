# time-range-picker

A start and an end within a day.

```sh
bunx shadcn@latest add fang2hou/mochi-skill/time-range-picker
```

Files: `time-range-picker.tsx`, `time-range-picker.css`. Comes with: `part`, `scroll-area`, `time-format`, `time-slots`, `ui-text`.

## Components

- `TimeRangePicker`: `range: TimeRange`, `unset?: boolean`, `onChange: (range: TimeRange) => void`, `startLabel?: string`, `endLabel?: string`; plus the props of `<div>`
  - `unset`: The range only says where the columns open; nothing is selected yet.

## Types

- `TimeRange`: `{ start: number; end: number }`

## Sample

```tsx
import { TimeRangePicker } from "./time-range-picker";

<TimeRangePicker range={range} onChange={setRange} lang={language} />;
```
