# minutes-since

The whole minutes since a moment, kept up to date.

```sh
bunx shadcn@latest add fang2hou/mochi-skill/minutes-since
```

Files: `minutes-since.tsx`. Comes with: `part`, `time-format`, `ui-text`, `use-now`.

## Components

- `MinutesSince`: `since: number`, `locale?: string`; plus the props of `<span>`
  - `locale`: For a part in another language than the page; without it the language of the page holds.
