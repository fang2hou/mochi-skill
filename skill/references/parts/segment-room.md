# segment-room

Finds the places of the names in a row of `tabs` or a `segmented-control` that has little room, and keeps the chosen one in view.

```sh
npx shadcn@latest add fang2hou/mochi/segment-room
```

Files: `segment-room.ts`. Comes with: `glide`.

Also exports: `segmentRowClass`, `fitNames( names: readonly SegmentName[], gap: number, room: number, ): SegmentFit`, `fitSegments( row: HTMLElement, items: readonly HTMLElement[], ): void`, `scrollToSegment( { start, end }: { readonly start: number; readonly end: number }, at: number, room: number, hidden: number, ): number`, `showSegment( track: HTMLElement, place: { readonly start: number; readonly end: number }, glides: boolean, ): void`.
