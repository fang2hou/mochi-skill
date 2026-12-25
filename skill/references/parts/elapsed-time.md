# elapsed-time

A running clock since a moment.

```sh
bunx shadcn@latest add fang2hou/mochi-skill/elapsed-time
```

Files: `elapsed-time.tsx`. Comes with: `part`, `time-format`.

## Components

- `ElapsedTime`: `since: number`, `until?: number`; plus the props of `<span>`
  - `until`: The moment the time stands still, such as a pause; without it the label ticks.

## Sample

```tsx
import { ElapsedTime } from "./elapsed-time";

<ElapsedTime since={opened - 75 * minuteMs} />;
```
