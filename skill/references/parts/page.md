# page

The frame of a screen that fills the window, in columns; `EntryPage` for a single card.

```sh
bunx shadcn@latest add fang2hou/mochi/page
```

Files: `page.tsx`, `page.css`. Comes with: `part`.

## Components

- `Page`: plus the props of `<div>`
- `PageBody`: `columns?: string`, `leastColumn?: "narrow" | "regular" | "wide"`; plus the props of `<div>` and `render`
  - `columns`: The panes side by side, as `grid-template-columns`.
  - `leastColumn`: How much each pane needs to stand beside the others: 180, 240 or 320 px. With less they stand one under the other.
- `PageColumn`: plus the props of `<div>`
- `EntryPage`: plus the props of `<main>`

## Sample

```tsx
import { FolderOpen } from "lucide-react";
import { Card, CardHeader, CardTitle } from "./card";
import { Page, PageBody } from "./page";
import { PageHeader, PageTitle } from "./page-header";

<Page>
  <PageHeader>
    <PageTitle icon={FolderOpen} title="Spring launch" />
  </PageHeader>
  <PageBody>
    <Card>
      <CardHeader>
        <CardTitle>Notes</CardTitle>
      </CardHeader>
      The launch is planned for 10 March.
    </Card>
  </PageBody>
</Page>;
```
