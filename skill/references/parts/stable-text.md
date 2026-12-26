# stable-text

A text that changes in place among a known few, at the width of the longest. Its letters pass as in `changing-text`.

Not for: a free text or a figure (`changing-text`).

```sh
npx shadcn@latest add fang2hou/mochi/stable-text
```

Files: `stable-text.tsx`, `stable-text.css`. Comes with: `changing-text`, `part`.

## Components

- `StableText`: `current: string`, `variants: readonly string[]`, `align?: "start" | "center" | "end"`, `carried?: ChangingTextProps["carried"]`; plus the props of `<span>`

## Types

- `ChangingTextProps`: `{ text: string; carried?: RefObject<SeenText | null> }`

## Sample

```tsx
import { StableText } from "./stable-text";

<StableText
  current={running ? "Pause" : "Resume recording"}
  variants={["Pause", "Resume recording"]}
  align="center"
/>;
```
