# radio-group

One of 2 to 5 options that need a sentence each.

Not for: options of one word (`segmented-control`).

```sh
bunx shadcn@latest add fang2hou/mochi-skill/radio-group
```

Files: `radio-group.tsx`, `radio-group.css`. Comes with: `part`, `press`. npm: `@base-ui/react@^1.10.0`.

## Components

- `RadioGroup`: `className?: string`; plus the props of Base UI `RadioGroup`
- `Radio`: `label?: string`, `className?: string`; plus the props of Base UI `Radio.Root`
  - `label`: Its name where no visible text stands beside it in a `Choice`.

## Sample

```tsx
import { Choice } from "./choice";
import { Radio, RadioGroup } from "./radio-group";

<RadioGroup defaultValue="all" aria-label="Which notifications">
  <Choice control={<Radio value="all" />}>Every update</Choice>
  <Choice control={<Radio value="mention" />}>Only those for me</Choice>
  <Choice control={<Radio value="none" />}>None</Choice>
  <Choice control={<Radio value="digest" disabled />}>One digest a day</Choice>
</RadioGroup>;
```
