# message-queue

What was written while the agent still answers, above the `composer` with `onQueue`: edit, remove, or send at once.

Not for: the steps of a task (`plan`).

```sh
bunx shadcn@latest add fang2hou/mochi/message-queue
```

Files: `message-queue.tsx`, `message-queue.css`. Comes with: `announcement`, `button`, `exchange`, `icon`, `message-editor`, `part`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `MessageQueue`: `messages: readonly QueuedMessage[]`, `onEdit: (id: string, text: string) => void`, `onRemove: (id: string) => void`, `onSendNow: (id: string) => void`, `label?: string`, `editLabel?: string`, `removeLabel?: string`, `sendNowLabel?: string`, `saveLabel?: string`; plus the props of `<ul>`
  - `messages`: In the order in which they will be sent. Keep the list there while it is empty, so that the first one opens its room and the last one closes it.
  - `onSendNow`: Does not wait for the answer.

## Types

- `QueuedMessage`: `{ id: string; text: string }`

## Sample

```tsx
import { MessageQueue } from "./message-queue";

<MessageQueue
  messages={queue}
  onEdit={(id, text) =>
    setQueue((all) => all.map((each) => (each.id === id ? { id, text } : each)))
  }
  onRemove={remove}
  onSendNow={(id) => {
    setSent(queue.find((each) => each.id === id)?.text);
    remove(id);
  }}
/>;
```
