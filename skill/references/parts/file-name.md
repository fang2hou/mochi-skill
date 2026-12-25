# file-name

The kind of a file, its size in words, and its name cut so that the extension stays.

```sh
bunx shadcn@latest add fang2hou/mochi-skill/file-name
```

Files: `file-name.ts`. Comes with: `locale`.

Also exports: `fileKindOf`, `cutFileName( name: string, ): readonly [start: string, end: string]`, `formatFileSize(bytes: number, locale = "ja"): string`.
