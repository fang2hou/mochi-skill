# sub-agent

Another agent that was given a part of the work: its task, its own steps and its report.

Not for: the agent's own steps (`run-steps`).

```sh
bunx shadcn@latest add fang2hou/mochi-skill/sub-agent
```

Files: `sub-agent.tsx`, `sub-agent.css`. Comes with: `part`, `run-line`, `run-state`, `run-steps`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `SubAgent`: `name: string`, `text: string`, `state: RunState`, `steps?: readonly RunStep[]`, `result?: ReactNode`, `resultLabel?: string`, `since?: number`, `tookMs?: number`, `open?: boolean`, `defaultOpen?: boolean`, `onOpenChange?: (open: boolean) => void`; plus the props of `<div>`
  - `name`: What it is called by its task: 経費の確認担当.
  - `text`: What it was asked to do, in one sentence.
  - `result`: What it reported back.
  - `open`: Open while it works and closed to one line once it is done, unless the user or this says otherwise.

## Types

- `RunState`: `Exclude<RunStepState, "waiting">`
- `RunStep`: `{ id: string; state: RunStepState; text: string; detail?: ReactNode; tookMs?: number }`

## Sample

```tsx
import { SubAgent } from "./sub-agent";

<SubAgent
  defaultOpen
  name={first.name}
  text={first.text}
  state="done"
  steps={stepsAt(first, first.steps.length)}
  result={first.result}
  tookMs={8700}
/>;
```
