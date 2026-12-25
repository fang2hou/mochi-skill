# lazy-code

A heavy part loaded on hover or in idle time, without a flash.

```sh
bunx shadcn@latest add fang2hou/mochi-skill/lazy-code
```

Files: `lazy-code.ts`. Comes with: `error-reports`.

Also exports: `lazyCode<T>(load: () => Promise<T>): LazyCode<T>`, `useLazyCode<T>(code: LazyCode<T>): T | undefined`.
