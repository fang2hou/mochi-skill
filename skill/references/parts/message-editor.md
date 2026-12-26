# message-editor

Changing a message of one's own where it stands (`EditableContent` in the place of `MessageContent`), and the way back to what it was before (`MessageVersions`). `MessageEditor` is the field alone.

Not for: a title or a name (`inline-field`).

```sh
bunx shadcn@latest add fang2hou/mochi/message-editor
```

Files: `message-editor.tsx`, `message-editor.css`. Comes with: `announcement`, `button`, `composer-keys`, `exchange`, `icon`, `is-composing`, `message`, `part`, `textarea`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `MessageEditor`: `initial: string`, `onSend: (text: string) => void`, `onCancel: () => void`, `label?: string`, `sendLabel?: string`, `cancelLabel?: string`, `className?: string`, `style?: CSSProperties`
  - `onSend`: Enter or the button; never without a word.
  - `onCancel`: Escape or the button.
- `EditableContent`: `text: string`, `onSend: (text: string) => void`, `editLabel?: string`, `sendLabel?: string`, `cancelLabel?: string`; plus the props of `<div>`
  - `onSend`: The message as it was changed. What came after it is up to the app; `MessageVersions` leads back to it.
- `MessageVersions`: `current: number`, `count: number`, `onCurrentChange: (current: number) => void`, `label?: string`, `previousLabel?: string`, `nextLabel?: string`; plus the props of `<div>`
  - `current`: Counted from 1.

## Sample

```tsx
import { EditableContent } from "./message-editor";

<EditableContent
  text={shown?.question ?? ""}
  onSend={(question) => {
    setVersions([
      ...versions,
      { question, answer: "The answer to what you have changed appears here." },
    ]);
    setCurrent(versions.length + 1);
  }}
/>;
```
