# icon

Every Lucide icon, at one of four sizes with a stroke that fits.

Not for: an icon on a tinted tile; there is none in this design.

```sh
bunx shadcn@latest add fang2hou/mochi-skill/icon
```

Files: `icon.tsx`, `icon.css`. npm: `lucide-react@^1.91.0`.

## Components

- `Icon`: `icon: LucideIcon`, `size?: IconSize`, `opticalScale?: number`, `className?: string`
- `PauseGlyph`: `size?: IconSize`, `className?: string`
- `StopGlyph`: `size?: IconSize`, `className?: string`

## Types

- `IconSize`: `12 | 14 | 16 | 20 | 24`

## Sample

```tsx
import { Settings } from "lucide-react";
import { Icon } from "./icon";

<Icon icon={Settings} size={20} />;
```
