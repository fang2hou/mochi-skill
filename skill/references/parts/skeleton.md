# skeleton

Loading: one bar in the place of one word, picture or button on its way, at its final size.

Not for: a whole text, list, table, card or chart (`skeleton-shape`), a press being worked on (`feedback`).

```sh
bunx shadcn@latest add fang2hou/mochi/skeleton
```

Files: `skeleton.tsx`, `skeleton.css`. Comes with: `part`.

## Components

- `Skeleton`: `width?: number | string`, `height?: number`, `line?: number`, `radius?: "text" | "tag" | "button" | "full"`; plus the props of `<span>`
  - `width`: A number is pixels; a string is any CSS length.
  - `line`: The line box the bar stands in for, so a skeleton line is exactly as tall as the text it replaces.

Also exports: `useSettling()`, `replacesSkeleton`.

## Sample

```tsx
import { Skeleton } from "./skeleton";

<Skeleton width={180} height={12} line={22} />;
```
