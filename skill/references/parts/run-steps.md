# run-steps

What an agent does and did, step by step; one line once it is finished.

Not for: steps the user goes through, a share that can be measured (`progress-bar`).

```sh
bunx shadcn@latest add fang2hou/mochi-skill/run-steps
```

Files: `run-steps.tsx`, `run-steps.css`. Comes with: `part`, `run-line`, `run-state`, `time-format`, `ui-text`.

## Components

- `RunStepList`: `steps: readonly RunStep[]`; plus the props of `<ol>`
- `RunSteps`: `steps: readonly RunStep[]`, `since?: number`, `tookMs?: number`, `runningLabel?: string`, `doneLabel?: string`, `failedLabel?: string`, `open?: boolean`, `defaultOpen?: boolean`, `onOpenChange?: (open: boolean) => void`; plus the props of `<div>`
  - `since`: When the work began; the clock runs from here until `tookMs` is known.
  - `open`: Open while it works and closed to one line once it is done, unless the user or this says otherwise.

## Types

- `RunStep`: `{ id: string; state: RunStepState; text: string; detail?: ReactNode; tookMs?: number }`
- `RunStepState`: `"waiting" | "running" | "done" | "failed"`

## Sample

```tsx
import { RunSteps } from "./run-steps";

<RunSteps steps={useSteps(3, 3)} tookMs={24_600} />;
```
