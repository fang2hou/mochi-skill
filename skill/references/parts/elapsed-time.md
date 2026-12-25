# elapsed-time

A running clock since a moment.

```sh
bunx shadcn@latest add fang2hou/mochi-skill/elapsed-time
```

Files: `elapsed-time.tsx`. Comes with: `part`, `time-format`, `ui-text`.

## Components

- `ElapsedTime`: `since: number`, `until?: number`, `locale?: string`; plus the props of `<span>`
  - `until`: The moment the time stands still, such as a pause; without it the label ticks.
  - `locale`: For a part in another language than the page; without it the language of the page holds.

## Sample

```tsx
import { ElapsedTime } from "./elapsed-time";

<ElapsedTime since={opened - 75 * minuteMs} />;
```
