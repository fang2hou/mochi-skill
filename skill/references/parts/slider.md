# slider

A rough amount or a range on a scale.

Not for: an exact number (`number-field`).

```sh
bunx shadcn@latest add fang2hou/mochi/slider
```

Files: `slider.tsx`, `slider.css`. Comes with: `part`. npm: `@base-ui/react@^1.10.0`.

## Components

- `Slider`: `label?: ReactNode`, `showValue?: boolean | ((formatted: readonly string[], values: readonly number[]) => ReactNode)`, `thumbLabels?: readonly string[]`, `className?: string`; plus the props of Base UI `Slider.Root`
  - `label`: Stands over the slider; without it give an `aria-label` or put the slider in a `Field`.
  - `showValue`: Shows the value at the end of the label's line: as `format` writes it, or as this function does.
  - `thumbLabels`: The names of the thumbs of a range, in order.

## Sample

```tsx
import { Slider } from "./slider";

<Slider aria-label="Volume" defaultValue={60} style={{ width: 360 }} />;
```
