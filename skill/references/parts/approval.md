# approval

The agent asks before it acts, in the flow of the conversation; the answer stays where the buttons were. A field takes what should be done instead (`withoutWords` leaves it out).

Not for: a question about the user's own press (`alert-dialog`).

```sh
bunx shadcn@latest add fang2hou/mochi/approval
```

Files: `approval.tsx`, `approval.css`. Comes with: `announcement`, `button`, `composer-keys`, `exchange`, `facts`, `feedback`, `icon`, `part`, `textarea`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `Approval`: `request: string`, `facts?: readonly (readonly [name: string, value: ReactNode])[]`, `children?: ReactNode`, `decision?: Decision`, `onDecide?: (decision: Decision, words?: string) => void`, `words?: string`, `withoutWords?: boolean`, `offersAlways?: boolean`, `decidedBy?: readonly ReactNode[]`, `allowLabel?: string`, `alwaysLabel?: string`, `refuseLabel?: string`, `insteadLabel?: string`, `insteadPlaceholder?: string`, `allowedText?: string`, `alwaysText?: string`, `refusedText?: string`; plus the props of `<section>`
  - `request`: What the agent wants to do, in one sentence.
  - `facts`: What one has to know to decide: to whom, how many, when.
  - `children`: Below the facts, such as a command (`CodeCommand`) or the text of a mail.
  - `decision`: Without it the part remembers the answer itself.
  - `onDecide`: `words` is what the user wrote in the field, with a refusal or with a yes. Give it to the agent with the answer.
  - `words`: What was said with it, where `decision` comes from outside.
  - `withoutWords`: Leaves out the field for the user's own words, where only a yes or a no makes sense, such as a consent.
  - `offersAlways`: Offers to stop asking about this kind of thing.
  - `decidedBy`: Beside the decision: who took it, and when.
  - `insteadLabel`: The name of the field, and another hint in it, such as an example.

## Types

- `Decision`: `"allowed" | "always" | "refused"`

## Sample

```tsx
import { Approval } from "./approval";
import { CodeCommand } from "./code-block";

<Approval
  request="To bring the sales summary up to date, I need to run this command."
  offersAlways
  insteadPlaceholder="For example, only this month"
  style={{ width: 560 }}
>
  <CodeCommand command="make sales-summary PERIOD=2026-12 REGION=all --no-print-directory" />
</Approval>;
```
