# toggle

One button that stays pressed: a filter, a pin.

Not for: a setting in a form (`switch`).

```sh
bunx shadcn@latest add fang2hou/mochi-skill/toggle
```

Files: `toggle.tsx`, `toggle.css`. Comes with: `part`, `press`. npm: `@base-ui/react@^1.10.0`.

## Components

- `Toggle`: `label?: string`, `tone?: ToggleTone`, `size?: ToggleSize`, `leading?: ReactNode`, `count?: number`, `className?: string`; plus the props of Base UI `Toggle`
  - `label`: A square button with an icon needs its name here.

## Types

- `ToggleTone`: `"outline" | "quiet" | "plain"`
- `ToggleSize`: `"regular" | "small" | "compact" | "tiny"`

## Sample

```tsx
import { Toggle } from "./toggle";

<Toggle disabled>Unread only</Toggle>;
```
