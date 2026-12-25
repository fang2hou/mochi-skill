# floating-bar

Actions on a selection, floating over the content.

```sh
bunx shadcn@latest add fang2hou/mochi-skill/floating-bar
```

Files: `floating-bar.tsx`, `floating-bar.css`. Comes with: `part`.

## Components

- `FloatingBar`: `open?: boolean`, `framed?: boolean`; plus the props of `<div>`
  - `framed`: Its parts lie on one surface instead of floating each on its own.
- `FloatingBarText`: plus the props of `<span>`

## Sample

```tsx
import { FolderInput, Trash2, X } from "lucide-react";
import { Button, IconButton } from "./button";
import { FloatingBar, FloatingBarText } from "./floating-bar";
import { Icon } from "./icon";

<FloatingBar framed open={shown === "selection"}>
  <FloatingBarText>3 selected</FloatingBarText>
  <Button tone="quiet" size="small" leading={<Icon icon={FolderInput} />}>
    Move
  </Button>
  <Button tone="danger-tint" size="small" leading={<Icon icon={Trash2} />}>
    Delete
  </Button>
  <IconButton
    label="Clear the selection"
    tone="plain"
    size="small"
    tooltipSide="top"
    onClick={() => setShown(undefined)}
  >
    <Icon icon={X} />
  </IconButton>
</FloatingBar>;
```
