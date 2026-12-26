# textarea

Several lines; it grows with its content.

```sh
bunx shadcn@latest add fang2hou/mochi/textarea
```

Files: `textarea.tsx`, `textarea.css`. Comes with: `field-box`, `is-composing`, `part`, `scroll-area`. npm: `@base-ui/react@^1.10.0`.

## Components

- `Textarea`: `value?: string`, `defaultValue?: string`, `onValueChange?: (value: string) => void`, `minRows?: number`, `maxRows?: number`, `head?: ReactNode`, `cover?: ReactNode`, `foot?: ReactNode`, `onSubmit?: (value: string) => void`, `className?: string`, `style?: CSSProperties`, `inputClassName?: string`; plus the props of `<textarea>`
  - `minRows`: Grows with its text from `minRows` to `maxRows`, then scrolls.
  - `head`: Over the text, such as the files that go with it.
  - `cover`: Shown in the place of the text, line for line, while the field itself is `inert`.
  - `foot`: A row under the text for a count, a hint or buttons.
  - `onSubmit`: Ctrl+Enter or ⌘+Enter, never while an input method is converting.

## Sample

```tsx
import { Textarea } from "./textarea";

<Textarea
  aria-label="Notes"
  placeholder="Write down what you notice"
  style={{ width: 440 }}
/>;
```
