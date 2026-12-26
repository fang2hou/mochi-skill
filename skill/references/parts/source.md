# source

Where a statement comes from: the small number in the sentence with its card (`SourceMark`), and the list under the answer (`SourceList`).

Not for: an ordinary link in a text (`preview-card`).

```sh
bunx shadcn@latest add fang2hou/mochi/source
```

Files: `source.tsx`, `source.css`. Comes with: `part`, `press`, `preview-card`, `ui-text`.

## Components

- `SourceMark`: `source: Source`, `number: number`, `side?: PreviewCardContentProps["side"]`, `label?: string`, `className?: string`, `style?: CSSProperties`
  - `number`: Its place in the list under the answer, from 1.
- `SourceList`: `sources: readonly Source[]`, `label?: string`; plus the props of `<section>`

## Types

- `Source`: `{ title: string; place: string; excerpt?: string; href?: string }`
- `PreviewCardContentProps`: `Readonly< Omit<ComponentProps<typeof BasePreviewCard.Popup>, "className"> > & { readonly className?: string; readonly side?: PositionerProps["side"]; readonly align?: PositionerProps["align"]; readonly sideOffset?: PositionerProps["sideOffset"]; readonly alignOffset?: PositionerProps["alignOffset"]; readonly anchor?: PositionerProps["anchor"]; readonly container?: PortalContainer | null; }`

## Sample

```tsx
import { SourceMark } from "./source";

<SourceMark number={1} source={policy} />;
```
