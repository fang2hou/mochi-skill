# spoken-text

Text that comes with a voice: settled words in full ink, uncertain ones or those still to be said quieter.

```sh
bunx shadcn@latest add fang2hou/mochi/spoken-text
```

Files: `spoken-text.tsx`, `spoken-text.css`. Comes with: `part`.

## Components

- `SpokenText`: `text: string`, `rest?: string`; plus the props of `<span>`
  - `text`: What is settled: the words that were recognised for good, or those the agent has said.
  - `rest`: What follows it and is quieter: words still uncertain, or still to be said.
