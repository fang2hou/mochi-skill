# page

The frame of a screen that fills the window, in columns; `EntryPage` for a single card.

```sh
bunx shadcn@latest add fang2hou/mochi-skill/page
```

Files: `page.tsx`, `page.css`. Comes with: `part`.

## Components

- `Page`: plus the props of `<div>`
- `PageBody`: `columns?: string`; plus the props of `<div>` and `render`
  - `columns`: The panes side by side, as `grid-template-columns`.
- `PageColumn`: plus the props of `<div>`
- `EntryPage`: plus the props of `<main>`

## Sample

```tsx
import { Card, CardHeader, CardTitle } from "./card";
import { PageColumn } from "./page";
import { StatGroup, StatTile } from "./stat-tile";

<PageColumn>
  <Card>
    <CardHeader>
      <CardTitle>進み具合</CardTitle>
    </CardHeader>
    <StatGroup>
      <StatTile label="完了" value="12" unit="件" main />
      <StatTile label="残り" value="8" unit="件" />
    </StatGroup>
  </Card>
  <Card data-fill="">
    <CardHeader>
      <CardTitle>メモ</CardTitle>
    </CardHeader>
    公開日は3月10日を予定しています。
  </Card>
</PageColumn>;
```
