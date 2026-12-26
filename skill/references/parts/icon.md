# icon

Every Lucide icon, at one of five sizes with a stroke that fits.

Not for: an icon on a tinted tile; the one exception is the mark of a `preview-card`.

```sh
bunx shadcn@latest add fang2hou/mochi/icon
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
