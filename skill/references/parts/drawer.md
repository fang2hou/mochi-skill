# drawer

A detail or a list from the edge, with the page still in mind; the sheet from below on a phone.

Not for: a question (`alert-dialog`), a short task (`dialog`).

```sh
bunx shadcn@latest add fang2hou/mochi-skill/drawer
```

Files: `drawer.tsx`, `drawer.css`. Comes with: `button`, `icon`, `part`, `portal-host`, `ui-text`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`.

## Components

- `Drawer`: `side?: DrawerSide`, `children?: ReactNode`; plus the props of Base UI `Drawer.Root`
  - `side`: The edge it comes from and is swiped back to; "bottom" is the sheet.
- `DrawerTrigger`: plus the props of Base UI `Drawer.Trigger`
- `DrawerContent`: `className?: string`, `container?: PortalContainer`, `backdropClassName?: string`; plus the props of Base UI `Drawer.Popup`
- `DrawerHeader`: plus the props of `<header>`
- `DrawerTitle`: `className?: string`; plus the props of Base UI `Drawer.Title`
- `DrawerDescription`: `className?: string`; plus the props of Base UI `Drawer.Description`
- `DrawerBody`: plus the props of `<div>`
- `DrawerFooter`: plus the props of `<footer>`
- `DrawerClose`: `className?: string`, `label?: string`; plus the props of Base UI `Drawer.Close`
  - `label`: The name of the icon button; with `render` the button is yours and so is its text.

## Types

- `DrawerSide`: `"right" | "left" | "bottom" | "top"`
- `PortalContainer`: `HTMLElement | ShadowRoot`

## Sample

```tsx
import { Link, Share2 } from "lucide-react";
import { Button } from "./button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "./drawer";
import { Icon } from "./icon";

<Drawer side="bottom">
  <DrawerTrigger
    render={<Button tone="ghost" leading={<Icon icon={Share2} />} />}
  >
    Share
  </DrawerTrigger>
  <DrawerContent>
    <DrawerHeader>
      <DrawerTitle>Share the minutes</DrawerTitle>
      <DrawerDescription>
        Only guests with the link can read them.
      </DrawerDescription>
      <DrawerClose />
    </DrawerHeader>
    <DrawerFooter>
      <DrawerClose render={<Button tone="ghost" />}>Cancel</DrawerClose>
      <Button tone="primary" leading={<Icon icon={Link} />}>
        Copy link
      </Button>
    </DrawerFooter>
  </DrawerContent>
</Drawer>;
```
