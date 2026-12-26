# copy-button

A button that puts a text into the clipboard and draws a check, as an icon or with its word.

```sh
bunx shadcn@latest add fang2hou/mochi/copy-button
```

Files: `copy-button.tsx`, `copy-button.css`. Comes with: `feedback`, `icon`, `part`, `tooltip`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `CopyButton`: `text: string | (() => string)`, `tone?: "plain" | "quiet"`, `labelled?: boolean`, `label?: string`, `copyingLabel?: string`, `copiedLabel?: string`, `className?: string`, `style?: CSSProperties`
  - `text`: What lands in the clipboard; a function is asked at the press.
  - `labelled`: Shows the word beside the icon.
