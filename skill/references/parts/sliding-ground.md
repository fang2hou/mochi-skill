# sliding-ground

One element that slides to a place of any length by its transform, keeps its corners, and goes on from its place and at its speed when it is sent elsewhere.

```sh
bunx shadcn@latest add fang2hou/mochi-skill/sliding-ground
```

Files: `sliding-ground.ts`. Comes with: `glide`, `ground-arrival`, `plate-motion`.

## Components

- `GroundRide`
- `SlidingGround`

Also exports: `groundShape({ start, end }: Stretch, to: Stretch)`, `plainUntilArrival( item: HTMLElement, other: HTMLElement | undefined, place: Stretch, course: Course, ): readonly Animation[]`.
