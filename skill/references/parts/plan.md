# plan

What an agent intends to do and how far it is, visible while the work goes on; also a queue or a list of tasks.

Not for: what it did, told in the conversation (`run-steps`).

```sh
bunx shadcn@latest add fang2hou/mochi/plan
```

Files: `plan.tsx`, `plan.css`. Comes with: `collapsible`, `icon`, `part`, `press`, `progress-bar`, `run-state`, `run-steps`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `Plan`: `title?: string`, `steps: readonly RunStep[]`, `open?: boolean`, `defaultOpen?: boolean`, `onOpenChange?: (open: boolean) => void`; plus the props of `<section>`
  - `steps`: In the order it will take them; the same steps as in `RunSteps`.

## Types

- `RunStep`: `{ id: string; state: RunStepState; text: string; detail?: ReactNode; tookMs?: number }`

## Sample

```tsx
import { Plan } from "./plan";

<Plan
  style={{ width: 560 }}
  steps={[
    {
      id: "check",
      state: "waiting",
      text: "Check which teams the three of them join",
    },
    {
      id: "order",
      state: "waiting",
      text: "Order laptops and door passes from the office team",
    },
    {
      id: "account",
      state: "waiting",
      text: "Set up their accounts for our systems",
    },
  ]}
/>;
```
