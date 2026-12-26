# soft-ground

The way of the grounds of a list, known before it begins: the soft one of the current row, the one under the pointer that it covers, and the row at a height.

```sh
npx shadcn@latest add fang2hou/mochi/soft-ground
```

Files: `soft-ground.ts`.

Also exports: `rowAt(rows: readonly Span[], y: number): number | undefined`, `forceOf`, `heightOf`, `middleOf`, `rowsBetween`, `resting`, `groundCourse( from: GroundState, goal: GroundGoal, ): GroundCourse`, `stateAt({ states }: GroundCourse, ms: number)`, `nearStart(from: Span, goal: Span): MovingSpan | undefined`, `arrivalMs({ states, ms }: GroundCourse, goal: Span): number`, `coverOf`, `widthOf( { current, force }: GroundState, height: number, width: number, ): number`, `leanOf`, `uncovered( { current, hover }: GroundState, goal: Span | undefined, most: number, ): Uncovered`, `groundShape( span: Span, to: Span, { radius, across, width }: GroundSize, lean = 0, )`.
