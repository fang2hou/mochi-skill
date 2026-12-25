# shimmer-text

A few words that say what is being worked on, with a soft white light passing over them until it is done. `--shimmer-color` gives it a colour of your own.

Not for: words that are to be noticed (`badge`, `notice`), text one reads at length.

```sh
bunx shadcn@latest add fang2hou/mochi-skill/shimmer-text
```

Files: `shimmer-text.tsx`, `shimmer-text.css`. Comes with: `part`.

## Components

- `ShimmerText`: `active?: boolean`; plus the props of `<span>` and `render`
  - `active`: Once it is over, the light fades where it is and the words stand as they are.

## Sample

```tsx
import { ShimmerText } from "./shimmer-text";

<ShimmerText>Reading the files</ShimmerText>;
```
