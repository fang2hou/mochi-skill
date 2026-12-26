# file-changes

The files an agent changed, folder by folder, with the lines added and removed.

Not for: the files of a folder (`list`), files that go with a message (`attachment`).

```sh
bunx shadcn@latest add fang2hou/mochi/file-changes
```

Files: `file-changes.tsx`, `file-changes.css`. Comes with: `collapsible`, `file-name`, `file-tree`, `icon`, `locale`, `part`, `press`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `FileChanges`: `files: readonly ChangedFile[]`, `title?: string`, `onOpenFile?: (file: ChangedFile) => void`; plus the props of `<section>`
  - `onOpenFile`: Shows what changed in it, in a drawer or beside.

## Types

- `ChangedFile`: `{ path: string; change?: "added" | "edited" | "deleted"; added?: number; removed?: number }`

## Sample

```tsx
import { FileChanges } from "./file-changes";

<FileChanges
  style={{ width: 560 }}
  files={[
    { path: "site/pages/contact/form.tsx", added: 38, removed: 12 },
    { path: "site/pages/contact/thanks.tsx", change: "added", added: 27 },
    { path: "site/styles/form.css", added: 9, removed: 4 },
  ]}
/>;
```
