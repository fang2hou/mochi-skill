# suggestion

Short prompts that one press sends, at the start of a conversation or after an answer.

Not for: filters (`toggle-group`), commands (`menu`), a choice the agent waits for (`approval`).

```sh
bunx shadcn@latest add fang2hou/mochi-skill/suggestion
```

Files: `suggestion.tsx`, `suggestion.css`. Comes with: `button`, `icon`, `part`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `SuggestionList`: `onSend?: (prompt: string) => void`, `disabled?: boolean`, `layout?: "wrap" | "grid"`, `label?: string`; plus the props of `<ul>`
  - `onSend`: One press sends the words; the same function as `onSend` of the `Composer`.
  - `disabled`: While the agent works.
  - `layout`: Equal columns for the start of a conversation, or one after the other below an answer.
- `Suggestion`: `icon?: LucideIcon`, `prompt?: string`, `children: string`, `className?: string`; plus the props of Base UI `Button`
  - `prompt`: What is sent when it is more than what the button says.

## Sample

```tsx
import { Suggestion, SuggestionList } from "./suggestion";

<SuggestionList disabled>
  <Suggestion>What if I miss the deadline?</Suggestion>
  <Suggestion>Who approves them?</Suggestion>
</SuggestionList>;
```
