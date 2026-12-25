# selection-thumb

The ground that slides to the selected item in a control of your own. Put it first in the track. It carries the items once more in its own ink, so give them `color: var(--ground-ink, var(--color-text-2))` and a radius, `isolation: isolate` to the track, and write the bold look for `[data-selected]:not([data-awaits-ground])`: that is on the item until the ground is there. The copies are hidden from screen readers and from the pointer, but a selector for all items finds them too: ask for the children of the track.

Not for: `tabs` and `segmented-control`; they have it.

```sh
bunx shadcn@latest add fang2hou/mochi-skill/selection-thumb
```

Files: `selection-thumb.tsx`, `selection-thumb.css`. Comes with: `glide`, `ground-arrival`, `ground-copy`, `ground-window`, `press`, `thumb-course`.

## Components

- `SelectionThumb`: `group?: string`
  - `group`: Tracks with the same name on different screens hand the background over to each other.

## Sample

```tsx
import { SelectionThumb } from "./selection-thumb";

<SelectionThumb group={group} />;
```
