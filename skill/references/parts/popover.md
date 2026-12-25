# popover

A small panel at its trigger: filters, details, two or three fields.

Not for: a list of commands (`menu`), a hint (`tooltip`).

```sh
bunx shadcn@latest add fang2hou/mochi-skill/popover
```

Files: `popover.tsx`, `popover.css`. Comes with: `floating-placement`, `part`, `portal-host`, `presence`. npm: `@base-ui/react@^1.10.0`.

## Components

- `Popover`: plus the props of Base UI `Popover.Root`
- `PopoverTrigger`: plus the props of Base UI `Popover.Trigger`
- `PopoverContent`: `className?: string`, `holdSide?: boolean`, `positionerClassName?: string`, `container?: PortalContainer`, `keepMounted?: boolean`, `padded?: boolean`; plus the props of Base UI `Popover.Popup`, `anchor`, `side`, `align`, `sideOffset`, `alignOffset`, `collisionAvoidance`, `collisionBoundary`, `collisionPadding`, `sticky`
  - `holdSide`: For a panel whose height changes while it is open: it stays on the side it opened on.
  - `padded`: Room for text and fields; without it the popup hugs rows 4 px in, like a menu.
- `PopoverTitle`: `className?: string`; plus the props of Base UI `Popover.Title`
- `PopoverDescription`: `className?: string`; plus the props of Base UI `Popover.Description`
- `PopoverClose`: plus the props of Base UI `Popover.Close`

## Types

- `PortalContainer`: `HTMLElement | ShadowRoot`

## Sample

```tsx
import { SlidersHorizontal } from "lucide-react";
import { Button } from "./button";
import { Icon } from "./icon";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./popover";

<Popover>
  <PopoverTrigger
    render={
      <Button tone="secondary" leading={<Icon icon={SlidersHorizontal} />} />
    }
  >
    View settings
  </PopoverTrigger>
  <PopoverContent padded align="start">
    <PopoverTitle>View settings</PopoverTitle>
    <PopoverDescription>Choose how far back the list goes.</PopoverDescription>
    <label>
      <span>Days back</span>
      <input inputMode="numeric" defaultValue="30" />
    </label>
    <PopoverClose render={<Button tone="primary" size="small" />}>
      Apply
    </PopoverClose>
  </PopoverContent>
</Popover>;
```
