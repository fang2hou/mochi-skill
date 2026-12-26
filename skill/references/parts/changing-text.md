# changing-text

A short text, a figure, a title or a command that changes in its place: the letters both have stay as they are, the others pass each other, and what follows glides along.

Not for: a label among a known few that must keep its width (`stable-text`), larger content (`exchange`), text that is being written, a clock that ticks (`elapsed-time`).

```sh
npx shadcn@latest add fang2hou/mochi/changing-text
```

Files: `changing-text.tsx`, `changing-text.css`. Comes with: `letter-passage`, `part`.

## Components

- `ChangingText`: `text: string`, `carried?: RefObject<SeenText | null>`; plus the props of `<span>` and `render`
  - `carried`: One ref for all the places a text may move between, such as a row that turns into a button: its letters go on there.

## Types

- `SeenText`: `{ cut: boolean; passage: Passage; color: string; weight: string; left: number; top: number; width: number; height: number }`

## Sample

```tsx
import { ChangingText } from "./changing-text";

<ChangingText text={replies[reply % replies.length] ?? ""} />;
```
