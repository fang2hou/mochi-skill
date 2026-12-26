# dictation

Speaking instead of typing: a microphone beside send (`DictationButton`, for `voice` of a `composer`), and the row that takes the place of the tools while it listens (`Dictation`, for `row`), with the voice, the time, cancel and accept, and what is wrong when nothing comes. Words that are not certain yet go into `uncertain`.

Not for: talking with the agent (`voice-conversation`), recording sound; it asks for no microphone and recognises nothing.

```sh
bunx shadcn@latest add fang2hou/mochi/dictation
```

Files: `dictation.tsx`, `dictation.css`. Comes with: `announcement`, `button`, `changing-text`, `elapsed-time`, `exchange`, `icon`, `part`, `ui-text`, `use-takeover`, `voice-level`, `voice-motion`. npm: `lucide-react@^1.91.0`.

## Components

- `DictationButton`: `label?: string`; plus the props of Base UI `IconButton`
- `Dictation`: `phase: DictationPhase`, `level?: Loudness`, `since?: number`, `onAccept: () => void`, `onCancel: () => void`, `onRetry: () => void`, `heard?: boolean`, `label?: string`, `cancelLabel?: string`, `acceptLabel?: string`, `retryLabel?: string`, `askingText?: string`, `refusedText?: string`, `silentText?: string`, `brokenText?: string`; plus the props of `<div>`
  - `since`: When it began to listen; the clock runs from here.
  - `onAccept`: Keeps the words, to be changed and sent.
  - `onCancel`: Leaves the text as it was before. Escape does the same.
  - `heard`: Words have come, so that they can be kept although it broke off.

## Types

- `DictationPhase`: `"asking" | "listening" | "refused" | "silent" | "broken"`
- `Loudness`: `number | (() => number)`

## Sample

```tsx
import { DictationButton } from "./dictation";

<DictationButton onClick={() => setOpen(true)} />;
```
