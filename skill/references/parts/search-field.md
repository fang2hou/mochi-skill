# search-field

A text that filters or searches, with a clear button.

```sh
bunx shadcn@latest add fang2hou/mochi/search-field
```

Files: `search-field.tsx`, `search-field.css`. Comes with: `field-box`, `icon`, `input`, `is-composing`, `part`, `press`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `SearchField`: `label?: string`, `clearLabel?: string`, `value?: string`, `defaultValue?: string`, `onValueChange?: (value: string) => void`, `size?: FieldSize`, `onEnter?: ( value: string, event: KeyboardEvent<HTMLInputElement>, ) => void`, `className?: string`, `style?: React.CSSProperties`, `inputClassName?: string`; plus the props of Base UI `Input`
  - `onEnter`: Enter that was meant for the field, not for the input method.
  - `className`: Both belong to the frame, `inputClassName` to the text in it.

## Types

- `FieldSize`: `"large" | "regular" | "small" | "compact"`

## Sample

```tsx
import { SearchField } from "./search-field";

<SearchField style={{ width: 260 }} />;
```
