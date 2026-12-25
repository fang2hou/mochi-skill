# selection-thumb

The ground that slides to the selected item in a control of your own.

Not for: `tabs` and `segmented-control`; they have it.

```sh
bunx shadcn@latest add fang2hou/mochi-skill/selection-thumb
```

Files: `selection-thumb.tsx`, `selection-thumb.css`. Comes with: `glide`, `press`. npm: `motion@^14.14.0`.

## Components

- `SelectionThumb`: `group?: string`
  - `group`: Tracks with the same name on different screens hand the background over to each other.

## Sample

```tsx
import { SelectionThumb } from "./selection-thumb";

<SelectionThumb group={group} />;
```
