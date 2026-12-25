# error-bar

What failed in this place, and the way on.

Not for: advice or a state (`notice`), an error of one field (`field`).

```sh
bunx shadcn@latest add fang2hou/mochi-skill/error-bar
```

Files: `error-bar.tsx`, `error-bar.css`. Comes with: `badge`, `part`, `ui-text`.

## Components

- `ErrorBar`: `badge?: string`, `action?: ReactNode`; plus the props of `<div>` and `render`

## Sample

```tsx
import { ErrorBar } from "./error-bar";

<ErrorBar badge="オフライン">
  接続が戻るまで、変更はこの端末に保存されます
</ErrorBar>;
```
