# marker

One line in a conversation that nobody has said: a state, an event, a date, where something new begins.

Not for: the steps of an agent (`run-steps`), a failure with a way on (`error-bar`), a line between groups of a page (`separator`).

```sh
bunx shadcn@latest add fang2hou/mochi-skill/marker
```

Files: `marker.tsx`, `marker.css`. Comes with: `icon`, `part`, `shimmer-text`. npm: `lucide-react@^1.91.0`.

## Components

- `Marker`: `line?: boolean`, `icon?: LucideIcon`, `leading?: ReactNode`, `working?: boolean`, `action?: ReactNode`; plus the props of `<div>` and `render`
  - `line`: Between two lines, for a date or where something new begins.
  - `leading`: Instead of the icon, such as a `Spinner`.
  - `working`: Something goes on: light passes over the words, and a screen reader says them.
  - `action`: One small button, such as try again.

## Sample

```tsx
import { FileText } from "lucide-react";
import { Marker } from "./marker";

<Marker icon={FileText}>Read 3 files</Marker>;
```
