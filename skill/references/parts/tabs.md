# tabs

Panels of one subject of which one is shown. A panel never decides the width: in a parent that shrinks to its content the row of tabs does, or the `width` you set.

Not for: a value (`segmented-control`), the pages of an app (links).

```sh
npx shadcn@latest add fang2hou/mochi/tabs
```

Files: `tabs.tsx`, `tabs.css`. Comes with: `exchange`, `exchange-layers`, `option-list`, `part`, `segment-room`, `segmented`, `selection-thumb`. npm: `@base-ui/react@^1.10.0`.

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

<Tabs defaultValue="digest" style={{ width: 420 }}>
  <TabsList label="Switch the view">
    <TabsTab value="list">Checklist</TabsTab>
    <TabsTab value="digest">Key points</TabsTab>
    <TabsTab value="talk">Transcript</TabsTab>
    <TabsTab value="memo">Notes</TabsTab>
  </TabsList>
  <TabsPanel value="list">
    Three things to confirm: the launch date, who does what, and how it connects
    to what exists.
  </TabsPanel>
  <TabsPanel value="digest">
    We agreed to send two quotes ahead of next month’s launch.
  </TabsPanel>
  <TabsPanel value="talk">
    It began with “Let us hear from the people who use it first.”
  </TabsPanel>
  <TabsPanel value="memo">Bring in the developers next time.</TabsPanel>
</Tabs>;
```
