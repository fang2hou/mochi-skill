# code-block

Code with its file name and a copy button (`CodeBlock`), and a command in one line (`CodeCommand`).

Not for: a key or a shortcut (`kbd`), code one can edit.

```sh
bunx shadcn@latest add fang2hou/mochi-skill/code-block
```

Files: `code-block.tsx`, `code-block.css`. Comes with: `copy-button`, `part`, `scroll-area`, `ui-text`.

## Components

- `CodeBlock`: `code: string`, `fileName?: string`, `children?: ReactNode`, `maxRows?: number`, `label?: string`, `copyLabel?: string`; plus the props of `<figure>`
  - `code`: What is shown and copied.
  - `children`: The same code painted by a highlighter of yours; `data-kind` on its spans (keyword, string, comment, constant, name) takes the colours of the tokens.
  - `maxRows`: Higher code scrolls inside.
  - `label`: For a screen reader, where no file name says what it is.
- `CodeCommand`: `command: string`, `label?: string`, `copyLabel?: string`; plus the props of `<div>`
  - `label`: For a screen reader, where no file name says what it is.

## Sample

```tsx
import { CodeBlock } from "./code-block";

<CodeBlock
  fileName="overdue-invoices.sql"
  code={`${"-- Invoices more than 30 days overdue, the largest first"}\n${query}`}
/>;
```
