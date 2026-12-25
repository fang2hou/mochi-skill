# skeleton-shape

Loading: the shape of a text, rows of a list, a table, a card or a chart, as high as the real one, in a `SkeletonGroup` that is announced once. `Exchange` brings it and takes it away.

Not for: a single value (`skeleton`), a press being worked on (`feedback`), work without a shape (`spinner`).

```sh
bunx shadcn@latest add fang2hou/mochi-skill/skeleton-shape
```

Files: `skeleton-shape.tsx`, `skeleton-shape.css`. Comes with: `announcement`, `card`, `list`, `part`, `skeleton`, `table`, `ui-text`.

## Components

- `SkeletonGroup`: `label?: string`; plus the props of `<div>`
  - `label`: What a screen reader says once, when the skeleton comes.
- `SkeletonShape`: `shape: "text" | "row" | "table" | "card" | "chart"`, `count?: number`, `columns?: readonly string[]`, `height?: number`; plus the props of `<div>`
  - `count`: Lines of a text or a card, rows of a list or a table, bars of a chart.
  - `columns`: The widths of the columns of a table; "auto" shares what is left.
  - `height`: Of a chart, in pixels.

## Sample

```tsx
import { SkeletonGroup, SkeletonShape } from "./skeleton-shape";

<SkeletonGroup>
  <SkeletonShape shape="card" />
  <SkeletonShape shape="row" />
</SkeletonGroup>;
```
