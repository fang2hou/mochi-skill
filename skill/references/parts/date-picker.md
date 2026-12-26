# date-picker

A date in a form.

```sh
bunx shadcn@latest add fang2hou/mochi/date-picker
```

Files: `date-picker.tsx`, `date-picker.css`. Comes with: `calendar`, `calendar-days`, `icon`, `locale`, `part`, `popover`, `time-format`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `DatePicker`: `label: string`, `value: string`, `onChange: (value: string) => void`, `min?: string`, `max?: string`, `clearable?: boolean`, `weekStart?: Weekday`, `locale?: string`, `placeholder?: string`; plus the props of `<button>`
  - `value`: Dates are written "2026-12-07"; an empty string is no date.
  - `locale`: For a part in another language than the page; without it the language of the page holds.

## Types

- `Weekday`: `0 | 1 | 2 | 3 | 4 | 5 | 6`

## Sample

```tsx
import { DatePicker } from "./date-picker";

<DatePicker
  label="Due date"
  value={date}
  onChange={setDate}
  style={{ width: 200 }}
/>;
```
