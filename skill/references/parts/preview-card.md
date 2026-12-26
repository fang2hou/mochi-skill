# preview-card

A look at what lies behind a link, on hover: a mark that tells the kind, the title with one quiet line, a short text, then facts (`FactList`). Each is optional, and the card keeps the distances.

Not for: anything one has to press or cannot find elsewhere (`popover`); a `badge` for the kind, which the mark tells.

```sh
bunx shadcn@latest add fang2hou/mochi/preview-card
```

Files: `preview-card.tsx`, `preview-card.css`. Comes with: `facts`, `floating-placement`, `part`, `portal-host`, `presence`. npm: `@base-ui/react@^1.10.0`.

## Components

- `PreviewCard`: plus the props of Base UI `PreviewCard.Root`
- `PreviewCardTrigger`: `className?: string`; plus the props of Base UI `PreviewCard.Trigger`
- `PreviewCardContent`: `className?: string`, `side?: PositionerProps["side"]`, `align?: PositionerProps["align"]`, `sideOffset?: PositionerProps["sideOffset"]`, `alignOffset?: PositionerProps["alignOffset"]`, `anchor?: PositionerProps["anchor"]`, `container?: PortalContainer | null`; plus the props of Base UI `PreviewCard.Popup`
- `PreviewCardHead`: `mark?: ReactNode`; plus the props of `<div>`
  - `mark`: What kind of thing it is, at a glance: an `Avatar`, of the person or around an icon and named after the kind.
- `PreviewCardTitle`: plus the props of `<div>` and `render`
- `PreviewCardDetail`: `items: readonly ReactNode[]`; plus the props of `<span>`
- `PreviewCardText`: plus the props of `<div>` and `render`

## Types

- `PositionerProps`: `ComponentProps<typeof PreviewCard.Positioner>`
- `PortalContainer`: `HTMLElement | ShadowRoot`

## Sample

```tsx
<PreviewCard>
  <PreviewCardTrigger href="/notes/42">
    Notes on the new prices
  </PreviewCardTrigger>
  <PreviewCardContent>
    <PreviewCardHead
      mark={
        <Avatar name="Document">
          <Icon icon={FileText} size={20} />
        </Avatar>
      }
    >
      <PreviewCardTitle>Notes on the new prices</PreviewCardTitle>
      <PreviewCardDetail items={["Updated 19 Dec", "4 pages"]} />
    </PreviewCardHead>
    <PreviewCardText>
      Compares three options for the yearly discount.
    </PreviewCardText>
    <FactList
      items={[
        ["Author", "Maya Reed"],
        ["Comments", "2 open"],
      ]}
    />
  </PreviewCardContent>
</PreviewCard>
```
