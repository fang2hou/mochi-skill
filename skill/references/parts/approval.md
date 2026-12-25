# approval

The agent asks before it acts, in the flow of the conversation; the answer stays where the buttons were. A refusal takes a line on what should be done instead.

Not for: a question about the user's own press (`alert-dialog`).

```sh
bunx shadcn@latest add fang2hou/mochi-skill/approval
```

Files: `approval.tsx`, `approval.css`. Comes with: `announcement`, `button`, `composer-keys`, `facts`, `feedback`, `icon`, `is-composing`, `part`, `textarea`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `Approval`: `request: string`, `facts?: readonly (readonly [name: string, value: ReactNode])[]`, `children?: ReactNode`, `decision?: Decision`, `onDecide?: (decision: Decision, words?: string) => void`, `words?: string`, `offersAlways?: boolean`, `decidedBy?: readonly ReactNode[]`, `allowLabel?: string`, `alwaysLabel?: string`, `refuseLabel?: string`, `insteadLabel?: string`, `insteadPlaceholder?: string`, `allowedText?: string`, `alwaysText?: string`, `refusedText?: string`; plus the props of `<section>`
  - `request`: What the agent wants to do, in one sentence.
  - `facts`: What one has to know to decide: to whom, how many, when.
  - `children`: Below the facts, such as a command (`CodeCommand`) or the text of a mail.
  - `decision`: Without it the part remembers the answer itself.
  - `onDecide`: `words` is what the user wrote beside a refusal: what should be done instead. Give it to the agent as the answer.
  - `words`: What was said with the refusal, where `decision` comes from outside.
  - `offersAlways`: Offers to stop asking about this kind of thing.
  - `decidedBy`: Beside the decision: who took it, and when.
  - `insteadLabel`: The name of the line that a refusal opens, and an example in it.

## Types

- `Decision`: `"allowed" | "always" | "refused"`

## Sample

```tsx
import { Approval } from "./approval";

<Approval
  request="I’d like to move next week’s team meeting from Tuesday at 10:00 to Thursday at 14:00."
  facts={[["Guests", "Emma Clark, James Reed and four others"]]}
  decision="allowed"
  decidedBy={["Emma Clark", "14:32"]}
/>;
```
