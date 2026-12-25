# empty-state

The place of a list with nothing in it, and the first step.

Not for: loading (`skeleton`), a failure (`error-bar`).

```sh
bunx shadcn@latest add fang2hou/mochi-skill/empty-state
```

Files: `empty-state.tsx`, `empty-state.css`. Comes with: `icon`, `part`. npm: `lucide-react@^1.91.0`.

## Components

- `EmptyState`: `icon?: LucideIcon`, `title: ReactNode`, `description?: ReactNode`, `actions?: ReactNode`; plus the props of `<div>`

## Sample

```tsx
import { FileText, Plus } from "lucide-react";
import { Button } from "./button";
import { EmptyState } from "./empty-state";
import { Icon } from "./icon";

<EmptyState
  icon={FileText}
  title="文書はまだありません"
  description="書いた文書はここに並びます。ファイルから取り込むこともできます。"
  actions={
    <>
      <Button tone="ghost">取り込む</Button>
      <Button tone="primary" leading={<Icon icon={Plus} />}>
        新規作成
      </Button>
    </>
  }
/>;
```
