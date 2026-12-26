# card

One subject on the page with a title, content and actions.

Not for: a card inside a card (`surface` or space), each row of a list (`list`).

```sh
bunx shadcn@latest add fang2hou/mochi/card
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
import { Card, CardDescription, CardHeader, CardTitle } from "./card";

<Card style={{ width: 360 }}>
  <CardHeader>
    <CardTitle>Minutes</CardTitle>
    <CardDescription>Updated 17 December</CardDescription>
  </CardHeader>
  Three decisions and five follow-ups. Everyone who attended can edit.
</Card>;
```
