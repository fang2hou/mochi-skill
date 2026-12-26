# alert-dialog

A question before something that cannot be undone; `ConfirmDialog` is the usual form.

Not for: news (`toast`), anything that can be undone (do it, and offer the undo in a `toast`).

```sh
bunx shadcn@latest add fang2hou/mochi/alert-dialog
```

Files: `alert-dialog.tsx`. Comes with: `button`, `dialog`, `icon`, `part`, `portal-host`, `ui-text`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`.

## Components

- `AlertDialog`: `locked?: boolean`; plus the props of Base UI `AlertDialog.Root`
  - `locked`: Neither Escape nor a close button closes it; only `open` does.
- `AlertDialogTrigger`: plus the props of Base UI `AlertDialog.Trigger`
- `AlertDialogContent`: `className?: string`, `container?: PortalContainer`, `backdropClassName?: string`; plus the props of Base UI `AlertDialog.Popup`
- `ConfirmDialog`: `open: boolean`, `title: ReactNode`, `body?: ReactNode`, `confirmLabel: ReactNode`, `onConfirm: () => void`, `onCancel: () => void`, `icon?: LucideIcon`, `tone?: Extract<ButtonTone, "primary" | "danger" | "warning">`, `cancelLabel?: string`, `closeLabel?: string`, `locked?: boolean`, `className?: string`, `style?: CSSProperties`, `container?: PortalContainer`
  - `locked`: While the confirmed work runs: nothing closes the dialog and its buttons rest.
- `AlertDialogBody`: `className?: string`, `flush?: boolean`, `columns?: string`; plus the props of `<div>`
  - `flush`: Reaches the edges of the dialog, for a table, a picture or columns, which bring their own scroll areas.
  - `columns`: Columns with a line between them, as `grid-template-columns`; one below the other where the dialog is narrow.
- `AlertDialogClose`: plus the props of Base UI `Dialog.Close`
- `AlertDialogCloseButton`: `className?: string`, `label?: string`, `children?: ReactNode`; plus the props of Base UI `Dialog.Close`
- `AlertDialogDescription`: `className?: string`; plus the props of Base UI `Dialog.Description`
- `AlertDialogFooter`: `className?: string`; plus the props of `<footer>`
- `AlertDialogHeader`: `className?: string`; plus the props of `<header>`
- `AlertDialogIcon`: `className?: string`, `tone?: "accent" | "ai" | "danger" | "warning"`; plus the props of `<span>`
- `AlertDialogTitle`: `className?: string`, `size?: "regular" | "large"`; plus the props of Base UI `Dialog.Title`

## Types

- `PortalContainer`: `HTMLElement | ShadowRoot`
- `ButtonTone`: `"primary" | "secondary" | "ghost" | "quiet" | "plain" | "danger" | "danger-soft" | "danger-tint" | "warning" | "warning-soft" | "surface" | "ai"`

## Sample

```tsx
import { Trash2 } from "lucide-react";
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogIcon,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "./alert-dialog";
import { Button } from "./button";
import { Icon } from "./icon";

<AlertDialog>
  <AlertDialogTrigger render={<Button tone="secondary" />}>
    Discard draft
  </AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogIcon tone="danger">
        <Icon icon={Trash2} size={20} />
      </AlertDialogIcon>
      <AlertDialogTitle>Discard the draft?</AlertDialogTitle>
      <AlertDialogDescription>
        The note you began has not been saved.
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogClose render={<Button tone="ghost" />}>
        Keep editing
      </AlertDialogClose>
      <AlertDialogClose render={<Button tone="danger" />}>
        Discard
      </AlertDialogClose>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>;
```
