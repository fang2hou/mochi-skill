# model-picker

Which model answers and how long it thinks, two menus in one control for the row of a `composer`.

Not for: a choice in a form (`select-menu`).

```sh
bunx shadcn@latest add fang2hou/mochi-skill/model-picker
```

Files: `model-picker.tsx`, `model-picker.css`. Comes with: `icon`, `menu`, `part`, `press`, `stable-text`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `ModelPicker`: `models: readonly PickerOption<Model>[]`, `model: Model`, `onModelChange: (model: Model) => void`, `efforts?: readonly PickerOption<Effort>[]`, `effort?: Effort`, `onEffortChange?: (effort: Effort) => void`, `disabled?: boolean`, `modelLabel?: string`, `effortLabel?: string`; plus the props of `<div>`
  - `efforts`: How long it thinks; without them only the models are offered.

## Types

- `PickerOption`: `{ value: Value; label: string; note?: string }`

## Sample

```tsx
import { ModelPicker } from "./model-picker";

<ModelPicker
  models={models}
  model={model}
  onModelChange={setModel}
  efforts={efforts}
  effort={effort}
  onEffortChange={setEffort}
/>;
```
