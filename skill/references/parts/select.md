# select

One or several of about 5 to 20 known options, composed by hand.

Not for: 2 to 4 short options (`segmented-control`), options one has to search (`combobox`), commands (`menu`).

```sh
bunx shadcn@latest add fang2hou/mochi/select
```

Files: `select.tsx`. Comes with: `field-box`, `icon`, `option-list`, `part`, `portal-host`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`.

## Components

- `Select`: plus the props of Base UI `Select.Root`
- `SelectTrigger`: `size?: FieldSize`, `leading?: ReactNode`, `className?: string`; plus the props of Base UI `Select.Trigger`
- `SelectValue`: `className?: string`; plus the props of Base UI `Select.Value`
- `SelectContent`: `side?: OptionSide`, `align?: OptionAlign`, `sideOffset?: number`, `columns?: OptionColumnsProps`, `container?: PortalContainer`, `className?: string`; plus the props of Base UI `Select.Popup`
  - `columns`: The menu becomes a table: each item brings one of its `cells` for every name.
- `SelectItem`: `className?: string`, `icon?: LucideIcon`, `tag?: ReactNode`, `description?: ReactNode`, `cells?: readonly string[]`; plus the props of Base UI `Select.Item`
  - `tag`: A badge or a short text after the label.
  - `description`: A second line under the label.
  - `cells`: One figure for each column of the head.
- `SelectGroup`: `className?: string`; plus the props of Base UI `Select.Group`
- `SelectGroupLabel`: `className?: string`; plus the props of Base UI `Select.GroupLabel`
- `SelectSeparator`: `className?: string`; plus the props of Base UI `Select.Separator`

## Types

- `FieldSize`: `"large" | "regular" | "small" | "compact"`
- `OptionSide`: `"top" | "bottom" | "left" | "right"`
- `OptionAlign`: `"start" | "center" | "end"`
- `OptionColumnsProps`: `{ unit?: string; names: readonly string[] }`
- `PortalContainer`: `HTMLElement | ShadowRoot`

## Sample

```tsx
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./select";

<Select items={{ week: "Weekly", month: "Monthly" }} defaultValue="month">
  <SelectTrigger aria-label="Period shown" style={{ width: 180 }}>
    <SelectValue />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="week">Weekly</SelectItem>
    <SelectItem value="month">Monthly</SelectItem>
  </SelectContent>
</Select>;
```
