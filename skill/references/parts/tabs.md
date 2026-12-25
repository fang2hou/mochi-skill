# tabs

Panels of one subject of which one is shown.

Not for: a value (`segmented-control`), the pages of an app (links).

```sh
bunx shadcn@latest add fang2hou/mochi-skill/tabs
```

Files: `tabs.tsx`, `tabs.css`. Comes with: `exchange`, `exchange-layers`, `option-list`, `part`, `segmented`, `selection-thumb`. npm: `@base-ui/react@^1.10.0`.

## Components

- `Tabs`: `value?: Value`, `defaultValue?: Value`, `onValueChange?: (value: Value) => void`, `className?: string`; plus the props of Base UI `Tabs.Root`
- `TabsList`: `label: string`, `size?: SegmentedSize`, `fill?: boolean`, `thumbGroup?: string`, `className?: string`; plus the props of Base UI `Tabs.List`
  - `thumbGroup`: Lists with the same name on different screens let the background glide from one to the other.
- `TabsTab`: `className?: string`; plus the props of Base UI `Tabs.Tab`
- `TabsPanel`: `className?: string`; plus the props of Base UI `Tabs.Panel`

## Types

- `SegmentedSize`: `"large" | "regular" | "compact"`

## Sample

```tsx
import { Tabs, TabsList, TabsPanel, TabsTab } from "./tabs";

<Tabs defaultValue="list">
  <TabsList label="Switch the view" size="compact">
    <TabsTab value="list">Checklist</TabsTab>
    <TabsTab value="digest">Key points</TabsTab>
    <TabsTab value="talk" disabled>
      Transcript
    </TabsTab>
  </TabsList>
  <TabsPanel value="list">There are three things to confirm.</TabsPanel>
  <TabsPanel value="digest">The key points arrive after the meeting.</TabsPanel>
</Tabs>;
```
