# context-menu

The same commands on a right click.

Not for: the only way to a command; put it into a `menu` too.

```sh
bunx shadcn@latest add fang2hou/mochi-skill/context-menu
```

Files: `context-menu.tsx`. Comes with: `floating-placement`, `menu`, `part`, `portal-host`, `presence`. npm: `@base-ui/react@^1.10.0`.

## Components

- `ContextMenu`: plus the props of Base UI `ContextMenu.Root`
- `ContextMenuTrigger`: plus the props of Base UI `ContextMenu.Trigger`
- `ContextMenuContent`: `className?: string`, `label?: string`, `container?: PortalContainer`, `positionerClassName?: string`; plus the props of Base UI `ContextMenu.Popup`, `side`, `align`, `sideOffset`, `alignOffset`, `anchor`, `collisionPadding`, `collisionBoundary`, `collisionAvoidance`
- `ContextMenuCheckboxItem`: `className?: string`; plus the props of Base UI `Menu.CheckboxItem`
- `ContextMenuGroup`: `className?: string`; plus the props of Base UI `Menu.Group`
- `ContextMenuItem`: `className?: string`, `tone?: MenuItemTone`; plus the props of Base UI `Menu.Item`
- `ContextMenuLabel`: `className?: string`; plus the props of Base UI `Menu.GroupLabel`
- `ContextMenuLinkItem`: `className?: string`; plus the props of Base UI `Menu.LinkItem`
- `ContextMenuRadioGroup`: `className?: string`, `ref?: Ref<HTMLDivElement>`; plus the props of Base UI `Menu.RadioGroup`
- `ContextMenuRadioItem`: `className?: string`; plus the props of Base UI `Menu.RadioItem`
- `ContextMenuSeparator`: `className?: string`; plus the props of Base UI `Menu.Separator`
- `ContextMenuShortcut`: plus the props of `<span>`
- `ContextMenuSub`: plus the props of Base UI `Menu.SubmenuRoot`
- `ContextMenuSubContent`: `className?: string`, `label?: string`, `container?: PortalContainer`, `positionerClassName?: string`; plus the props of Base UI `Menu.Popup`, `Placement`
  - `label`: The accessible name, for a trigger that shows only an icon.
- `ContextMenuSubTrigger`: `className?: string`; plus the props of Base UI `Menu.SubmenuTrigger`

## Types

- `PortalContainer`: `HTMLElement | ShadowRoot`

## Sample

```tsx
import { Copy, Link, Pencil } from "lucide-react";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from "./context-menu";
import { Icon } from "./icon";

<ContextMenu>
  <ContextMenuTrigger>Right-click here</ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem>
      <Icon icon={Copy} />
      Copy
      <ContextMenuShortcut>⌘C</ContextMenuShortcut>
    </ContextMenuItem>
    <ContextMenuItem>
      <Icon icon={Link} />
      Copy link
    </ContextMenuItem>
    <ContextMenuItem disabled>
      <Icon icon={Pencil} />
      Edit
    </ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>;
```
