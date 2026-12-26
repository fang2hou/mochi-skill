# spinner

The turning mark for work without a known end, in the text colour and the sizes of the icons: in a button, a badge, a field, an empty state.

Not for: content whose shape is known (`skeleton`), work that can be measured (`progress-bar`), a press on a button (`feedback` brings it).

```sh
bunx shadcn@latest add fang2hou/mochi/spinner
```

Files: `spinner.tsx`, `spinner.css`. Comes with: `icon`, `part`.

## Components

- `Spinner`: `size?: IconSize`, `label?: string`; plus the props of `<svg>`
  - `label`: Only where no words beside it say what is being waited for.

## Types

- `IconSize`: `12 | 14 | 16 | 20 | 24`

## Sample

```tsx
import { Spinner } from "./spinner";

<Spinner size={20} label="Loading" />;
```
