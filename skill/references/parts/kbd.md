# kbd

A key or a shortcut in a text or at the end of a row.

```sh
bunx shadcn@latest add fang2hou/mochi-skill/kbd
```

Files: `kbd.tsx`, `kbd.css`. Comes with: `part`.

## Components

- `Kbd`: plus the props of `<span>` and `render`
- `Shortcut`: `keys: readonly string[]`; plus the props of `<span>` and `render`
  - `keys`: Names such as "mod", which is ⌘ on Apple devices and Ctrl elsewhere; any other key stands as written.

## Sample

```tsx
import { Kbd } from "./kbd";

<Kbd key={key}>{key}</Kbd>;
```
