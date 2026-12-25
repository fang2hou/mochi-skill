# tooltip

The name or the shortcut of a control, on hover and focus.

Not for: anything the user must read, a link or a button (`popover`); `IconButton` has its tooltip already.

```sh
bunx shadcn@latest add fang2hou/mochi-skill/tooltip
```

Files: `tooltip.tsx`, `tooltip.css`. Comes with: `floating-placement`, `part`, `portal-host`. npm: `@base-ui/react@^1.10.0`.

## Components

- `TooltipProvider`: plus the props of Base UI `Tooltip.Provider`
- `TooltipRoot`: plus the props of Base UI `Tooltip.Root`
- `TooltipTrigger`: `className?: string`; plus the props of Base UI `Tooltip.Trigger`
- `TooltipContent`: `className?: string`, `side?: TooltipSide`, `align?: TooltipAlign`, `sideOffset?: PositionerProps["sideOffset"]`, `alignOffset?: PositionerProps["alignOffset"]`, `anchor?: PositionerProps["anchor"]`, `container?: PortalContainer | null`; plus the props of Base UI `Tooltip.Popup`
- `TooltipShortcut`: plus the props of `<span>`
- `Tooltip`: `label: ReactNode`, `children: ReactElement<Record<string, unknown>>`, `shortcut?: ReactNode`, `side?: TooltipSide`, `align?: TooltipAlign`, `delay?: number`, `disabled?: boolean`, `open?: boolean`, `defaultOpen?: boolean`, `onOpenChange?: TooltipRootProps["onOpenChange"]`, `className?: string`, `container?: PortalContainer | null`
  - `children`: The element the tooltip describes; it becomes the trigger and keeps its own props.

## Types

- `TooltipSide`: `NonNullable<PositionerProps["side"]>`
- `PositionerProps`: `ComponentProps<typeof Tooltip.Positioner>`
- `TooltipAlign`: `NonNullable<PositionerProps["align"]>`
- `PortalContainer`: `HTMLElement | ShadowRoot`
- `TooltipRootProps`: `Readonly< ComponentProps<typeof Tooltip.Root> >`

## Sample

```tsx
import { IconButton } from "./button";
import { Icon } from "./icon";
import { Tooltip, TooltipProvider } from "./tooltip";

<TooltipProvider>
  <div role="toolbar" aria-label="Formatting">
    {formats.map(([icon, label, shortcut]) => (
      <Tooltip key={label} label={label} shortcut={shortcut}>
        <IconButton label={label} tooltip={false} size="small">
          <Icon icon={icon} />
        </IconButton>
      </Tooltip>
    ))}
    <span />
    {lists.map(([icon, label, shortcut]) => (
      <Tooltip key={label} label={label} shortcut={shortcut}>
        <IconButton label={label} tooltip={false} size="small">
          <Icon icon={icon} />
        </IconButton>
      </Tooltip>
    ))}
  </div>
</TooltipProvider>;
```
