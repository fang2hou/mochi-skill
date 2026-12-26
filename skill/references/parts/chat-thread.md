# chat-thread

The scrolling conversation with an agent: a question goes to the top and its answer grows below it, the view follows until the reader scrolls up, earlier messages load above without a jump.

Not for: a few turns on a page that scrolls anyway (`Conversation` from `message`), a list of records (`list`).

```sh
bunx shadcn@latest add fang2hou/mochi/chat-thread
```

Files: `chat-thread.tsx`, `chat-thread.css`. Comes with: `button`, `chat-scroll`, `icon`, `part`, `scroll-area`, `spinner`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `ChatThread`: `children?: ReactNode`, `foot?: ReactNode`, `openAt?: ChatThreadStart`, `follows?: boolean`, `writing?: boolean`, `onLoadEarlier?: () => void`, `loadingEarlier?: boolean`, `actionsRef?: Ref<ChatThreadActions>`, `label?: string`, `latestLabel?: string`, `earlierLabel?: string`; plus the props of `<div>`
  - `children`: One `ChatThreadItem` for each message or marker, as direct children.
  - `foot`: Below the scrolling part and as wide as its column: suggestions, a `Composer`.
  - `openAt`: Where a saved conversation opens.
  - `follows`: Goes along with the text while the reader is at its end.
  - `writing`: An answer is on its way; the button back to it says so.
  - `onLoadEarlier`: There are earlier messages: asked for shortly before the reader gets to the first one, and by a button.
- `ChatThreadItem`: `message: string`, `startsTurn?: boolean`; plus the props of `<div>` and `render`
  - `message`: The name of the message, for `toMessage`; it stays the same while an answer is written.
  - `startsTurn`: The reader's own question: once sent, it goes to the top and its answer grows below it.

## Types

- `ChatThreadStart`: `"last-turn" | "end" | "start"`
- `ChatThreadActions`: `{ toEnd: () => void; toMessage: (id: string) => boolean; stay: () => void }`

## Sample

```tsx
import { ChatThread, ChatThreadItem } from "./chat-thread";
import { Message, MessageContent } from "./message";

<ChatThread>
  <ChatThreadItem message="question" startsTurn>
    <Message from="user">
      <MessageContent>
        What do I need to register a new supplier?
      </MessageContent>
    </Message>
  </ChatThreadItem>
  <ChatThreadItem message="answer">
    <Message from="agent">
      <MessageContent>
        You need the supplier’s registered name, address, bank details and a
        contact person. Please check the bank details against a statement or an
        invoice.
      </MessageContent>
    </Message>
  </ChatThreadItem>
</ChatThread>;
```
