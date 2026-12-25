# facts

Facts or figures side by side in one line, told apart by space and weight (`Facts`, `Tallies`), or each with its name in two columns (`FactList`).

Not for: a state (`badge`), columns that line up from row to row (`list`, `table`), the figures a page is about (`stat-tile`).

```sh
bunx shadcn@latest add fang2hou/mochi-skill/facts
```

Files: `facts.tsx`, `facts.css`. Comes with: `part`.

## Components

- `Facts`: `items: readonly ReactNode[]`; plus the props of `<span>`
- `Tallies`: `items: readonly (readonly [label: string, value: ReactNode])[]`; plus the props of `<span>`
- `FactList`: `items: readonly (readonly [name: string, value: ReactNode])[]`; plus the props of `<dl>`

## Sample

```tsx
import { Facts } from "./facts";

<Facts items={["Maya Reed", "Planning", "London"]} />;
```
