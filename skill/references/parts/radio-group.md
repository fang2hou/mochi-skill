# radio-group

One of 2 to 5 options that need a sentence each.

Not for: options of one word (`segmented-control`).

```sh
bunx shadcn@latest add fang2hou/mochi-skill/radio-group
```

Files: `radio-group.tsx`, `radio-group.css`. Comes with: `part`. npm: `@base-ui/react@^1.10.0`.

## Components

- `RadioGroup`: `className?: string`; plus the props of Base UI `RadioGroup`
- `Radio`: `label?: string`, `className?: string`; plus the props of Base UI `Radio.Root`
  - `label`: Its name where no visible text stands beside it in a `Choice`.

## Sample

```tsx
import { Choice } from "./choice";
import { Radio, RadioGroup } from "./radio-group";

<RadioGroup defaultValue="all" aria-label="通知の範囲">
  <Choice control={<Radio value="all" />}>すべての更新</Choice>
  <Choice control={<Radio value="mention" />}>自分宛てのものだけ</Choice>
  <Choice control={<Radio value="none" />}>受け取らない</Choice>
  <Choice control={<Radio value="digest" disabled />}>1日1回まとめて</Choice>
</RadioGroup>;
```
