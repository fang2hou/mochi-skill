# pane

A border around a part of a screen: an error in it leaves the rest working.

```sh
bunx shadcn@latest add fang2hou/mochi-skill/pane
```

Files: `pane.tsx`. Comes with: `button`, `card`, `error-bar`, `error-reports`, `page`, `toast`, `ui-text`.

## Components

- `Pane`: `id: string`, `children: () => ReactNode`, `onBroken?: () => void`, `onRetry?: () => void`, `name: string`, `frame: PaneFrame`, `message?: string | undefined`, `retryLabel?: string | undefined`
  - `id`: Names the pane in the log.
  - `children`: A function, so that what is worked out for this pane alone breaks this pane alone.
  - `name`: Names it to the user: 「…を表示できませんでした」.
  - `frame`: What stands around the notice: nothing where the pane lies in a card, or the frame the pane itself would have drawn. A dialog leaves a toast, and opening it again tries again. A function draws a frame only the app has.
  - `message`: Replaces the whole sentence.

## Types

- `PaneFrame`: `"bar" | "card" | "dialog" | "screen" | ((notice: ReactNode) => ReactNode)`

## Sample

```tsx
import { Pane } from "./pane";

<Pane id="usage" name="Usage" frame={frame} onRetry={() => setBroken(false)}>
  {() => <Usage broken={broken} />}
</Pane>;
```
