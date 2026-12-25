# checkpoint

A point between two turns of a conversation one can return to.

Not for: the days of a list (`day-label`).

```sh
bunx shadcn@latest add fang2hou/mochi-skill/checkpoint
```

Files: `checkpoint.tsx`, `checkpoint.css`. Comes with: `button`, `facts`, `marker`, `part`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `Checkpoint`: `name: string`, `at?: ReactNode`, `onReturn?: () => void`, `returnLabel?: string`; plus the props of `<div>`
  - `name`: What was done up to here, in a few words.
  - `onReturn`: Takes the conversation back to this point. Do it at once and offer the undo in a `toast`.

## Sample

```tsx
import { Checkpoint } from "./checkpoint";

<Checkpoint
  name="Before the table was split by department"
  at="14:32"
  onReturn={returned ? undefined : goBack}
/>;
```
