# number-field

A number with steps and a unit.

Not for: a number that is only a name, such as a postal code (`input`); a rough amount (`slider`).

```sh
bunx shadcn@latest add fang2hou/mochi-skill/number-field
```

Files: `number-field.tsx`, `number-field.css`. Comes with: `field-box`, `icon`, `part`, `press`, `ui-text`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`.

## Components

- `NumberField`: `label?: string`, `size?: FieldSize`, `leading?: ReactNode`, `unit?: ReactNode`, `steppers?: boolean`, `placeholder?: string`, `decreaseLabel?: string`, `increaseLabel?: string`, `ref?: Ref<HTMLInputElement>`, `className?: string`; plus the props of Base UI `NumberField.Root`
  - `label`: Its name where no `FieldLabel` gives one.
  - `unit`: Written behind the number: 分, 円, %, or a small field for the unit.
  - `ref`: The number itself; `className` and the rest go to the frame.

## Types

- `FieldSize`: `"large" | "regular" | "small" | "compact"`

## Sample

```tsx
import { NumberField } from "./number-field";

<NumberField
  label="Percent"
  defaultValue={0.35}
  min={0}
  max={1}
  step={0.05}
  format={{ style: "percent" }}
/>;
```
