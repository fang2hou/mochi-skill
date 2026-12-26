# composer

The box in which one writes to an agent: grows, takes tools and files, also pasted or dropped, sends with Enter, and its send button becomes stop while the agent works.

Not for: a comment or a field in a form (`textarea`).

```sh
bunx shadcn@latest add fang2hou/mochi/composer
```

Files: `composer.tsx`, `composer.css`. Comes with: `button`, `composer-keys`, `icon`, `part`, `textarea`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `Composer`: `onSend: (value: string) => void`, `working?: boolean`, `onStop?: () => void`, `attachments?: ReactNode`, `onFiles?: (files: readonly File[]) => void`, `tools?: ReactNode`, `sendable?: boolean`, `label?: string`, `sendLabel?: string`, `stopLabel?: string`, `dropLabel?: string`, `value?: string`, `defaultValue?: string`, `onValueChange?: (value: string) => void`, `minRows?: number`, `maxRows?: number`, `className?: string`, `style?: CSSProperties`, `inputClassName?: string`; plus the props of `<textarea>`
  - `onSend`: Enter or the button. Text of its own is cleared by the composer; with `value` the caller clears it.
  - `working`: The agent works: the button stops it, and Enter waits.
  - `attachments`: An `AttachmentList` over the text.
  - `onFiles`: Files pasted into the text or dropped on the box. Without it the browser does what it always does.
  - `tools`: At the start of the row below: attach a file, a menu.
  - `sendable`: Says whether there is something to send when it is not the text, such as a file, or when a file is still on its way.
  - `minRows`: Grows with its text from `minRows` to `maxRows`, then scrolls.

## Sample

```tsx
import { Composer } from "./composer";

<Composer
  maxRows={5}
  defaultValue={
    "I’m preparing for next week’s sales meeting.\nPlease add up last month’s sales by region and compare them with the same month last year.\nThe north had two very large contracts, so show the figures without those as well.\nKeep the table to one page, with all amounts in thousands.\nThen think of three questions our director is likely to ask, with a short answer to each."
  }
  onSend={(text) => console.log(text)}
  style={{ width: 640 }}
/>;
```
