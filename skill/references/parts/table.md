# table

Records compared column by column.

Not for: rows that open something (`list`).

```sh
bunx shadcn@latest add fang2hou/mochi-skill/table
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
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableRow,
} from "./table";

<Table fixed>
  <TableCaption>Tax included</TableCaption>
  <Heads />
  <TableBody>
    {months.map(([month, count, minutes, cost], index) => (
      <TableRow key={month} highlighted={index === 2}>
        <TableHead scope="row">{month}</TableHead>
        <TableCell numeric>{count}</TableCell>
        <TableCell numeric>{minutes}</TableCell>
        <TableCell numeric>{cost}</TableCell>
      </TableRow>
    ))}
  </TableBody>
  <TableFooter>
    <TableRow>
      <TableHead scope="row">Total</TableHead>
      <TableCell numeric>131</TableCell>
      <TableCell numeric>5,805</TableCell>
      <TableCell numeric>¥38,650</TableCell>
    </TableRow>
  </TableFooter>
</Table>;
```
