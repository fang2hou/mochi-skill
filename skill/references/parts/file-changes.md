# file-changes

The files an agent changed, folder by folder, with the lines added and removed.

Not for: the files of a folder (`list`), files that go with a message (`attachment`).

```sh
bunx shadcn@latest add fang2hou/mochi-skill/file-changes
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
  files={[
    {
      path: "Contracts/2027/Service agreement.docx",
      added: 24,
      removed: 9,
    },
    {
      path: "Contracts/2027/Confidentiality agreement Harbour Works revised v4.docx",
      change: "added",
      added: 86,
    },
    { path: "Minutes/December meeting.md", added: 12, removed: 3 },
    {
      path: "Minutes/December meeting draft.md",
      change: "deleted",
      removed: 41,
    },
    { path: "This month.xlsx", added: 5 },
  ]}
  onOpenFile={(file) => setOpened(file.path)}
/>;
```
