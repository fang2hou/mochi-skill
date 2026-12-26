# composer

The box in which one writes to an agent: grows, takes tools and files, also pasted or dropped, sends with Enter, and its send button becomes stop while the agent works. With `onQueue` one writes on meanwhile (`message-queue`), `voice` and `row` take `dictation`, and `onTalk` starts a `voice-conversation` from the empty box.

Not for: a comment or a field in a form (`textarea`).

```sh
bunx shadcn@latest add fang2hou/mochi/composer
```

Files: `composer.tsx`, `composer.css`. Comes with: `button`, `composer-keys`, `icon`, `part`, `presence`, `spoken-text`, `textarea`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `Composer`: `onSend: (value: string) => void`, `working?: boolean`, `onStop?: () => void`, `onQueue?: (value: string) => void`, `onTalk?: () => void`, `attachments?: ReactNode`, `onFiles?: (files: readonly File[]) => void`, `tools?: ReactNode`, `voice?: ReactNode`, `row?: ReactNode`, `uncertain?: string`, `sendable?: boolean`, `label?: string`, `sendLabel?: string`, `stopLabel?: string`, `queueLabel?: string`, `talkLabel?: string`, `dropLabel?: string`, `value?: string`, `defaultValue?: string`, `onValueChange?: (value: string) => void`, `minRows?: number`, `maxRows?: number`, `cover?: ReactNode`, `className?: string`, `style?: CSSProperties`, `inputClassName?: string`; plus the props of `<textarea>`
  - `onSend`: Enter or the button. Text of its own is cleared by the composer; with `value` the caller clears it.
  - `working`: The agent works: the button stops it, and Enter waits.
  - `onQueue`: What is written while the agent works, to be sent after its answer. With it the button sends, and stop stands beside it as long as there is text.
  - `onTalk`: Begins to talk with the agent. The button offers it as long as there is nothing to send.
  - `attachments`: An `AttachmentList` over the text.
  - `onFiles`: Files pasted into the text or dropped on the box. Without it the browser does what it always does.
  - `tools`: At the start of the row below: attach a file, a menu.
  - `voice`: Beside the send button, such as a `DictationButton`.
  - `row`: Takes the place of the whole row for a while, such as `Dictation`. The text is shown meanwhile, not written.
  - `uncertain`: Words that are still being recognised, after the text and quieter; with `row` only.
  - `sendable`: Says whether there is something to send when it is not the text, such as a file, or when a file is still on its way.
  - `minRows`: Grows with its text from `minRows` to `maxRows`, then scrolls.
  - `cover`: Shown in the place of the text, line for line, while the field itself is `inert`.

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
