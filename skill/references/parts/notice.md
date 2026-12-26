# notice

A lasting word about the page or the section it stands in.

Not for: news (`toast`), a failure with a way on (`error-bar`).

```sh
npx shadcn@latest add fang2hou/mochi/notice
```

Files: `notice.tsx`, `notice.css`. Comes with: `agent-icons`, `icon`, `part`, `surface`. npm: `lucide-react@^1.91.0`.

## Components

- `Notice`: `tone?: NoticeTone`, `icon?: LucideIcon | null`, `title?: ReactNode`, `actions?: ReactNode`; plus the props of `<div>` and `render`
  - `icon`: `null` draws none.
  - `actions`: Compact buttons. They go below the text when they would leave it too little room.

## Types

- `NoticeTone`: `"neutral" | "accent" | "ai" | "success" | "warning" | "danger"`

## Sample

```tsx
import { Notice } from "./notice";

<Notice style={{ width: 640 }}>You can only read this document</Notice>;
```
