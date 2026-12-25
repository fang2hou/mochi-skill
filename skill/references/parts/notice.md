# notice

A lasting word about the page or the section it stands in.

Not for: news (`toast`), a failure with a way on (`error-bar`).

```sh
bunx shadcn@latest add fang2hou/mochi-skill/notice
```

Files: `notice.tsx`, `notice.css`. Comes with: `icon`, `part`, `surface`. npm: `lucide-react@^1.91.0`.

## Components

- `Notice`: `tone?: NoticeTone`, `icon?: LucideIcon | null`, `title?: ReactNode`, `actions?: ReactNode`; plus the props of `<div>` and `render`
  - `icon`: `null` draws none.
  - `actions`: Compact buttons. They go below the text when they would leave it too little room.

## Types

- `NoticeTone`: `"neutral" | "accent" | "ai" | "success" | "warning" | "danger"`

## Sample

```tsx
import { WifiOff } from "lucide-react";
import { Button } from "./button";
import { Notice } from "./notice";

<Notice
  tone="warning"
  title="オフラインです"
  icon={WifiOff}
  style={{ width }}
  actions={
    <>
      <Button tone="ghost" size="compact">
        閉じる
      </Button>
      <Button tone="ghost" size="compact">
        再接続
      </Button>
    </>
  }
>
  接続が戻ると、変更を自動で保存します。
</Notice>;
```
