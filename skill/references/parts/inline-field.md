# inline-field

Text that is read first and edited in its own place: a title, a name.

Not for: a form (`input` in a `field`).

```sh
bunx shadcn@latest add fang2hou/mochi-skill/inline-field
```

Files: `inline-field.tsx`, `inline-field.css`. Comes with: `is-composing`, `part`.

## Components

- `InlineField`: `id?: string`, `label?: string`, `initial: string`, `placeholder?: string`, `maxLength?: number`, `focusOnMount?: boolean`, `selectAll?: boolean`, `singleLine?: boolean`, `saveOnBlur?: boolean`, `className?: string`, `ref?: Ref<HTMLTextAreaElement>`, `onValueChange?: (value: string) => void`, `onSave?: (value: string) => void`, `onCancel?: () => void`

## Sample

```tsx
import { InlineField } from "./inline-field";

<InlineField
  label={name}
  initial={text}
  singleLine={singleLine}
  selectAll={selectAll}
  onSave={(next) => {
    setEditing(false);
    if (next.trim() !== "") setText(next.trim());
  }}
  onCancel={() => setEditing(false)}
/>;
```
