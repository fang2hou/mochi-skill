# segmented-control

One of 2 to 4 short options, all in sight: a view, a mode, a period.

Not for: whole panels of content (`tabs`), several at once (`toggle-group`).

```sh
npx shadcn@latest add fang2hou/mochi/segmented-control
```

Files: `segmented-control.tsx`. Comes with: `icon`, `segment-room`, `segmented`, `selection-thumb`, `skeleton`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`.

## Components

- `SegmentedControl`: `label: string`, `options: readonly SegmentedOption<Value>[]`, `value: Value | undefined`, `onValueChange: (value: Value) => void`, `size?: SegmentedSize`, `fill?: boolean`, `iconOnly?: boolean`, `disabled?: boolean`, `className?: string`, `style?: CSSProperties`
  - `fill`: Takes the whole width instead of what the labels need.

## Types

- `SegmentedOption`: `{ value: Value; label: string; icon?: LucideIcon; count?: number | "loading"; disabled?: boolean }`
- `SegmentedSize`: `"large" | "regular" | "compact"`

## Sample

```tsx
import { SegmentedControl } from "./segmented-control";

<SegmentedControl
  disabled
  label="Period"
  options={[
    { value: "day", label: "Day" },
    { value: "week", label: "Week" },
    { value: "month", label: "Month" },
  ]}
  value="week"
  onValueChange={() => undefined}
/>;
```
