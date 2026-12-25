# surface

A painted area with the right corners, for a frame of your own.

Not for: ordinary content (`card`).

```sh
bunx shadcn@latest add fang2hou/mochi-skill/surface
```

Files: `surface.tsx`, `surface.css`. Comes with: `part`.

## Components

- `Surface`: `tone?: SurfaceTone`, `radius?: SurfaceRadius`, `outlined?: boolean`; plus the props of `<div>` and `render`

## Types

- `SurfaceTone`: `"surface" | "subtle" | "sunken" | "accent" | "ai" | "success" | "warning" | "danger"`
- `SurfaceRadius`: `"control" | "section" | "card" | "dialog" | "sheet"`

## Sample

```tsx
import { Surface } from "./surface";

<Surface key={tone} tone={tone} radius="control">
  {tone}
</Surface>;
```
