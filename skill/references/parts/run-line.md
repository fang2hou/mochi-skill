# run-line

The one shape of everything an agent does: icon, sentence, time and what lies behind it. `run-steps`, `reasoning`, `tool-call`, `terminal-run` and `sub-agent` are built on it.

```sh
npx shadcn@latest add fang2hou/mochi/run-line
```

Files: `run-line.tsx`, `run-line.css`. Comes with: `announcement`, `changing-text`, `collapsible`, `exchange`, `feedback`, `icon`, `letter-passage`, `part`, `press`, `run-state`, `spinner`, `stable-text`, `time-format`, `ui-text`, `use-now`. npm: `lucide-react@^1.91.0`.

## Components

- `RunIcon`: `state: RunStepState`, `icon?: LucideIcon`
  - `icon`: Stands in the place of the check, for a line whose kind matters more than its end.
- `RunLine`: `text: string`, `lead?: string`, `variants?: readonly string[]`, `strong?: boolean`, `since?: number`, `tookMs?: number`, `detail?: ReactNode`, `open?: boolean`, `onOpenChange?: (open: boolean) => void`, `state: RunStepState`, `icon?: LucideIcon`; plus the props of `<div>`
  - `text`: One sentence: what it does, or did.
  - `lead`: Before the sentence: who does it.
  - `variants`: The other forms the sentence takes, so the time after it does not move.
  - `strong`: Leads the lines under it.
  - `since`: When it began; the clock runs from here until `tookMs` is known.
  - `detail`: Opens under the line.
  - `icon`: Stands in the place of the check, for a line whose kind matters more than its end.

Also exports: `useRunOpen( state: RunState, { open, defaultOpen, onOpenChange }: RunOpenProps, whileRunning = true, ): readonly [open: boolean, setOpen: (open: boolean) => void]`, `useRunAnnouncement( state: RunStepState, said: string | undefined, ): ReactNode`.

## Types

- `RunStepState`: `"waiting" | "running" | "done" | "failed"`
