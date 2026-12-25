# collapsible

One part that opens and closes.

Not for: several of a kind (`accordion`).

```sh
bunx shadcn@latest add fang2hou/mochi-skill/collapsible
```

Files: `collapsible.tsx`, `collapsible.css`. Comes with: `icon`, `part`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`.

## Components

- `Collapsible`: `className?: string`; plus the props of Base UI `Collapsible.Root`
- `CollapsibleTrigger`: `trailing?: ReactNode`, `className?: string`; plus the props of Base UI `Collapsible.Trigger`
  - `trailing`: At the end of the line, such as a count.
- `CollapsiblePanel`: `className?: string`; plus the props of Base UI `Collapsible.Panel`

## Sample

```tsx
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./collapsible";

<Collapsible disabled>
  <CollapsibleTrigger trailing="0">Other</CollapsibleTrigger>
  <CollapsiblePanel>Nothing here</CollapsiblePanel>
</Collapsible>;
```
