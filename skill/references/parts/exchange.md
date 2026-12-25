# exchange

Content that is exchanged in one place: it fades over, the room glides to the new height, and what takes time shows its `skeleton`, neither too early nor too briefly.

Not for: panels under tabs (`tabs`; they have it), a label among a known few (`stable-text`), text that is being written.

```sh
bunx shadcn@latest add fang2hou/mochi-skill/exchange
```

Files: `exchange.tsx`, `exchange.css`. Comes with: `exchange-layers`, `part`.

## Components

- `Exchange`: `value: string | number | boolean`, `children?: ReactNode`, `loading?: boolean`, `skeleton?: ReactNode`, `inTurn?: boolean`, `glides?: boolean`; plus the props of `<div>`
  - `value`: Names the content. Another value exchanges it; under the same one it changes as ever.
  - `loading`: The content is on its way: the old one stays for a moment, then the skeleton comes.
  - `inTurn`: For a word, a figure or a label: the old one is gone before the new one comes, so the two are never read as one.
  - `glides`: Off where the box around it takes care of its own height.

Also exports: `layerClass`, `exchangedWord`.

## Sample

```tsx
import { Exchange } from "./exchange";
import { FactList } from "./facts";

<Exchange value={plan}>
  <FactList
    items={{
      light: [
        ["People", "1"],
        ["History", "30 days"],
      ],
      team: [
        ["People", "Up to 20"],
        ["History", "1 year"],
        ["Sharing", "Within the team"],
        ["Support", "Mail"],
      ],
      company: [
        ["People", "Any number"],
        ["History", "Unlimited"],
        ["Sharing", "Outside, too"],
      ],
    }[plan].map(([name, value]) => [
      name,
      <span key={name} className={exchangedWord}>
        {value}
      </span>,
    ])}
  />
</Exchange>;
```
