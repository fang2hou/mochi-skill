# following-plate

The ground that follows the pointer and the one that slides to the current row, in a column of rows of your own. A row turns bold and takes the ink once the plate lies under it; `ui-bold-room` with `data-text` keeps the room of a bold name.

Not for: `sidebar`; it has it. A row of segments or tabs (`selection-thumb`).

```sh
bunx shadcn@latest add fang2hou/mochi-skill/following-plate
```

Files: `following-plate.tsx`, `following-plate.css`. Comes with: `glide`, `ground-arrival`, `plate-motion`, `press`. npm: `motion@^14.14.0`.

## Components

- `FollowingPlate`

## Sample

```tsx
import { FollowingPlate } from "./following-plate";

<FollowingPlate />;
```
