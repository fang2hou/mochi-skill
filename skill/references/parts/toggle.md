# toggle

One button that stays pressed: a filter, a pin.

Not for: a setting in a form (`switch`).

```sh
npx shadcn@latest add fang2hou/mochi/toggle
```

Files: `toggle.tsx`, `toggle.css`. Comes with: `part`, `press`, `state-icon`. npm: `@base-ui/react@^1.10.0`.

## Components

- `Toggle`: `label?: string`, `tone?: ToggleTone`, `size?: ToggleSize`, `leading?: ReactNode`, `pressedIcon?: ReactNode`, `count?: number`, `className?: string`; plus the props of Base UI `Toggle`
  - `label`: A square button with an icon needs its name here.
  - `pressedIcon`: The filled form of the icon in `leading`, or of the only one, for as long as it is on.

## Types

- `ToggleTone`: `"outline" | "quiet" | "plain"`
- `ToggleSize`: `"regular" | "small" | "compact" | "tiny"`

## Sample

```tsx
import { Toggle } from "./toggle";

<Toggle>Unread only</Toggle>;
```
