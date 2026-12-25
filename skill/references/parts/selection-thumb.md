# selection-thumb

The ground that slides to the selected item in a control of your own. Until it is there the track has `data-ground-moves`: write the bold look for `[data-selected]:not([data-ground-moves] > *)`, and give the words `ui-ground-ink` with `--ink-off` and `--ink-on` on the item.

Not for: `tabs` and `segmented-control`; they have it.

```sh
bunx shadcn@latest add fang2hou/mochi-skill/selection-thumb
```

Files: `selection-thumb.tsx`, `selection-thumb.css`. Comes with: `glide`, `ground-arrival`, `press`. npm: `motion@^14.14.0`.

## Components

- `SelectionThumb`: `group?: string`
  - `group`: Tracks with the same name on different screens hand the background over to each other.

## Sample

```tsx
import { SelectionThumb } from "./selection-thumb";

<SelectionThumb group={group} />;
```
