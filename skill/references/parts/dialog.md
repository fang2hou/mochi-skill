# dialog

A task that has to be finished or left before going on, in five sizes from a short question to nearly the whole window (`size`).

Not for: a question of yes or no (`alert-dialog`), a detail beside its trigger (`popover`), a detail with the page still in mind (`drawer`), what needs an address of its own (a page).

```sh
bunx shadcn@latest add fang2hou/mochi/dialog
```

Files: `dialog.tsx`, `dialog.css`. Comes with: `button`, `icon`, `part`, `portal-host`, `scroll-area`, `ui-text`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`.

## Components

- `Dialog`: `locked?: boolean`; plus the props of Base UI `Dialog.Root`
  - `locked`: Neither Escape, a press outside nor a close button closes it; only `open` does.
- `DialogTrigger`: plus the props of Base UI `Dialog.Trigger`
- `DialogContent`: `className?: string`, `size?: DialogSize`, `steady?: boolean`, `container?: PortalContainer`, `keepMounted?: boolean`, `backdropClassName?: string`; plus the props of Base UI `Dialog.Popup`
  - `size`: `small` for a short question, `large` for a form in groups, `wide` for two columns, `full` for work that needs the window. On a phone the last three take the whole screen.
  - `steady`: Keeps one height whatever it holds, for tabs, steps or a preview that changes. `full` always does.
- `DialogHeader`: `className?: string`; plus the props of `<header>`
- `DialogIcon`: `className?: string`, `tone?: "accent" | "ai" | "danger" | "warning"`; plus the props of `<span>`
- `DialogTitle`: `className?: string`, `size?: "regular" | "large"`; plus the props of Base UI `Dialog.Title`
- `DialogDescription`: `className?: string`; plus the props of Base UI `Dialog.Description`
- `DialogBody`: `className?: string`, `flush?: boolean`, `columns?: string`; plus the props of `<div>`
  - `flush`: Reaches the edges of the dialog, for a table, a picture or columns, which bring their own scroll areas.
  - `columns`: Columns with a line between them, as `grid-template-columns`; one below the other where the dialog is narrow.
- `DialogScroll`: `viewportRef?: Ref<HTMLDivElement>`, `viewportClassName?: string`, `viewportProps?: HTMLAttributes<HTMLDivElement>`, `header?: ReactNode`, `horizontal?: boolean`, `children: ReactNode`; plus the props of `<div>`
  - `header`: Lies above the content and outside what scrolls vertically, so a bounce at either end leaves it in place.
- `DialogFooter`: `className?: string`; plus the props of `<footer>`
- `DialogClose`: plus the props of Base UI `Dialog.Close`
- `DialogCloseButton`: `className?: string`, `label?: string`, `children?: ReactNode`; plus the props of Base UI `Dialog.Close`

Also exports: `useEasedHeight<Target extends HTMLElement>( ref: Ref<Target> | undefined, ): RefCallback<Target>`.

## Types

- `DialogSize`: `"small" | "regular" | "large" | "wide" | "full"`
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
