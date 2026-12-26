# soft-shape

Closed curves without a corner, as the `d` of a path: the outline of the mochi and what lies at one distance around it, and ovals whose halves move on their own.

```sh
bunx shadcn@latest add fang2hou/mochi/soft-shape
```

Files: `soft-shape.ts`.

Also exports: `pathOf(curve: Curve, pieces: number): string`, `mochiWidth`, `mochiHeight`, `mochi({ wide, tall, out }: Swelling = asItIs): Curve`, `oval(middle: Point, { wide, over, under }: Oval): Curve`.
