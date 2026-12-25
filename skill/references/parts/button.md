# button

Anything a press sets off; `IconButton` where the icon alone is understood, with its name as `label`.

Not for: work the user waits for (`feedback`), an on and off state (`toggle`).

```sh
bunx shadcn@latest add fang2hou/mochi-skill/button
```

Files: `button.tsx`, `button.css`. Comes with: `part`, `press`. npm: `@base-ui/react@^1.10.0`.

## Components

- `Button`: `tone: ButtonTone`, `size?: ButtonSize`, `leading?: ReactNode`, `trailing?: ReactNode`, `className?: string`; plus the props of Base UI `Button`
- `IconButton`: `label: string`, `size?: ButtonSize`, `tone?: IconButtonTone`, `tooltip?: boolean`, `tooltipAlign?: "center" | "end"`, `tooltipSide?: "bottom" | "top"`, `className?: string`, `children: ReactNode`; plus the props of Base UI `Button`

## Types

- `ButtonTone`: `"primary" | "secondary" | "ghost" | "quiet" | "plain" | "danger" | "danger-soft" | "danger-tint" | "warning" | "warning-soft" | "surface" | "ai"`
- `ButtonSize`: `"regular" | "small" | "compact" | "tiny"`
- `IconButtonTone`: `"primary" | "quiet" | "plain" | "ghost" | "secondary" | "danger" | "success"`

## Sample

```tsx
import { Sparkles } from "lucide-react";
import { Button } from "./button";
import { Icon } from "./icon";

<Button tone="ai" leading={<Icon icon={Sparkles} size={16} />}>
  Refine summary
</Button>;
```
