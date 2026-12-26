# combobox

An option out of many, found by typing; several of them as chips.

Not for: fewer than about 10 options (`select`).

```sh
bunx shadcn@latest add fang2hou/mochi/combobox
```

Files: `combobox.tsx`, `combobox.css`. Comes with: `field-box`, `icon`, `option-list`, `part`, `portal-host`, `press`, `ui-text`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`.

## Components

- `Combobox`: plus the props of Base UI `Combobox.Root`
- `ComboboxValue`
- `ComboboxCollection`
- `ComboboxInput`: `size?: FieldSize`, `leading?: ReactNode`, `clearable?: boolean`, `clearLabel?: string`, `openLabel?: string`, `className?: string`, `style?: React.CSSProperties`; plus the props of Base UI `Combobox.Input`
- `ComboboxChips`: `children: (values: readonly Value[]) => ReactNode`, `className?: string`, `style?: React.CSSProperties`; plus the props of Base UI `Combobox.Input`
  - `children`: Draws one `ComboboxChip` for each chosen value.
- `ComboboxChip`: `removeLabel?: string`, `className?: string`; plus the props of Base UI `Combobox.Chip`
- `ComboboxTrigger`: `size?: FieldSize`, `leading?: ReactNode`, `className?: string`; plus the props of Base UI `Combobox.Trigger`
- `ComboboxContent`: `children: ComponentProps<typeof Combobox.List>["children"]`, `side?: OptionSide`, `align?: OptionAlign`, `sideOffset?: number`, `search?: string`, `empty?: ReactNode`, `foot?: ReactNode`, `container?: PortalContainer`, `className?: string`; plus the props of Base UI `Combobox.Popup`
  - `search`: Puts a search field with this placeholder over the options.
  - `empty`: Said when nothing matches.
  - `foot`: Stays under the options, for a button that creates what was not found.
- `ComboboxItem`: `className?: string`, `icon?: LucideIcon`, `tag?: ReactNode`, `description?: ReactNode`; plus the props of Base UI `Combobox.Item`
  - `tag`: A badge or a short text after the label.
  - `description`: A second line under the label.
- `ComboboxGroup`: `className?: string`; plus the props of Base UI `Combobox.Group`
- `ComboboxGroupLabel`: `className?: string`; plus the props of Base UI `Combobox.GroupLabel`

Also exports: `useComboboxFilter`.

## Types

- `FieldSize`: `"large" | "regular" | "small" | "compact"`
- `OptionSide`: `"top" | "bottom" | "left" | "right"`
- `OptionAlign`: `"start" | "center" | "end"`
- `PortalContainer`: `HTMLElement | ShadowRoot`

## Sample

```tsx
import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
} from "./combobox";

<Combobox
  items={[
    "Boston",
    "Chicago",
    "Dallas",
    "Denver",
    "Edinburgh",
    "Glasgow",
    "Leeds",
    "Liverpool",
    "London",
    "Manchester",
    "New York",
    "Oxford",
    "Portland",
    "San Diego",
    "Seattle",
    "Toronto",
  ]}
  defaultValue="Edinburgh"
>
  <ComboboxInput aria-label="City" style={{ width: 260 }} />
  <ComboboxContent>
    {(city: string) => (
      <ComboboxItem key={city} value={city}>
        {city}
      </ComboboxItem>
    )}
  </ComboboxContent>
</Combobox>;
```
