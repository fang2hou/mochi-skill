# drawer

A detail or a list from the edge, with the page still in mind; the sheet from below on a phone.

Not for: a question (`alert-dialog`), a short task (`dialog`).

```sh
bunx shadcn@latest add fang2hou/mochi/drawer
```

Files: `drawer.tsx`, `drawer.css`. Comes with: `button`, `icon`, `part`, `portal-host`, `ui-text`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`.

## Components

- `Drawer`: `side?: DrawerSide`, `children?: ReactNode`; plus the props of Base UI `Drawer.Root`
  - `side`: The edge it comes from and is swiped back to; "bottom" is the sheet.
- `DrawerTrigger`: plus the props of Base UI `Drawer.Trigger`
- `DrawerContent`: `className?: string`, `size?: DrawerSize`, `container?: PortalContainer`, `backdropClassName?: string`; plus the props of Base UI `Drawer.Popup`
  - `size`: `large` for a record with its form or a table; at the side 640 px instead of 420, as a sheet 960 instead of 640.
- `DrawerHeader`: plus the props of `<header>`
- `DrawerTitle`: `className?: string`; plus the props of Base UI `Drawer.Title`
- `DrawerDescription`: `className?: string`; plus the props of Base UI `Drawer.Description`
- `DrawerBody`: plus the props of `<div>`
- `DrawerFooter`: plus the props of `<footer>`
- `DrawerClose`: `className?: string`, `label?: string`; plus the props of Base UI `Drawer.Close`
  - `label`: The name of the icon button; with `render` the button is yours and so is its text.

## Types

- `DrawerSide`: `"right" | "left" | "bottom" | "top"`
- `DrawerSize`: `"regular" | "large"`
- `PortalContainer`: `HTMLElement | ShadowRoot`

## Sample

```tsx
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

<Drawer>
  <DrawerTrigger render={<Button tone="secondary" />}>
    Notifications
  </DrawerTrigger>
  <DrawerContent>
    <DrawerHeader>
      <DrawerTitle>Notifications</DrawerTitle>
      <DrawerDescription>
        Nothing new. Notifications will show up here.
      </DrawerDescription>
      <DrawerClose />
    </DrawerHeader>
    <DrawerFooter>
      <DrawerClose render={<Button tone="ghost" />}>Close</DrawerClose>
      <Button tone="primary">Open settings</Button>
    </DrawerFooter>
  </DrawerContent>
</Drawer>;
```
