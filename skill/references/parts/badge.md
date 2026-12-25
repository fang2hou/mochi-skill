# badge

The state of a thing in one word, filled.

Not for: a property, a topic or a person (`chip`), anything to press (`button`).

```sh
bunx shadcn@latest add fang2hou/mochi-skill/badge
```

Files: `badge.tsx`, `badge.css`. Comes with: `part`.

## Components

- `Badge`: `tone?: BadgeTone`, `size?: "regular" | "row"`, `leading?: ReactNode`; plus the props of `<span>` and `render`

## Types

- `BadgeTone`: `"neutral" | "accent" | "warning" | "danger" | "danger-strong" | "success" | "ai"`

## Sample

```tsx
import { Check } from "lucide-react";
import { Badge } from "./badge";
import { Icon } from "./icon";

<Badge tone="success" size="row" leading={<Icon icon={Check} size={14} />}>
  Saved
</Badge>;
```
