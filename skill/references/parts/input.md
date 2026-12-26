# input

One line of text.

Not for: a search (`search-field`), a number (`number-field`), a title edited in its place (`inline-field`).

```sh
bunx shadcn@latest add fang2hou/mochi/input
```

Files: `input.tsx`. Comes with: `field-box`, `is-composing`, `part`. npm: `@base-ui/react@^1.10.0`.

## Components

- `Input`: `size?: FieldSize`, `leading?: ReactNode`, `trailing?: ReactNode`, `onEnter?: ( value: string, event: KeyboardEvent<HTMLInputElement>, ) => void`, `className?: string`, `style?: React.CSSProperties`, `inputClassName?: string`; plus the props of Base UI `Input`
  - `onEnter`: Enter that was meant for the field, not for the input method.
  - `className`: Both belong to the frame, `inputClassName` to the text in it.

## Types

- `FieldSize`: `"large" | "regular" | "small" | "compact"`

## Sample

```tsx
import { Input } from "./input";

<Input
  aria-label="Meeting name"
  placeholder="Name the meeting"
  style={{ width: 280 }}
/>;
```
