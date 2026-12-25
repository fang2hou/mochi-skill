# menu

Commands on one thing, behind a button.

Not for: a value in a form (`select`), one or two commands there is room for (`button`).

```sh
bunx shadcn@latest add fang2hou/mochi-skill/menu
```

Files: `menu.tsx`, `menu.css`. Comes with: `floating-placement`, `icon`, `part`, `portal-host`, `presence`, `press`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`.

## Components

- `Menu`: `children?: ReactNode`; plus the props of Base UI `Menu.Root`
- `MenuTrigger`: plus the props of Base UI `Menu.Trigger`
- `MenuContent`: `className?: string`, `label?: string`, `container?: PortalContainer`, `positionerClassName?: string`; plus the props of Base UI `Menu.Popup`, `Placement`
  - `label`: The accessible name, for a trigger that shows only an icon.
- `MenuItem`: `className?: string`, `tone?: MenuItemTone`; plus the props of Base UI `Menu.Item`
- `MenuLinkItem`: `className?: string`; plus the props of Base UI `Menu.LinkItem`
- `MenuGroup`: `className?: string`; plus the props of Base UI `Menu.Group`
- `MenuLabel`: `className?: string`; plus the props of Base UI `Menu.GroupLabel`
- `MenuSeparator`: `className?: string`; plus the props of Base UI `Menu.Separator`
- `MenuRadioGroup`: `className?: string`, `ref?: Ref<HTMLDivElement>`; plus the props of Base UI `Menu.RadioGroup`
- `MenuRadioItem`: `className?: string`; plus the props of Base UI `Menu.RadioItem`
- `MenuCheckboxItem`: `className?: string`; plus the props of Base UI `Menu.CheckboxItem`
- `MenuSub`: plus the props of Base UI `Menu.SubmenuRoot`
- `MenuSubTrigger`: `className?: string`; plus the props of Base UI `Menu.SubmenuTrigger`
- `MenuSubContent`: `className?: string`, `label?: string`, `container?: PortalContainer`, `positionerClassName?: string`; plus the props of Base UI `Menu.Popup`, `Placement`
  - `label`: The accessible name, for a trigger that shows only an icon.
- `MenuShortcut`: plus the props of `<span>`
- `MenuChoices`: `label: string`, `value: Value`, `options: readonly { readonly value: Value; readonly label: string; }[]`, `onChange: (value: Value) => void`, `separated?: boolean`

## Types

- `PortalContainer`: `HTMLElement | ShadowRoot`
- `MenuItemTone`: `"default" | "danger"`

## Sample

```tsx
import { FileDown, FileText, Plus } from "lucide-react";
import { Button } from "./button";
import { Icon } from "./icon";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "./menu";

<Menu>
  <MenuTrigger
    render={<Button tone="primary" leading={<Icon icon={Plus} />} />}
  >
    New
  </MenuTrigger>
  <MenuContent align="start">
    <MenuItem>
      <Icon icon={FileText} />
      Blank note
    </MenuItem>
    <MenuItem>
      <Icon icon={FileDown} />
      Import from a file
    </MenuItem>
  </MenuContent>
</Menu>;
```
