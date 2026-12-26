# floating-panel

A popover the app opens itself, at an element or a place in a text.

Not for: a panel with a trigger of its own (`popover`).

```sh
bunx shadcn@latest add fang2hou/mochi/floating-panel
```

Files: `floating-panel.tsx`. Comes with: `part`, `popover`, `portal-host`. npm: `@floating-ui/dom@^1.8.1`.

## Components

- `FloatingPanel`: `open: boolean`, `anchor: RefObject<Reference>`, `onClose: () => void`, `children: ReactNode`, `className?: string`, `style?: CSSProperties`, `id?: string`, `role?: string`, `label?: string`, `placement?: Placement`, `gap?: number`, `holdsDraft?: boolean`, `takesFocus?: boolean`, `holdSide?: boolean`, `container?: PortalContainer`
  - `anchor`: An element, or a virtual one for a place in a text.
  - `holdsDraft`: A press outside does not close it, so what was typed is not lost.
  - `takesFocus`: For a panel opened from a menu, whose focus would otherwise go back to the button.
  - `holdSide`: For a panel whose height changes while it is open: it stays on the side it opened on.

## Types

- `Reference`: `HTMLElement | VirtualElement | null`
- `PortalContainer`: `HTMLElement | ShadowRoot`

## Sample

```tsx
import { FloatingPanel } from "./floating-panel";

<FloatingPanel
  open={open}
  anchor={trigger}
  onClose={() => setOpen(false)}
  label="Comment"
  takesFocus
>
  <div
    style={{
      display: "grid",
      gap: "var(--space-4)",
      width: 280,
      padding: "var(--space-6)",
    }}
  >
    <strong>Comment</strong>
    <span style={{ color: "var(--color-text-3)", fontSize: "var(--text-sm)" }}>
      Opened from a menu, it still takes the focus.
    </span>
  </div>
</FloatingPanel>;
```
