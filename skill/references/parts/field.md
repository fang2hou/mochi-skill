# field

A label, a description and an error around one control; `Fieldset` around several.

Not for: a control that has its label beside it (`check-box`, `radio-group`, `switch`).

```sh
bunx shadcn@latest add fang2hou/mochi/field
```

Files: `field.tsx`, `field.css`. Comes with: `part`. npm: `@base-ui/react@^1.10.0`.

## Components

- `Field`: `className?: string`; plus the props of Base UI `Field.Root`
- `FieldLabel`: `note?: ReactNode`, `className?: string`; plus the props of Base UI `Field.Label`
  - `note`: Stands after the label: 任意, a badge, a count.
- `FieldDescription`: `className?: string`; plus the props of Base UI `Field.Description`
- `FieldError`: `className?: string`; plus the props of Base UI `Field.Error`
- `FieldMessage`: `children?: ReactNode`, `error?: string`, `className?: string`, `style?: CSSProperties`
  - `children`: What to know before typing. The error takes its place.
  - `error`: An error found outside the field; without it the field's own validation speaks.
- `Fieldset`: `className?: string`; plus the props of Base UI `Fieldset.Root`
- `FieldsetLegend`: `className?: string`; plus the props of Base UI `Fieldset.Legend`

## Sample

```tsx
import { Field, FieldLabel, FieldMessage } from "./field";
import { Input } from "./input";

<Field style={{ width: 280 }}>
  <FieldLabel>Space name</FieldLabel>
  <Input defaultValue="Sales" />
  <FieldMessage>Every member sees this</FieldMessage>
</Field>;
```
