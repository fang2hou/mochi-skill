# toggle-group

Several toggles that belong together, one or more pressed.

Not for: exactly one of a few (`segmented-control`).

```sh
bunx shadcn@latest add fang2hou/mochi-skill/toggle-group
```

Files: `toggle-group.tsx`, `toggle-group.css`. Comes with: `part`. npm: `@base-ui/react@^1.10.0`.

## Components

- `ToggleGroup`: `label: string`, `joined?: boolean`, `className?: string`; plus the props of Base UI `ToggleGroup`
  - `joined`: On one shared ground, as in the toolbar of an editor; otherwise the toggles stand apart and wrap.

## Sample

```tsx
import { Toggle } from "./toggle";
import { ToggleGroup } from "./toggle-group";

<ToggleGroup label="Kind" multiple value={chosen} onValueChange={setChosen}>
  {kinds.map(({ value, label, count }) => (
    <Toggle key={value} value={value} size="small" count={count}>
      {label}
    </Toggle>
  ))}
</ToggleGroup>;
```
