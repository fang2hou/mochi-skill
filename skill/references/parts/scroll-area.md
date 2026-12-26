# scroll-area

Everything that scrolls, with its fades and its own bar.

Not for: the body of a dialog (`DialogScroll`), a menu or a select, which scroll by themselves.

```sh
npx shadcn@latest add fang2hou/mochi/scroll-area
```

Files: `scroll-area.tsx`, `scroll-area.css`. Comes with: `part`, `scroll-fade`, `together`.

## Components

- `ScrollArea`: `viewportRef?: Ref<HTMLDivElement>`, `viewportClassName?: string`, `viewportProps?: HTMLAttributes<HTMLDivElement>`, `header?: ReactNode`, `horizontal?: boolean`, `children: ReactNode`; plus the props of `<div>`
  - `header`: Lies above the content and outside what scrolls vertically, so a bounce at either end leaves it in place.

## Sample

```tsx
import { Badge } from "./badge";
import { ScrollArea } from "./scroll-area";

<ScrollArea horizontal>
  <div
    style={{
      display: "flex",
      gap: "var(--group-gap)",
      width: "max-content",
    }}
  >
    <Badge>New ordering system</Badge>
    <Badge>Rework of the store app</Badge>
    <Badge>Moving the intranet</Badge>
    <Badge>Building an analytics base</Badge>
    <Badge>Booking site in more languages</Badge>
    <Badge>Review of time tracking</Badge>
    <Badge>Paperless invoices</Badge>
    <Badge>Automatic stock updates</Badge>
  </div>
</ScrollArea>;
```
