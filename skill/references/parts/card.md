# card

One subject on the page with a title, content and actions.

Not for: a card inside a card (`surface` or space), each row of a list (`list`).

```sh
bunx shadcn@latest add fang2hou/mochi-skill/card
```

Files: `card.tsx`, `card.css`. Comes with: `part`, `surface`.

## Components

- `Card`: `size?: "regular" | "large"`, `tone?: SurfaceTone`, `outlined?: boolean`; plus the props of `<div>` and `render`
- `CardHeader`: plus the props of `<div>` and `render`
- `CardTitle`: `trailing?: ReactNode`; plus the props of `<div>` and `render`
  - `trailing`: Beside the title, such as a badge or a count; it stays whole while the title truncates.
- `CardDescription`: plus the props of `<div>` and `render`
- `CardActions`: plus the props of `<div>` and `render`
- `CardFooter`: plus the props of `<footer>`

## Sample

```tsx
import { Pencil } from "lucide-react";
import { Badge } from "./badge";
import { IconButton } from "./button";
import {
  Card,
  CardActions,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./card";
import { Icon } from "./icon";

<Card>
  <CardHeader>
    <CardTitle trailing={<Badge tone="success">Shared</Badge>}>
      Minutes
    </CardTitle>
    <CardDescription>Updated 17 December</CardDescription>
    <CardActions>
      <IconButton label="Rename" tone="plain" size="small">
        <Icon icon={Pencil} />
      </IconButton>
    </CardActions>
  </CardHeader>
  Three decisions and five follow-ups. Everyone who attended can edit.
</Card>;
```
