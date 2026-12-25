# stat-tile

A figure with its name; one of a group may be the main one.

Not for: a figure inside a sentence or a row.

```sh
bunx shadcn@latest add fang2hou/mochi-skill/stat-tile
```

Files: `stat-tile.tsx`, `stat-tile.css`. Comes with: `part`, `skeleton`, `surface`.

## Components

- `StatGroup`: plus the props of `<dl>`
- `StatTile`: `label: ReactNode`, `value: ReactNode`, `unit?: ReactNode`, `note?: ReactNode`, `main?: boolean`, `long?: boolean`; plus the props of `<div>` and `render`
  - `value`: undefined while it loads.
  - `main`: The figure the group is about.
  - `long`: For a value of words or of two amounts, which may break its line.

## Sample

```tsx
import { StatGroup, StatTile } from "./stat-tile";

<StatGroup>
  <StatTile
    label="Documents"
    value={loaded ? "128" : undefined}
    unit="made"
    main
  />
  <StatTile
    label="Editing"
    note="12% up"
    value={loaded ? "46.5" : undefined}
    unit="hours"
  />
  <StatTile label="Cost" value={loaded ? "¥12,400" : undefined} long />
</StatGroup>;
```
