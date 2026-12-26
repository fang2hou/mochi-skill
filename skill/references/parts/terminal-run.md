# terminal-run

A command an agent runs, with its output as it comes in (`TerminalRun`); inside a step of `run-steps`, `TerminalOutput`.

Not for: a command the user is to copy (`code-block`).

```sh
bunx shadcn@latest add fang2hou/mochi/terminal-run
```

Files: `terminal-run.tsx`, `terminal-run.css`. Comes with: `code-block`, `part`, `run-line`, `run-state`, `scroll-area`, `ui-text`, `use-follow-end`. npm: `lucide-react@^1.91.0`.

## Components

- `TerminalOutput`: `command: string`, `output?: string`, `state?: RunState`, `exitCode?: number`, `maxRows?: number`
  - `output`: As plain text; what is added at the end is followed.
  - `maxRows`: Longer output scrolls inside.
- `TerminalRun`: `state: RunState`, `text?: string`, `since?: number`, `tookMs?: number`, `open?: boolean`, `defaultOpen?: boolean`, `onOpenChange?: (open: boolean) => void`, `command: string`, `output?: string`, `state?: RunState`, `exitCode?: number`, `maxRows?: number`; plus the props of `<div>`
  - `text`: What the command is for, in one sentence.
  - `open`: Open while it works and closed to one line once it is done, unless the user or this says otherwise.
  - `output`: As plain text; what is added at the end is followed.
  - `maxRows`: Longer output scrolls inside.

## Types

- `RunState`: `Exclude<RunStepState, "waiting">`

## Sample

```tsx
import { TerminalRun } from "./terminal-run";

<TerminalRun
  command="ledger verify --period 2026-12"
  output={`Comparing 214 entries with 212 receipts

  row  88   entry 12,400   receipt  1,240
  row 131   entry  8,900   receipt missing
  row 132   entry  8,900   receipt missing

3 entries differ`}
  state="failed"
  text="The imported amounts do not match the receipts"
  tookMs={1800}
  exitCode={1}
  style={{ width: 560 }}
/>;
```
