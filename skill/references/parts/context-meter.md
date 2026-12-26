# context-meter

How much of the room of a conversation is used: a small ring for the row of a `composer`, with the parts on hover or press.

Not for: any other share of a limit (`meter`).

```sh
bunx shadcn@latest add fang2hou/mochi/context-meter
```

Files: `context-meter.tsx`, `context-meter.css`. Comes with: `context-use`, `facts`, `meter`, `part`, `press`, `preview-card`, `ui-text`.

## Components

- `ContextMeter`: `used: number`, `limit: number`, `parts?: readonly (readonly [name: string, amount: number])[]`, `note?: ReactNode`, `label?: string`, `side?: PreviewCardContentProps["side"]`, `align?: PreviewCardContentProps["align"]`, `className?: string`, `style?: CSSProperties`
  - `parts`: What takes the room: the conversation, files, instructions.
  - `note`: Under the parts, such as what to do when little is left.

## Types

- `PreviewCardContentProps`: `Readonly< Omit<ComponentProps<typeof BasePreviewCard.Popup>, "className"> > & { readonly className?: string; readonly side?: PositionerProps["side"]; readonly align?: PositionerProps["align"]; readonly sideOffset?: PositionerProps["sideOffset"]; readonly alignOffset?: PositionerProps["alignOffset"]; readonly anchor?: PositionerProps["anchor"]; readonly container?: PortalContainer | null; }`

## Sample

```tsx
import { ContextMeter } from "./context-meter";

<ContextMeter
  align="start"
  used={84_000}
  limit={200_000}
  parts={[
    ["The conversation so far", 46_000],
    ["Attached files", 32_000],
    ["Standing instructions", 6000],
  ]}
/>;
```
