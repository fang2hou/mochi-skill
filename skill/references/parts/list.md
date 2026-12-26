# list

Rows that open something, with a state and actions of their own.

Not for: figures to compare (`table`).

```sh
npx shadcn@latest add fang2hou/mochi/list
```

Files: `list.tsx`, `list.css`. Comes with: `column-room`, `following-plate`, `icon`, `part`, `press`. npm: `lucide-react@^1.91.0`.

## Components

- `List`: `divided?: boolean`, `size?: "regular" | "compact"`, `following?: boolean`, `columns?: string`, `actions?: number`, `arrow?: boolean`; plus the props of `<ul>`
  - `divided`: Lines between the rows, for long lists of records; otherwise a small gap.
  - `following`: For the places of an app: one ground slides to the chosen row and one follows the pointer, as in the sidebar. Keep 4 px free at both sides.
  - `columns`: The columns every row and the head share, as `grid-template-columns`. Without them the parts of a row follow each other. The first column that stretches is the title: it stays readable, and where there is too little room the last columns go one after another, so the least important one stands last.
  - `actions`: How many compact icon buttons a row can show. Their slot is kept free in every row, so nothing lies under them.
  - `arrow`: Every row ends in an arrow: it opens something.
- `ListHead`: `columns?: string`, `actions?: number`, `arrow?: boolean`; plus the props of `<div>`
  - `columns`: The columns every row and the head share, as `grid-template-columns`. Without them the parts of a row follow each other. The first column that stretches is the title: it stays readable, and where there is too little room the last columns go one after another, so the least important one stands last.
  - `actions`: How many compact icon buttons a row can show. Their slot is kept free in every row, so nothing lies under them.
  - `arrow`: Every row ends in an arrow: it opens something.
- `ListItem`: `leaving?: boolean`; plus the props of `<li>`
  - `leaving`: The row has been removed and closes; take it out of the list after `listLeaveMs`.
- `ListRow`: `selected?: boolean`, `busy?: boolean`; plus the props of `<button>` and `render`
  - `busy`: Its content is on its way.
- `ListRowActions`: `always?: boolean`; plus the props of `<div>` and `render`
- `ListText`: `title: ReactNode`, `description?: ReactNode`, `count?: ReactNode`; plus the props of `<span>`
  - `count`: How many wait there. It goes before the title would be cut, and is a dot at the mark where the panel is a rail.
- `ListCell`: plus the props of `<span>`
- `ListLabel`: plus the props of `<div>`

Also exports: `listLeaveMs`.

## Sample

```tsx
import { List, ListItem, ListRow, ListText } from "./list";

<List style={{ width: 320 }}>
  <ListItem>
    <ListRow>
      <ListText title="Maya Reed" description="Planning" />
    </ListRow>
  </ListItem>
  <ListItem>
    <ListRow>
      <ListText title="Owen Clarke" description="Engineering" />
    </ListRow>
  </ListItem>
  <ListItem>
    <ListRow>
      <ListText title="Ines Duarte" description="Communications" />
    </ListRow>
  </ListItem>
</List>;
```
