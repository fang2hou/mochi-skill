# table

Records compared column by column.

Not for: rows that open something (`list`).

```sh
bunx shadcn@latest add fang2hou/mochi/table
```

Files: `table.tsx`, `table.css`. Comes with: `part`.

## Components

- `Table`: `fixed?: boolean`; plus the props of `<table>`
  - `fixed`: The columns keep their widths whatever the cells hold, so data that arrives moves nothing.
- `TableCaption`: plus the props of `<caption>`
- `TableHeader`: plus the props of `<thead>`
- `TableBody`: plus the props of `<tbody>`
- `TableFooter`: plus the props of `<tfoot>`
- `TableRow`: `highlighted?: boolean`; plus the props of `<tr>`
- `TableHead`: `numeric?: boolean`; plus the props of `<th>`
  - `numeric`: Figures line up at the end, digit under digit.
- `TableCell`: `numeric?: boolean`; plus the props of `<td>`
  - `numeric`: Figures line up at the end, digit under digit.

## Sample

```tsx
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./table";

<Table>
  <TableHeader>
    <TableRow>
      <TableHead>Name</TableHead>
      <TableHead>Role</TableHead>
      <TableHead>Based in</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableHead scope="row">Maya Collins</TableHead>
      <TableCell>Sales</TableCell>
      <TableCell>London</TableCell>
    </TableRow>
    <TableRow>
      <TableHead scope="row">James Porter</TableHead>
      <TableCell>Engineering</TableCell>
      <TableCell>Leeds</TableCell>
    </TableRow>
    <TableRow>
      <TableHead scope="row">Priya Shah</TableHead>
      <TableCell>Finance</TableCell>
      <TableCell>Bristol</TableCell>
    </TableRow>
  </TableBody>
</Table>;
```
