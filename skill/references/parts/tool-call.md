# tool-call

One use of a tool from input to result or error (`ToolCall`); inside a step of `run-steps`, `ToolCallDetail`.

Not for: several in a row (`run-steps`), a command (`terminal-run`).

```sh
bunx shadcn@latest add fang2hou/mochi/tool-call
```

Files: `tool-call.tsx`, `tool-call.css`. Comes with: `facts`, `part`, `run-line`, `run-state`, `shimmer-text`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `ToolCallDetail`: `waitingLabel?: string`, `input?: readonly (readonly [name: string, value: ReactNode])[]`, `output?: ReactNode`, `error?: ReactNode`, `inputLabel?: string`, `outputLabel?: string`, `errorLabel?: string`
  - `input`: What it was given: facts, or anything else such as a `CodeBlock`.
  - `error`: Why it failed, in the place of the output.
- `ToolCall`: `state: RunState`, `text: string`, `icon?: LucideIcon`, `since?: number`, `tookMs?: number`, `open?: boolean`, `defaultOpen?: boolean`, `onOpenChange?: (open: boolean) => void`, `input?: readonly (readonly [name: string, value: ReactNode])[]`, `output?: ReactNode`, `error?: ReactNode`, `inputLabel?: string`, `outputLabel?: string`, `errorLabel?: string`; plus the props of `<div>`
  - `text`: One sentence: what it looks up or changes.
  - `open`: Open while it works and closed to one line once it is done, unless the user or this says otherwise.
  - `input`: What it was given: facts, or anything else such as a `CodeBlock`.
  - `error`: Why it failed, in the place of the output.

## Types

- `RunState`: `Exclude<RunStepState, "waiting">`

## Sample

```tsx
import { BookUser } from "lucide-react";
import { ToolCall } from "./tool-call";

<ToolCall
  icon={BookUser}
  state="done"
  text="Looked up the contact in the customer records"
  tookMs={1400}
  input={[
    ["Company", "Harbour Works"],
    ["Department", "Purchasing"],
  ]}
  output="Your contact in purchasing is Helen Marsh. She is easiest to reach by phone after ten."
  style={{ width: 560 }}
/>;
```
