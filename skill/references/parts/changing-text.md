# changing-text

A short text, a figure, a title or a command that changes in its place: the letters both have stay as they are, the others pass each other, and what follows glides along.

Not for: a label among a known few that must keep its width (`stable-text`), larger content (`exchange`), text that is being written, a clock that ticks (`elapsed-time`).

```sh
bunx shadcn@latest add fang2hou/mochi/changing-text
```

Files: `changing-text.tsx`, `changing-text.css`. Comes with: `letter-passage`, `part`.

## Components

- `ChangingText`: `text: string`; plus the props of `<span>` and `render`

## Sample

```tsx
import { ChangingText } from "./changing-text";

<ChangingText
  text={(count) => `$${(count * 24).toLocaleString("en")}`(count)}
/>;
```
