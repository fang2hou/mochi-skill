# button-pair

Two actions of one level whose place may get narrow.

Not for: the two buttons at the foot of a dialog (`DialogFooter`).

```sh
bunx shadcn@latest add fang2hou/mochi-skill/button-pair
```

Files: `button-pair.tsx`, `button-pair.css`. Comes with: `button`, `button-pair-layout`, `glide`, `icon`. npm: `lucide-react@^1.91.0`, `motion@^14.14.0`.

## Components

- `ButtonPair`: `first: PairButton`, `second: PairButton`

## Types

- `PairButton`: `{ label: string; icon: LucideIcon; tone: ButtonTone; className?: string }`

## Sample

```tsx
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonPair } from "./button-pair";

<ButtonPair
  first={{ label: "Back to the list", icon: ArrowLeft, tone: "ghost" }}
  second={{ label: "Start meeting", icon: ArrowRight, tone: "primary" }}
/>;
```
