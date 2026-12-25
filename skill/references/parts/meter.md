# meter

A measured share of a limit: storage, a quota.

Not for: progress (`progress-bar`).

```sh
bunx shadcn@latest add fang2hou/mochi-skill/meter
```

Files: `meter.tsx`, `meter.css`. Comes with: `part`. npm: `@base-ui/react@^1.10.0`.

## Components

- `Meter`: `className?: string`, `label?: string`, `tone?: MeterTone`; plus the props of Base UI `Meter.Root`
- `MeterLabel`: `className?: string`; plus the props of Base UI `Meter.Label`
- `MeterValue`: `className?: string`; plus the props of Base UI `Meter.Value`

## Types

- `MeterTone`: `"accent" | "success" | "warning" | "danger" | "ai"`

## Sample

```tsx
import { Meter } from "./meter";

<Meter value={20 + index * 16} tone={tone} label="Usage" />;
```
