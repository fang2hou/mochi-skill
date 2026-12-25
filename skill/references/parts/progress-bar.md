# progress-bar

How far a piece of work is.

Not for: a share of a limit (`meter`), work without a known end (`feedback`: `Spinner`).

```sh
bunx shadcn@latest add fang2hou/mochi-skill/progress-bar
```

Files: `progress-bar.tsx`, `progress-bar.css`. Comes with: `part`. npm: `@base-ui/react@^1.10.0`.

## Components

- `ProgressBar`: `className?: string`, `label?: string`, `tone?: ProgressTone`; plus the props of Base UI `Progress.Root`
- `ProgressLabel`: `className?: string`; plus the props of Base UI `Progress.Label`
- `ProgressValue`: `className?: string`; plus the props of Base UI `Progress.Value`

## Types

- `ProgressTone`: `"success" | "accent" | "warning" | "danger" | "ai"`

## Sample

```tsx
import { ProgressBar } from "./progress-bar";

<ProgressBar value={(index + 1) * 18} tone={tone} label="Import progress" />;
```
