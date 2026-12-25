# scroll-area

Everything that scrolls, with its fades and its own bar.

Not for: the body of a dialog, a menu or a select; they scroll by themselves.

```sh
bunx shadcn@latest add fang2hou/mochi-skill/scroll-area
```

Files: `scroll-area.tsx`, `scroll-area.css`. Comes with: `part`.

## Components

- `ScrollArea`: `viewportRef?: Ref<HTMLDivElement>`, `viewportClassName?: string`, `viewportProps?: HTMLAttributes<HTMLDivElement>`, `header?: ReactNode`, `horizontal?: boolean`, `steady?: boolean`, `children: ReactNode`; plus the props of `<div>`
  - `header`: Lies above the content and outside what scrolls vertically, so a bounce at either end leaves it in place.

## Sample

```tsx
import { ScrollArea } from "./scroll-area";

<ScrollArea>
  {paragraphs.slice(0, count).map((text) => (
    <p key={text}>{text}</p>
  ))}
</ScrollArea>;
```
