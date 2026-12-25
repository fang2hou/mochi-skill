# preview-card

A look at what lies behind a link, on hover.

Not for: anything one has to press or cannot find elsewhere (`popover`).

```sh
bunx shadcn@latest add fang2hou/mochi-skill/preview-card
```

Files: `preview-card.tsx`, `preview-card.css`. Comes with: `floating-placement`, `part`, `portal-host`, `presence`. npm: `@base-ui/react@^1.10.0`.

## Components

- `PreviewCard`: plus the props of Base UI `PreviewCard.Root`
- `PreviewCardTrigger`: `className?: string`; plus the props of Base UI `PreviewCard.Trigger`
- `PreviewCardContent`: `className?: string`, `side?: PositionerProps["side"]`, `align?: PositionerProps["align"]`, `sideOffset?: PositionerProps["sideOffset"]`, `alignOffset?: PositionerProps["alignOffset"]`, `anchor?: PositionerProps["anchor"]`, `container?: PortalContainer | null`; plus the props of Base UI `PreviewCard.Popup`

## Types

- `PositionerProps`: `ComponentProps<typeof PreviewCard.Positioner>`
- `PortalContainer`: `HTMLElement | ShadowRoot`

## Sample

```tsx
import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardTrigger,
} from "./preview-card";

<PreviewCard open={open}>
  <PreviewCardTrigger href="#preview-card">{children}</PreviewCardTrigger>
  <PreviewCardContent side={side} align={align}>
    <SummaryCard summary={summary} />
  </PreviewCardContent>
</PreviewCard>;
```
