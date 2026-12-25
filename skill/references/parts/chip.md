# chip

A property, a topic or a small fact beside others.

Not for: a state (`badge`), a filter to press (`toggle`).

```sh
bunx shadcn@latest add fang2hou/mochi-skill/chip
```

Files: `chip.tsx`, `chip.css`. Comes with: `part`.

## Components

- `Chip`: `tone?: ChipTone`, `leading?: ReactNode`, `trailing?: ReactNode`; plus the props of `<span>` and `render`

## Types

- `ChipTone`: `"neutral" | "quiet" | "accent" | "danger" | "warning" | "success" | "ai" | "white"`

## Sample

```tsx
import { Chip } from "./chip";

<Chip tone="white">14:30</Chip>;
```
