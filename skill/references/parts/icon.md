# icon

Every Lucide icon, at one of five sizes with a stroke that fits. The outline of `lucide-react` is the rule; from `lucide-extended-react` come the filled one for what is on (`pressedIcon` of a `toggle`) and the duotone one for a large, quiet place such as an `empty-state`, from 20 px up and best in the light.

Not for: an icon on a tinted tile; the one exception is the mark of a `preview-card`; an agent, thinking or a voice (`agent-icons`).

```sh
npx shadcn@latest add fang2hou/mochi/icon
```

Files: `icon.tsx`, `icon.css`. npm: `lucide-react@^1.91.0`.

## Components

- `Icon`: `icon: LucideIcon`, `size?: IconSize`, `opticalScale?: number`, `className?: string`, `style?: CSSProperties`
- `PauseGlyph`: `size?: IconSize`, `className?: string`, `style?: CSSProperties`
- `StopGlyph`: `size?: IconSize`, `className?: string`, `style?: CSSProperties`

## Types

- `IconSize`: `12 | 14 | 16 | 20 | 24`

## Sample

```tsx
import { Search } from "lucide-react";
import { Icon } from "./icon";

<Icon icon={Search} />;
```
