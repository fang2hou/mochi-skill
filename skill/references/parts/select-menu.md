# select-menu

The same as `select` from an array of options, with columns of figures to compare.

Not for: options with a layout of their own (`select`).

```sh
bunx shadcn@latest add fang2hou/mochi/select-menu
```

Files: `select-menu.tsx`. Comes with: `badge`, `field-box`, `option-list`, `select`. npm: `lucide-react@^1.91.0`.

## Components

- `SelectMenu`: `label: string`, `value: Value | undefined`, `options: readonly SelectMenuOption<Value>[]`, `onValueChange: (value: Value) => void`, `placeholder?: string`, `columns?: OptionColumnsProps`, `size?: FieldSize`, `side?: OptionSide`, `align?: OptionAlign`, `sideOffset?: number`, `disabled?: boolean`, `className?: string`, `style?: CSSProperties`, `menuClassName?: string`
  - `onValueChange`: Also told when the option already chosen is chosen again.
  - `columns`: With these the menu is a table: what the figures are per, then the name of each figure.

## Types

- `SelectMenuOption`: `{ value: Value; label: string; icon?: LucideIcon; tag?: string; description?: string; disabled?: boolean; cells?: readonly string[] }`
- `OptionColumnsProps`: `{ unit?: string; names: readonly string[] }`
- `FieldSize`: `"large" | "regular" | "small" | "compact"`
- `OptionSide`: `"top" | "bottom" | "left" | "right"`
- `OptionAlign`: `"start" | "center" | "end"`

## Sample

```tsx
import { SelectMenu } from "./select-menu";

<SelectMenu
  label="Place"
  value={room}
  onValueChange={setRoom}
  options={rooms}
/>;
```
