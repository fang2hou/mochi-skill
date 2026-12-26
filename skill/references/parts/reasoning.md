# reasoning

What an agent thinks: open while the words come, one line afterwards.

Not for: the answer itself (`message`), work in steps (`run-steps`).

```sh
bunx shadcn@latest add fang2hou/mochi/reasoning
```

Files: `reasoning.tsx`, `reasoning.css`. Comes with: `part`, `run-line`, `scroll-area`, `ui-text`, `use-follow-end`. npm: `lucide-react@^1.91.0`.

## Components

- `Reasoning`: `thinking?: boolean`, `since?: number`, `tookMs?: number`, `thinkingLabel?: string`, `doneLabel?: string`, `children?: ReactNode`, `open?: boolean`, `defaultOpen?: boolean`, `onOpenChange?: (open: boolean) => void`; plus the props of `<div>`
  - `thinking`: It still thinks: open while the words come, one line afterwards.
  - `children`: Its thoughts, as text or as what your renderer makes of them. Until there are any, the line stands alone.
  - `open`: Open while it works and closed to one line once it is done, unless the user or this says otherwise.

## Sample

```tsx
import { Reasoning } from "./reasoning";

<Reasoning tookMs={11_800} style={{ width: 560 }}>
  {
    "They want a room for eight people on Tuesday or Wednesday afternoon next week.\n\nOn Tuesday the large room is taken by the sales training until three. The second room is free, but it only seats six.\n\nOn Wednesday the large room is free from one to five. James is out with a customer until two, though.\n\nSo from half past two on Wednesday everyone can be there, and half an hour should be enough for the way back.\n\nI’ll add Thursday morning as a second choice, just in case."
  }
</Reasoning>;
```
