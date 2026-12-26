# ground-arrival

The way of a ground that slides, frame by frame, when it lies under the chosen item, which turns bold then, and how much of the letters it covers.

```sh
bunx shadcn@latest add fang2hou/mochi/ground-arrival
```

Files: `ground-arrival.ts`.

Also exports: `courseFrames({ ms, at }: Course): readonly Stretch[]`, `arrivalMs(course: Course, place: Stretch): number`, `coverOf(ground: Stretch, letters: Stretch): number`, `plainUntilArrival( item: HTMLElement, other: HTMLElement | undefined, ms: number, ): readonly Animation[]`.
