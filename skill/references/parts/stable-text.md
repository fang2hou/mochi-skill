# stable-text

A text that changes in place among a known few, at the width of the longest.

Not for: a free text; a changing number takes the class `ui-tabular`.

```sh
bunx shadcn@latest add fang2hou/mochi-skill/stable-text
```

Files: `stable-text.tsx`, `stable-text.css`. Comes with: `part`.

## Components

- `StableText`: `current: string`, `variants: readonly string[]`, `align?: "start" | "center" | "end"`; plus the props of `<span>`

## Sample

```tsx
import { StableText } from "./stable-text";

<StableText
  current={running ? "Pause" : "Resume recording"}
  variants={["Pause", "Resume recording"]}
  align="center"
/>;
```
