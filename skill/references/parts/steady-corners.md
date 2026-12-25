# steady-corners

Corners that keep their radius while a box is animated by Motion. The box is never lower than twice its radius.

```sh
bunx shadcn@latest add fang2hou/mochi-skill/steady-corners
```

Files: `steady-corners.ts`.

Also exports: `useSteadyCorners<T extends Element>( forwarded?: Ref<T>, ): { readonly ref: RefCallback<T>; readonly style: Corners | undefined }`.
