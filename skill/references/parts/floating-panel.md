# floating-panel

A popover the app opens itself, at an element or a place in a text.

Not for: a panel with a trigger of its own (`popover`).

```sh
bunx shadcn@latest add fang2hou/mochi-skill/floating-panel
```

Files: `floating-panel.tsx`. Comes with: `part`, `popover`, `portal-host`. npm: `@floating-ui/dom@^1.8.1`.

## Components

- `FloatingPanel`: `open: boolean`, `anchor: RefObject<Reference>`, `onClose: () => void`, `children: ReactNode`, `className?: string`, `id?: string`, `role?: string`, `label?: string`, `placement?: Placement`, `gap?: number`, `holdsDraft?: boolean`, `takesFocus?: boolean`, `holdSide?: boolean`, `container?: PortalContainer`
  - `anchor`: An element, or a virtual one for a place in a text.
  - `holdsDraft`: A press outside does not close it, so what was typed is not lost.
  - `takesFocus`: For a panel opened from a menu, whose focus would otherwise go back to the button.
  - `holdSide`: For a panel whose height changes while it is open: it stays on the side it opened on.

## Types

- `Reference`: `HTMLElement | VirtualElement | null`
- `PortalContainer`: `HTMLElement | ShadowRoot`

## Sample

```tsx
import { Button } from "./button";
import { FloatingPanel } from "./floating-panel";

<FloatingPanel
  open={open}
  anchor={trigger}
  onClose={() => setOpen(false)}
  label="Delete this meeting?"
>
  <strong>Delete this meeting?</strong>
  <span>The March meeting</span>
  <div>
    <Button tone="ghost" size="small" autoFocus onClick={() => setOpen(false)}>
      Cancel
    </Button>
    <Button tone="danger" size="small" onClick={() => setOpen(false)}>
      Delete
    </Button>
  </div>
</FloatingPanel>;
```
