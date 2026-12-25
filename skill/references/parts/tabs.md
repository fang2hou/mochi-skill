# tabs

Panels of one subject of which one is shown.

Not for: a value (`segmented-control`), the pages of an app (links).

```sh
bunx shadcn@latest add fang2hou/mochi-skill/tabs
```

Files: `tabs.tsx`, `tabs.css`. Comes with: `option-list`, `part`, `segmented`, `selection-thumb`. npm: `@base-ui/react@^1.10.0`.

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
  <TabsList label="表示の切り替え" size="compact">
    <TabsTab value="list">確認リスト</TabsTab>
    <TabsTab value="digest">要点</TabsTab>
    <TabsTab value="talk" disabled>
      文字起こし
    </TabsTab>
  </TabsList>
  <TabsPanel value="list">3件の確認事項があります。</TabsPanel>
  <TabsPanel value="digest">要点は会議のあとに届きます。</TabsPanel>
</Tabs>;
```
