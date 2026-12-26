# switch

A setting that is on or off and takes effect at once.

Not for: a choice confirmed with a button (`check-box`).

```sh
bunx shadcn@latest add fang2hou/mochi/switch
```

Files: `switch.tsx`, `switch.css`. Comes with: `part`, `press`. npm: `@base-ui/react@^1.10.0`.

## Components

- `Switch`: `label?: string`, `size?: "regular" | "small"`, `className?: string`; plus the props of Base UI `Switch.Root`
  - `label`: Its name where no visible text stands beside it in a `Choice` or a `Field`.

## Sample

```tsx
import { Switch } from "./switch";

<Switch label="Notifications" size="regular" defaultChecked />;
```
