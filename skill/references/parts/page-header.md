# page-header

The bar over a screen: where one is, its name, its actions.

```sh
bunx shadcn@latest add fang2hou/mochi-skill/page-header
```

Files: `page-header.tsx`, `page-header.css`. Comes with: `button`, `icon`, `inline-field`, `part`, `skeleton`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `PageHeader`: plus the props of `<header>`
- `PageHeaderNav`: plus the props of `<nav>`
- `PageHeaderActions`: plus the props of `<div>`
- `PageTitle`: `icon?: LucideIcon`, `title: string | undefined`, `placeholder?: string`, `status?: ReactNode`, `onRename?: (title: string) => void`, `renameLabel?: string`, `fieldLabel?: string`, `maxLength?: number`; plus the props of `<div>`
  - `title`: undefined while it loads.
  - `placeholder`: Stands in for an empty title.
  - `status`: Beside the title, such as a badge; it stays whole while the title truncates.
  - `onRename`: With it the title can be edited in place.

## Sample

```tsx
import { BookOpen } from "lucide-react";
import { Button } from "./button";
import { PageHeader, PageHeaderNav, PageTitle } from "./page-header";

<PageHeader>
  <PageTitle icon={BookOpen} title="Knowledge" />
  <PageHeaderNav aria-label="Switch the page">
    <Button tone="quiet" size="small">
      All
    </Button>
  </PageHeaderNav>
  <Actions />
</PageHeader>;
```
