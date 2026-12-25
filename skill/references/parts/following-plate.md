# following-plate

The ground that follows the pointer and the one that slides to the current row, in a column of rows of your own; `PlateFaces` changes weight and ink along its edge.

Not for: `sidebar`; it has it. A row of segments or tabs (`selection-thumb`).

```sh
bunx shadcn@latest add fang2hou/mochi-skill/following-plate
```

Files: `following-plate.tsx`, `following-plate.css`. Comes with: `glide`, `part`, `plate-motion`, `press`. npm: `motion@^14.14.0`.

## Components

- `FollowingPlate`
- `PlateFaces`: `className?: string`, `children: ReactNode`
  - `className`: Lays the content out; both faces get it.

## Sample

```tsx
import { FollowingPlate } from "./following-plate";

<FollowingPlate />;
```
