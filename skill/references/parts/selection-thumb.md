# selection-thumb

The ground that slides to the selected item in a control of your own. Put it first in the track. Give the items `color: var(--ground-ink, var(--color-text-2))` and a radius, say another ink of theirs, such as that of a hover, in `--track-ink`, give the track `isolation: isolate`, and write the bold look for `[data-selected]`: the part holds it back until the ground is there.

Not for: `tabs` and `segmented-control`; they have it.

```sh
npx shadcn@latest add fang2hou/mochi/selection-thumb
```

Files: `selection-thumb.tsx`, `selection-thumb.css`. Comes with: `ground-arrival`, `plate-motion`, `press`, `segment-room`, `sliding-ground`, `together`.

## Components

- `SelectionThumb`: `group?: string`
  - `group`: Tracks with the same name on different screens hand the background over to each other.

## Sample

```tsx
import { SelectionThumb } from "./selection-thumb";

<SelectionThumb />;
```
