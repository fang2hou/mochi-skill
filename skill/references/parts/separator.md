# separator

A line between groups that space alone does not part.

Not for: a mark between two words or facts (space, colour, a `chip`), a line between a header and its page.

```sh
bunx shadcn@latest add fang2hou/mochi/separator
```

Files: `separator.tsx`, `separator.css`. Comes with: `part`. npm: `@base-ui/react@^1.10.0`.

## Components

- `Separator`: `className?: string`; plus the props of Base UI `Separator`

## Sample

```tsx
import { Separator } from "./separator";

<Separator style={{ width: 360 }} />;
```
