# dialog

A short task that has to be finished or left before going on.

Not for: a question of yes or no (`alert-dialog`), a detail beside its trigger (`popover`), a long form (a page).

```sh
bunx shadcn@latest add fang2hou/mochi-skill/dialog
```

Files: `dialog.tsx`, `dialog.css`. Comes with: `button`, `icon`, `part`, `portal-host`, `ui-text`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`.

## Components

- `Dialog`: `locked?: boolean`; plus the props of Base UI `Dialog.Root`
  - `locked`: Neither Escape, a press outside nor a close button closes it; only `open` does.
- `DialogTrigger`: plus the props of Base UI `Dialog.Trigger`
- `DialogContent`: `className?: string`, `container?: PortalContainer`, `keepMounted?: boolean`, `backdropClassName?: string`; plus the props of Base UI `Dialog.Popup`
- `DialogHeader`: `className?: string`; plus the props of `<header>`
- `DialogIcon`: `className?: string`, `tone?: "accent" | "ai" | "danger" | "warning"`; plus the props of `<span>`
- `DialogTitle`: `className?: string`, `size?: "regular" | "large"`; plus the props of Base UI `Dialog.Title`
- `DialogDescription`: `className?: string`; plus the props of Base UI `Dialog.Description`
- `DialogBody`: `className?: string`; plus the props of `<div>`
- `DialogFooter`: `className?: string`; plus the props of `<footer>`
- `DialogClose`: plus the props of Base UI `Dialog.Close`
- `DialogCloseButton`: `className?: string`, `label?: string`, `children?: ReactNode`; plus the props of Base UI `Dialog.Close`

Also exports: `useEasedHeight<Target extends HTMLElement>( ref: Ref<Target> | undefined, ): RefCallback<Target>`.

## Types

- `PortalContainer`: `HTMLElement | ShadowRoot`

## Sample

```tsx
import { Share2 } from "lucide-react";
import { Button } from "./button";
import {
  Dialog,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogIcon,
  DialogTitle,
  DialogTrigger,
} from "./dialog";
import { Icon } from "./icon";

<Dialog>
  <DialogTrigger render={<Button tone="secondary" />}>
    Share the minutes
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogIcon>
        <Icon icon={Share2} size={20} />
      </DialogIcon>
      <DialogTitle>Share the minutes?</DialogTitle>
      <DialogDescription>
        Everyone who attended gets an email with the decisions and follow-ups.
      </DialogDescription>
      <DialogCloseButton />
    </DialogHeader>
    <DialogFooter>
      <DialogClose render={<Button tone="ghost" />}>Cancel</DialogClose>
      <DialogClose
        render={<Button tone="primary" leading={<Icon icon={Share2} />} />}
      >
        Share
      </DialogClose>
    </DialogFooter>
  </DialogContent>
</Dialog>;
```
