# check-box

Something agreed to or picked out of a list, taking effect with the form.

Not for: a setting that takes effect at once (`switch`).

```sh
bunx shadcn@latest add fang2hou/mochi-skill/check-box
```

Files: `check-box.tsx`, `check-box.css`. Comes with: `confirm-glow`, `part`, `press`. npm: `@base-ui/react@^1.10.0`.

## Components

- `CheckBox`: `label?: string`, `className?: string`; plus the props of Base UI `Checkbox.Root`
  - `label`: Its name where no visible text stands beside it in a `Choice` or a `Field`.
- `CheckBoxGroup`: `className?: string`; plus the props of Base UI `CheckboxGroup`

## Sample

```tsx
import { CheckBox } from "./check-box";

<CheckBox label="Select" />;
```
